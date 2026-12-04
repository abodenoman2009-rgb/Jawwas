# Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Owner-Only Profile & PII Isolation**: `/users/{userId}` (containing `email` and private learning metrics, `dailyGoalMinutes`, `dailySession*`, `lastTopicId`) may only be read or written by the authenticated user whose `request.auth.uid == userId` with verified email.
2. **Subcollection Ownership**: `/users/{userId}/lessonProgress/{lessonId}`, `/users/{userId}/savedWords/{wordKey}`, `/users/{userId}/srs/{wordId}`, `/users/{userId}/xpEvents/{eventId}`, and `/users/{userId}/customExercises/{exerciseId}` must enforce `request.auth.uid == userId`, path ID regex validation, and matching `userId` field in payload.
3. **Immutable Audit Fields**: `createdAt`, `uid`, `userId`, `lessonId`, `wordKey`, and `wordId` cannot be altered after creation. Timestamps must equal `request.time`.
4. **Strict Bounds & Anti-Shadow Fields**: Every document write validates `keys().hasAll(...)` and `keys().hasOnly(...)`, caps array sizes, and enforces string `.size()` and integer range limits across all 600-lesson progress records and SRS mastery entries.
5. **Public Leaderboard PII Isolation**: `/leaderboard/{userId}` only stores non-PII (`uid`, `displayName`, `level`, `weeklyXp`, `streakDays`, `isPublic`, `updatedAt`) and enforces `isPublic == true` on `list` and `get`, with writes restricted to `request.auth.uid == userId`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Cross-User Profile Read**: `GET /users/other_uid` as `attacker_uid` -> `PERMISSION_DENIED`.
2. **Shadow Field Injection on Profile**: `CREATE /users/attacker_uid` with `{ ..., isAdmin: true }` -> `PERMISSION_DENIED`.
3. **Privilege / Email Spoof (Unverified Email)**: `CREATE /users/u1` with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Profile UID Mismatch**: `CREATE /users/u1` with `{ uid: "u2", ... }` -> `PERMISSION_DENIED`.
5. **Immutable `createdAt` Tampering**: `UPDATE /users/u1` modifying `createdAt` -> `PERMISSION_DENIED`.
6. **Client-Forged Timestamp**: `CREATE /users/u1/xpEvents/e1` with static ISO timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **Resource Exhaustion (1MB String)**: `CREATE /users/u1` with `displayName` of 5000 chars -> `PERMISSION_DENIED`.
8. **Unbounded Array Injection**: `UPDATE /users/u1` with `completedLessonIds` of length 150 -> `PERMISSION_DENIED`.
9. **Path ID Poisoning**: `CREATE /users/u1/lessonProgress/bad$id` or `/srs/bad$id` -> `PERMISSION_DENIED`.
10. **Cross-User Leaderboard Tampering**: `UPDATE /leaderboard/victim_uid` as `attacker_uid` -> `PERMISSION_DENIED`.
11. **XP Negative / Overflow Exploit**: `CREATE /users/u1/xpEvents/e1` with `amount: -500` or `amount: 999999` -> `PERMISSION_DENIED`.
12. **Blanket Unconstrained List Query**: `LIST /users` -> `PERMISSION_DENIED`.
