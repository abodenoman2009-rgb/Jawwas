import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const C1_PART2_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'c1-legal',
    unitGroupAr: 'الصياغة القانونية والسياسات العامة C1',
    emoji: '📜',
    items: [
      ['Statutory Terms & Obligations', 'المصطلحات التشريعية والالتزامات', 'الفرق الدقيق بين shall وmay وstipulate في الوثائق.', 'قراءة اللوائح الرسمية دون لبس.', [
        ['stipulate', 'ينصّ شرطياً على', 'تحديد شرط صريح ضمن اتفاق أو نظام', '📜', 'Guidelines stipulate clear privacy notices.', 'تنص الضوابط على إشعارات خصوصية واضحة.'],
        ['jurisdiction', 'الاختصاص القضائي', 'النطاق الجغرافي أو النوعي لتطبيق القانون', '⚖️', 'Confirm applicable jurisdiction in contracts.', 'تأكد من الاختصاص القضائي في العقود.'],
        ['liable', 'مسؤول قانونياً', 'ملزم بتحمل التبعة أو التعويض عند التقصير', '🛡️', 'Vendors remain liable for shipping damage.', 'يظل البائعون مسؤولين عن تلف الشحن.'],
        ['amendment', 'تعديل نظامي', 'إضافة أو تنقيح رسمي لبند قائم', '📝', 'Review each proposed policy amendment.', 'راجع كل تعديل مقترح على السياسة.'],
      ]],
      ['Privacy Frameworks & Compliance', 'أطر حماية الخصوصية والامتثال', 'تقليل جمع البيانات وتحديد الغرض وحق المحو.', 'صياغة سياسة بيانات واضحة للمتعلمين.', [
        ['minimization', 'تقليل جمع البيانات', 'الاحتفاظ بأقل قدر ضروري فقط من المعلومات', '🔒', 'Practice strict data minimization daily.', 'طبّق تقليل البيانات الصارم يومياً.'],
        ['retention', 'مدة الاحتفاظ', 'الفترة المحددة لحفظ السجلات قبل إتلافها', '⏳', 'Define transparent record retention windows.', 'حدد فترات احتفاظ واضحة للسجلات.'],
        ['auditability', 'قابلية التدقيق', 'إمكانية فحص السجلات للتحقق من الامتثال', '🔎', 'Clean logs guarantee straightforward auditability.', 'السجلات النظيفة تضمن سهولة التدقيق.'],
        ['remediation', 'معالجة الخلل', 'خطوات تصحيحية فورية لإزالة الضرر', '🛠️', 'Outline swift remediation steps in policies.', 'حدد خطوات معالجة سريعة في السياسات.'],
      ]],
      ['Diplomatic Communiques & Protocol', 'البيانات الدبلوماسية والبروتوكول الرسمي', 'صياغة الجمل الموزونة التي تترك مساحة للتفاوض.', 'كتابة بيان تفاهم مشترك.', [
        ['communique', 'بيان رسمي مشترك', 'تصريح موجز يصدر عقب مفاوضات رسمية', '📰', 'Envoys released a joint communique today.', 'أصدر المبعوثون بياناً مشتركاً اليوم.'],
        ['bilateral', 'ثنائي بين طرفين', 'اتفاق أو تعاون يجمع دولتين أو جهتين', '🤝', 'Sign bilateral academic exchange agreements.', 'وقّع اتفاقيات تبادل أكاديمي ثنائية.'],
        ['ratify', 'يصادق رسمياً', 'اعتماد المعاهدة من الجهة المختصة لتصبح نافذة', '✅', 'Parliaments voted to ratify the accord.', 'صوّتت البرلمانات على التصديق على الاتفاق.'],
        ['constructive', 'بنّاء ومهدّئ', 'خطاب يفتح أبواب التعاون بدل التصعيد', '🕊️', 'Keep bilateral talks calm and constructive.', 'أبقِ المحادثات الثنائية هادئة وبناءة.'],
      ]],
      ['Antitrust & Fair Competition', 'قوانين المنافسة ومنع الاحتكار', 'حماية السوق المفتوح والابتكار الصغير.', 'فهم تقارير الأسواق الرقمية.', [
        ['antitrust', 'مكافحة الاحتكار', 'تشريعات تمنع السيطرة الإقصائية على السوق', '⚖️', 'Antitrust laws guard fair market entry.', 'تحمي قوانين مكافحة الاحتكار دخول السوق العادل.'],
        ['predatory', 'ممارسة إقصائية', 'تسعير خاسر مؤقت لإخراج المنافسين الصغار', '⚠️', 'Regulators watch for predatory pricing shifts.', 'يراقب المنظمون تحولات التسعير الإقصائي.'],
        ['interoperable', 'قابل للتشغيل البيني', 'تعمل الأنظمة والبيانات عبر منصات متعددة بسهولة', '🔗', 'Interoperable formats stop user lock-in.', 'التنسيقات المتوافقة تمنع احتجاز المستخدم.'],
        ['remedy', 'معالجة تنظيمية', 'إجراء يفرضه القانون لإعادة التوازن', '🏛️', 'Open data remedies restore user choice.', 'إجراءات البيانات المفتوحة تعيد حرية الاختيار.'],
      ]],
      ['Intellectual Property Licensing', 'تراخيص البرمجيات والمحتوى التعليمي', 'الفرق بين الرخص المتساهلة والملزمة بالمثل والملكية الحصرية.', 'اختيار رخصة مناسبة لمشروع تعليمي.', [
        ['permissive', 'رخصة متساهلة', 'تتيح إعادة الاستخدام مع حفظ الإسناد فقط', '🔓', 'Permissive licenses simplify school adoption.', 'التراخيص المتساهلة تسهل تبني المدارس.'],
        ['proprietary', 'مملوك حصرياً', 'محتوى محمي لا يُنسخ دون إذن تجاري', '🔐', 'Respect proprietary audio and video streams.', 'احترم حقوق الصوت والفيديو المحمية.'],
        ['derivative', 'عمل مشتق', 'إنتاج جديد يبني على نص أو ترجمة سابقة', '🧬', 'Clarify rules for derivative translations.', 'وضّح قواعد الترجمات المشتقة.'],
        ['indemnify', 'يضمن التعويض', 'التزام طرف بحماية الآخر من مطالبات قانونية', '🛡️', 'Standard vendor agreements clarify indemnity.', 'توضح عقود الموردين شروط الضمان.'],
      ]],
      ['Conflict of Interest & Governance Boards', 'حوكمة المجالس وتضارب المصالح', 'ضرورة الإفصاح والانسحاب من التصويت الحساس.', 'تطبيق معايير النزاهة المؤسسية.', [
        ['recuse', 'يتنحى عن القرار', 'انسحاب العضو طوعاً لوجود صلة شخصية', '🚪', 'Board members recuse themselves during conflicts.', 'يتنحى أعضاء المجلس عند تضارب المصالح.'],
        ['fiduciary', 'أمانة ائتمانية', 'واجب قانوني بوضع مصلحة المستفيد أولاً', '🛡️', 'Trustees owe strict fiduciary loyalty.', 'يلتزم الأمناء بأمانة ائتمانية صارمة.'],
        ['quorum', 'نصاب قانوني', 'أقل عدد حضور يلزم لصحة التصويت', '👥', 'Wait for quorum before calling votes.', 'انتظر اكتمال النصاب قبل التصويت.'],
        ['bylaw', 'لائحة داخلية', 'القواعد المنظمة لعمل الجمعية أو المجلس', '📜', 'Update foundation bylaws every five years.', 'حدّث اللوائح الداخلية كل خمس سنوات.'],
      ]],
      ['Public Budgeting & Fiscal Responsibility', 'الميزانية العامة والانضباط المالي', 'موازنة الأولويات الاجتماعية مع استقرار الدين.', 'قراءة ملخص ميزانية بلدية أو جامعة.', [
        ['fiscal', 'مالي عام', 'متعلق بالإيرادات والإنفاق الحكومي والضرائب', '🏛️', 'Sound fiscal planning protects vital schools.', 'التخطيط المالي الرشيد يحمي المدارس الحيوية.'],
        ['deficit', 'عجز الميزانية', 'زيادة النفقات عن الإيرادات في عام مالي', '📉', 'Trim waste before deficits widen dangerously.', 'قلص الهدر قبل اتساع العجز.'],
        ['surplus', 'فائض مالي', 'زيادة الإيرادات عن المصروفات وتوجيهها للاحتياط', '📈', 'Invest budget surpluses in clean libraries.', 'استثمر الفائض في مكتبات نظيفة.'],
        ['earmark', 'يخصص لبند محدد', 'رصد مبلغ لغرض واضح لا يُصرف في غيره', '📌', 'Earmark funds strictly for rural labs.', 'خصّص الأموال حصراً لمختبرات القرى.'],
      ]],
      ['Digital Accessibility Regulations', 'أنظمة إتاحة المواقع للجميع قانونياً', 'معايير WCAG للتباين ولوحة المفاتيح والوصف النصي.', 'تحقيق التوافق الكامل في التطبيقات العامة.', [
        ['conformance', 'التوافق المعياري', 'تطابق الموقع مع مواصفات الوصول العالمية', '♿', 'Verify keyboard conformance across every modal.', 'تحقق من توافق لوحة المفاتيح في كل نافذة.'],
        ['navigable', 'سهل التنقل', 'بنية عناوين واضحة لقارئات الشاشة', '🧭', 'Keep lesson menus cleanly navigable.', 'اجعل قوائم الدروس سهلة التصفح.'],
        ['captioning', 'ترجمة وصفت صوتياً', 'توفير نص متزامن لكل مادة مسموعة', '💬', 'Mandate accurate captioning on video clips.', 'ألزم بترجمة نصية دقيقة لمقاطع الفيديو.'],
        ['remediate', 'يصحح عيوب الوصول', 'إصلاح أزرار بدون تسمية أو تباين ضعيف', '🔧', 'Audit and remediate contrast gaps swiftly.', 'افحص وأصلح فجوات التباين سريعاً.'],
      ]],
      ['International Arbitration & Dispute', 'التحكيم الدولي وتسوية المنازعات', 'أدوار الحياد، تقديم الأدلة، والالتزام بالحكم.', 'فهم بنود حل الخلافات التجارية.', [
        ['tribunal', 'هيئة تحكيم', 'لجنة محايدة تفصل في نزاع تجاري', '⚖️', 'Both firms presented evidence before the tribunal.', 'قدمت الشركتان الأدلة أمام هيئة التحكيم.'],
        ['admissible', 'مقبول قانونياً كدليل', 'مستند يستوفي شروط القبول في النزاع', '📄', 'Preserve signed receipts as admissible proof.', 'احتفظ بالإيصالات الموقعة كدليل مقبول.'],
        ['amicable', 'تسوية ودية', 'حل سلمي بالتراضي يحفظ العلاقة التجارية', '🤝', 'Most partners prefer an amicable settlement.', 'يفضّل معظم الشركاء التسوية الودية.'],
        ['enforce', 'ينفّذ الحكم', 'وضع القرار النهائي موضع التطبيق الملزم', '✅', 'Treaties help enforce cross-border awards.', 'تساعد المعاهدات على تنفيذ الأحكام العابرة للحدود.'],
      ]],
      ['Writing Clear Policy Briefs', 'كتابة مذكرات السياسات المختصرة C1', 'ملخص الصفحة الواحدة لصانع القرار المشغول.', 'صياغة توصية من 3 خيارات وتكاليفها.', [
        ['executive', 'ملخص تنفيذي', 'خلاصة مركزة في رأس الصفحة لصناع القرار', '📑', 'Open policy briefs with executive takeaways.', 'ابدأ مذكرات السياسات بالخلاصة التنفيذية.'],
        ['tradeoff', 'مقايضة وموازنة', 'ما نكسبه وما نضحي به عند كل خيار', '⚖️', 'Spell out cost tradeoffs honestly.', 'بيّن مقايضات التكلفة بصدق.'],
        ['feasible', 'عملي التطبيق', 'خطة تلائم الواقع الإداري والمالي الحالي', '✅', 'Propose phased feasible rollout dates.', 'اقترح مواعيد إطلاق تدريجية عملية.'],
        ['concise', 'مركز بلا حشو', 'كل جملة تضيف قراراً أو دليلاً جديداً', '✂️', 'Keep briefs under two crisp pages.', 'اجعل المذكرات أقل من صفحتين مركزتين.'],
      ]],
    ],
  },
  {
    prefix: 'c1-complex',
    unitGroupAr: 'التقنية والأنظمة المعقدة C1',
    emoji: '⚙️',
    items: [
      ['Feedback Loops & Complex Systems', 'حلقات التغذية الراجعة والأنظمة المعقدة', 'فهم التعزيز المتسارع والتوازن الذاتي في البيئات والأسواق.', 'تفسير سلوك نظام مترابط.', [
        ['equilibrium', 'توازن ديناميكي', 'استقرار مستمر رغم حركة العناصر الداخلية', '⚖️', 'Healthy ecosystems sustain dynamic equilibrium.', 'تحافظ النظم البيئية الصحية على توازن ديناميكي.'],
        ['cascade', 'أثر متتابع متسلسل', 'سلسلة أعطال أو نتائج يتبع بعضها بعضاً', '🌊', 'One power failure triggered a transit cascade.', 'أثار عطل كهربائي سلسلة تعطلات في النقل.'],
        ['amplify', 'يضخّم الأثر', 'تضاعف النتيجة الصغيرة عبر التغذية الراجعة', '📈', 'Algorithms can amplify emotional headlines.', 'يمكن للخوارزميات تضخيم العناوين العاطفية.'],
        ['stabilizer', 'عنصر مثبّت للتوازن', 'آلية تهدئ التقلبات الحادة تلقائياً', '🛡️', 'Cash reserves act as economic stabilizers.', 'تعمل الاحتياطيات كمثبتات اقتصادية.'],
      ]],
      ['Distributed Systems & Consistency', 'الأنظمة الموزعة واتساق البيانات', 'تحدي المزامنة دون اتصال، حل التعارض، والنسخ الاحتياطي.', 'فهم كيف تحفظ التطبيقات تقدمك بلا انقطاع.', [
        ['synchronize', 'يزامن بسلاسة', 'توحيد أحدث التعديلات عبر الهاتف والحاسوب', '🔄', 'Synchronize lesson stars once networks return.', 'زامن نجوم الدروس عند عودة الشبكة.'],
        ['partition', 'انقطاع اتصال جزئي', 'انقسام الشبكة بحيث يعمل كل جهاز مؤقتاً وحده', '📡', 'Offline storage survives temporary partitions.', 'يصمد التخزين المحلي أمام انقطاع الشبكة.'],
        ['idempotent', 'آمن التكرار', 'تنفيذ العملية مرتين لا يكرر الخصم أو النتيجة', '🛡️', 'Idempotent writes prevent duplicate XP awards.', 'الكتابة الآمنة تمنع تكرار منح النقاط.'],
        ['converge', 'يتقارب للحالة النهائية', 'وصول جميع الأجهزة لنفس الحقيقة بعد المزامنة', '✅', 'Local and cloud states eventually converge.', 'تتقارب الحالة المحلية والسحابية في النهاية.'],
      ]],
      ['Human-Centered AI Collaboration', 'التعاون بين الإنسان والذكاء الاصطناعي', 'تصميم واجهات تترك الحكم النهائي للإنسان.', 'تحديد مهام الأتمتة ومهام التقدير البشري.', [
        ['augment', 'يعزز قدرة الإنسان', 'أداة تقوّي مهارة المستخدم بدل إلغاء دوره', '🤝', 'Great tools augment teacher creativity.', 'الأدوات الرائعة تعزز إبداع المعلم.'],
        ['oversight', 'إشراف بشري واعٍ', 'مراجعة الإنسان للقرارات المؤثرة قبل اعتمادها', '👁️', 'Keep human oversight over grading edges.', 'حافظ على الإشراف البشري في التقييم.'],
        ['hallucinate', 'يختلق معلومة غير حقيقية', 'ثقة لغوية في نص مخترع بلا سند واقعي', '⚠️', 'Models may hallucinate fake citations.', 'قد تختلق النماذج استشهادات غير حقيقية.'],
        ['provenance', 'أصل ومصدر المعلومة', 'سلسلة توثيق تثبت من أين جاء النص أو الصوت', '🔎', 'Verify audio provenance before classroom sharing.', 'تحقق من مصدر الصوت قبل مشاركته بالصف.'],
      ]],
      ['Cyber Resilience & Threat Modeling', 'المرونة السيبرانية ونمذجة التهديدات', 'الوقاية الاستباقية، أقل صلاحية ممكنة، وتقليل سطح الهجوم.', 'حماية منصات التعليم وبيانات المتعلمين.', [
        ['privilege', 'صلاحية الوصول', 'مبدأ منح المستخدم أقل إذن يحتاجه فقط', '🔐', 'Enforce least privilege across database rules.', 'طبّق مبدأ أقل صلاحية في قواعد البيانات.'],
        ['vulnerability', 'ثغرة أمنية', 'نقطة ضعف قابلة للاستغلال إن لم تُغلق', '🚨', 'Patch critical vulnerabilities prior to launch.', 'أغلق الثغرات الحرجة قبل الإطلاق.'],
        ['immutable', 'غير قابل للتعديل', 'سجل ثابت لا يتغير بعد إنشائه كسجل النقاط', '🧱', 'Keep XP audit trails strictly immutable.', 'اجعل سجلات تدقيق النقاط ثابتة لا تُعدّل.'],
        ['sanitize', 'ينقّي المدخلات', 'تنظيف النصوص لمنع الحقن البرمجي الضار', '🧼', 'Sanitize every user form input rigorously.', 'نقِّ جميع مدخلات النماذج بصرامة.'],
      ]],
      ['Energy Grids & Industrial Decarbonization', 'شبكات الطاقة الحديثة وخفض الانبعاثات الصناعية', 'موازنة الأحمال المتجددة والتخزين الحراري والهيدروجين.', 'تحليل مشاريع البنية التحتية النظيفة.', [
        ['intermittent', 'متقطع التوليد', 'إنتاج يعتمد على الشمس أو الرياح المتغيرة', '⛅', 'Batteries smooth intermittent solar supply.', 'تنعّم البطاريات تذبذب الإمداد الشمسي.'],
        ['transmission', 'نقل الكهرباء عالي الجهد', 'خطوط تنقل الطاقة من الصحراء إلى المدن', '⚡', 'Modern lines cut long-distance transmission loss.', 'الخطوط الحديثة تقلل الفاقد عبر المسافات.'],
        ['electrify', 'يحوّل للتشغيل الكهربائي', 'استبدال محركات الوقود بمحركات كهربائية أنظف', '🔋', 'Cities electrify delivery vans steadily.', 'تحوّل المدن شاحنات التوصيل للكهرباء بثبات.'],
        ['baseline', 'الحمل الأساسي المستقر', 'الحد الأدنى المستمر الذي تحتاجه المدينة ليلاً ونهاراً', '🏙️', 'Diversified renewables secure baseline power.', 'المصادر المتنوعة تؤمن الحمل الأساسي.'],
      ]],
      ['Biomedical Engineering & Diagnostics', 'الهندسة الطبية والتشخيص المبكر', 'أجهزة الاستشعار الحيوية والفحوصات غير الجراحية.', 'شرح ابتكار طبي بلغة رصينة.', [
        ['diagnostic', 'تشخيصي دقيق', 'أداة تكشف الحالة المرضية في مراحلها الأولى', '🩺', 'Portable diagnostic sensors aid remote clinics.', 'تساعد أجهزة التشخيص المحمولة العيادات النائية.'],
        ['noninvasive', 'غير جراحي', 'فحص يتم دون شق أو تدخل مؤلم في الجسم', '✨', 'Noninvasive imaging spares patients recovery pain.', 'التصوير غير الجراحي يجنب المرضى ألم التعافي.'],
        ['biocompatible', 'متوافق حيوياً', 'مادة آمنة لا يرفضها نسيج الجسم', '🧬', 'Implants require biocompatible titanium shells.', 'تتطلب الغرسات أغلفة متوافقة حيوياً.'],
        ['sensitivity', 'حساسية الفحص', 'قدرة الاختبار على اكتشاف الحالات الإيجابية بدقة', '🎯', 'Improve sensor sensitivity without false alarms.', 'حسّن حساسية المستشعر دون إنذارات كاذبة.'],
      ]],
      ['Urban Acoustics & Soundscape Design', 'هندسة الصوتيات الحضرية والهدوء المدني', 'تقليل ضجيج المرور وتصميم مكتبات ومنازل هادئة.', 'تأمل كيف يؤثر الصوت في التركيز والصحة.', [
        ['acoustic', 'صوتي / هندسة الصوت', 'تصميم الفراغ لتحسين وضوح الصوت أو عزله', '🎧', 'Timber baffles improve classroom acoustic clarity.', 'الألواح الخشبية تحسن وضوح صوت الصف.'],
        ['ambient', 'ضجيج أو صوت محيطي', 'الخلفية الصوتية المستمرة في الشارع أو المقهى', '🌆', 'Trees dampen harsh ambient street noise.', 'الأشجار تخفف ضجيج الشارع المحيطي.'],
        ['attenuate', 'يُضعف ويخفف الصوت', 'امتصاص الاهتزازات المزعجة قبل وصولها للأذن', '🔇', 'Double glazing helps attenuate highway roar.', 'الزجاج المزدوج يخفف هدير الطريق السريع.'],
        ['tranquility', 'سكينة وهدوء', 'جو مريح يساعد القراءة والنوم الصحي', '🌿', 'Quiet courtyards restore urban tranquility.', 'الأفنية الهادئة تعيد السكينة للمدينة.'],
      ]],
      ['Circular Manufacturing & Product Longevity', 'التصنيع المعياري وإطالة عمر الأجهزة', 'تصميم بطاريات وأجزاء سهلة الاستبدال والترقية.', 'الدفاع عن تقليل النفايات الإلكترونية.', [
        ['modular', 'معياري قابل للفك والتركيب', 'جهاز تتبدل قطعه المنفردة دون رمي الجهاز كاملاً', '🧩', 'Modular laptops last twice as long.', 'تستمر الحواسيب المعيارية ضعف المدة.'],
        ['obsolescence', 'تقادم متعمد أو سريع', 'توقف الجهاز عن الصلاحية لصعوبة إصلاحه', '⏳', 'Fight planned obsolescence with spare parts.', 'واجه التقادم السريع بتوفير قطع الغيار.'],
        ['refurbish', 'يجدّد ويُعيد تأهيلاً', 'فحص الجهاز المستعمل وإعادته كالجديد', '🔧', 'Schools buy refurbished tablets reliably.', 'تشتري المدارس أجهزة مجددة بموثوقية.'],
        ['traceability', 'تتبع مصدر الخامات', 'معرفة رحلة المعدن من المنجم إلى المصنع', '🔎', 'Ethical supply chains demand mineral traceability.', 'تتطلب السلاسل الأخلاقية تتبع المعادن.'],
      ]],
      ['Algorithmic Transparency & Audits', 'شفافية الخوارزميات ومراجعة العدالة', 'قياس التحيز في أنظمة التوصية والائتمان.', 'طرح أسئلة ذكية حول التقييم الآلي.', [
        ['opacity', 'انعدام الشفافية / غموض', 'صعوبة فهم سبب قرار أصدره برنامج آلي', '🌫️', 'Black-box opacity breeds public mistrust.', 'غموض الصندوق الأسود يولّد عدم الثقة.'],
        ['disparate', 'أثر متباين غير عادل', 'نتيجة تضر فئة دون قصد بسبب بيانات التدريب', '⚖️', 'Audit models regularly for disparate impact.', 'راجع النماذج بانتظام لرصد الأثر المتباين.'],
        ['interpretability', 'قابلية التفسير', 'قدرة الإنسان على فهم العوامل التي قادت للقرار', '💡', 'High interpretability matters in medical scoring.', 'قابلية التفسير حاسمة في التقييم الطبي.'],
        ['benchmark', 'اختبار قياسي معتمد', 'مجموعة اختبارات عامة تقيس أداء النظام بإنصاف', '📏', 'Evaluate updates against fair public benchmarks.', 'قيّم التحديثات وفق اختبارات قياسية عادلة.'],
      ]],
      ['Managing Technical Debt Wisely', 'إدارة الديون التقنية وبناء معمارية صلبة', 'متى تختار البساطة والسرعة ومتى تعيد هيكلة الكود والبيانات.', 'إدارة نمو منصة تعليمية إلى مئات الدروس.', [
        ['refactor', 'يعيد هيكلة البنية', 'تحسين التنظيم الداخلي دون كسر المزايا الحالية', '🧱', 'Refactor lesson schemas cleanly before scaling.', 'أعد هيكلة مخطط الدروس قبل التوسع.'],
        ['decouple', 'يفصل الاعتماديات', 'جعل كل وحدة مستقلة يسهل اختبارها وتحديثها', '🔗', 'Decouple learning logic from UI rendering.', 'افصل منطق التعلم عن عرض الواجهة.'],
        ['bottleneck', 'نقطة اختناق تقنية', 'جزء يبطئ الأداء عند تضخم البيانات', '⏱️', 'Indexed maps solve linear lookup bottlenecks.', 'الخرائط المفهرسة تحل اختناقات البحث الخطي.'],
        ['maintainable', 'سهل الصيانة والتوسع', 'بنية نظيفة يمكن لأي مهندس تحديثها بثقة', '🛠️', 'Keep six hundred lessons cleanly maintainable.', 'حافظ على ستمائة درس قابلة للصيانة بسهولة.'],
      ]],
    ],
  },
  {
    prefix: 'c1-lit',
    unitGroupAr: 'النقد الأدبي والأسلوبيات C1',
    emoji: '📖',
    items: [
      ['Narrative Voice & Reliability', 'الراوي وموثوقيته في السرد الأدبي', 'تمييز الراوي العليم من الراوي المشارك المتحيّز.', 'قراءة الرواية بوعي نقدي.', [
        ['omniscient', 'راوٍ عليم بكل شيء', 'صوت سردي يرى أفكار جميع الشخصيات', '👁️', 'Omniscient narration shifts across perspectives.', 'يتنقل السرد العليم بين وجهات النظر.'],
        ['unreliable', 'راوٍ غير موثوق', 'راوٍ يشوّه الحقيقة بدافع الخوف أو الوهم', '🎭', 'Spot subtle hints of an unreliable narrator.', 'التقط تلميحات الراوي غير الموثوق.'],
        ['interior', 'مونولوج داخلي', 'تدفق أفكار الشخصية ومشاعرها بصمت', '💭', 'Interior monologue reveals hidden hesitation.', 'يكشف الحوار الداخلي التردد الخفي.'],
        ['detachment', 'مسافة شعورية هادئة', 'سرد محايد يترك الحكم العاطفي للقارئ', '🏔️', 'Clinical detachment sharpens tragic irony.', 'الحياد الهادئ يشحذ المفارقة الدرامية.'],
      ]],
      ['Poetic Devices & Cadence', 'الموسيقى الشعرية والإيقاع النثري', 'التناغم الصوتي، الجناس، والتوازي التركيبي في الإنجليزية.', 'تذوق جمال الإيقاع في الجمل البليغة.', [
        ['cadence', 'إيقاع الجملة الصوتي', 'انسياب النبرات وتوقفاتها عند القراءة جهراً', '🎵', 'Read speeches aloud to test cadence.', 'اقرأ الخطب بصوت عالٍ لاختبار الإيقاع.'],
        ['parallelism', 'توازٍ تركيبي', 'تكرار نفس البنية النحوية لتثبيت المعنى', '⚖️', 'Parallelism makes closing lines unforgettable.', 'التوازي يجعل الخواتيم لا تُنسى.'],
        ['alliteration', 'تجانس صوتي بدئي', 'تتابع كلمات تبدأ بصوت ساكن متشابه', '🔤', 'Subtle alliteration adds musical memory.', 'التجانس الصوتي يضيف ذاكرة موسيقية.'],
        ['evocative', 'موحٍ وغني بالصور', 'لفظ يوقظ المشهد والحواس في ذهن القارئ', '🖼️', 'Choose evocative verbs over flat modifiers.', 'اختر أفعالاً موحية بدل الصفات الباهتة.'],
      ]],
      ['Symbol, Allegory & Motif', 'الرمز والتمثيل الرمزي واللازمة المتكررة', 'تتبع رمز يتكرر ويتطور معناه عبر الفصول.', 'كتابة تحليل أدبي لرمز محوري.', [
        ['motif', 'لازمة فنية متكررة', 'صورة أو عبارة تعود لتأكيد فكرة النص', '🔁', 'Rain returns as a motif of renewal.', 'يعود المطر كرمز متكرر للتجدد.'],
        ['allegory', 'قصة رمزية شاملة', 'سرد ظاهري يشير كله لمعنى أخلاقي أو سياسي', '📜', 'Fables work as accessible moral allegories.', 'تعمل الحكايات كتمثيلات أخلاقية قريبة.'],
        ['resonance', 'صدى وتردد معنوي', 'تعمق الدلالة كلما تقدمت أحداث العمل', '🔔', 'Simple objects gain emotional resonance.', 'تكتسب الأشياء البسيطة صدى عاطفياً.'],
        ['ambivalence', 'ازدواجية الشعور', 'تجاذب عاطفتين متناقضتين نحو نفس الشيء', '⚖️', 'The ending captures bittersweet ambivalence.', 'تلتقط النهاية ازدواجية شعور عميقة.'],
      ]],
      ['Literary Translation & Fidelity', 'الترجمة الأدبية والأمانة للروح والأسلوب', 'معضلة الإيقاع والثقافة في نقل النصوص الرفيعة.', 'تقييم ترجمتين لنفس الفقرة الأدبية.', [
        ['fidelity', 'أمانة النقل', 'الوفاء لمعنى المؤلف ونغمته مع سلاسة العربية', '⚖️', 'Balance lexical fidelity with Arabic rhythm.', 'وازن بين أمانة اللفظ وإيقاع العربية.'],
        ['domesticate', 'يوطّن النص ثقافياً', 'تقريب المرجعية الثقافية ليألفها القارئ المحلي', '🏡', 'Decide when to domesticate local proverbs.', 'قرر متى توطّن الأمثال المحلية.'],
        ['untranslatable', 'عصيّ على الترجمة المباشرة', 'لفظ مشحون بثقافة خاصة يحتاج حاشية أو صياغة ذكية', '🧩', 'Untranslatable terms shine with brief context.', 'تتألق الألفاظ الدقيقة بسياق موجز.'],
        ['idiomaticity', 'فصاحة وطبيعية الأسلوب', 'يبدو النص المترجم كأنه أُلّف أصلاً بهذه اللغة', '✨', 'Aim for effortless idiomaticity in translation.', 'اسعَ لطبيعية سلسة في الترجمة.'],
      ]],
      ['Historical Fiction & Period Voice', 'الرواية التاريخية ومحاكاة روح العصر', 'تجنب المفارقات الزمنية وبناء تفاصيل مقنعة.', 'مراجعة مشهد تاريخي بالإنجليزية.', [
        ['anachronism', 'خطأ مفارقة زمنية', 'وضع كلمة أو أداة حديثة في زمن قديم', '🕰️', 'Research daily tools to avoid anachronism.', 'ابحث عن أدوات العصر لتجنب المفارقة الزمنية.'],
        ['authenticity', 'أصالة تاريخية', 'انطباع واقعي نابع من دقة التفاصيل', '🏛️', 'Sensory detail builds quiet historical authenticity.', 'التفاصيل الحسية تبني أصالة تاريخية هادئة.'],
        ['chronicle', 'يوثق بأسلوب روائي', 'مزج الحقائق التاريخية بتجربة الإنسان العادي', '📖', 'Novels chronicle voices history books omit.', 'تؤرخ الروايات أصواتاً تغفلها كتب التاريخ.'],
        ['milieu', 'بيئة ومحيط ثقافي', 'المناخ الاجتماعي والفكري لعصر معين', '🌍', 'Capture the bustling bazaar milieu vividly.', 'صوّر محيط السوق النابض بوضوح.'],
      ]],
      ['Essayistic Craft & Personal Reflection', 'فن المقال التأملي والكتابة الذاتية الراقية', 'البداية بمشهد ملموس والارتقاء نحو فكرة كونية.', 'كتابة مقال ثقافي من 5 فقرات.', [
        ['contemplative', 'تأملي رصين', 'كتابة هادئة تستنبط الحكمة من التفاصيل اليومية', '🌿', 'Adopt a calm contemplative essay voice.', 'اعتمد صوتاً تأملياً هادئاً في المقال.'],
        ['digression', 'استطراد مدروس', 'انتقال لطيف لقصة جانبية يخدم الفكرة ويعود إليها', '↪️', 'Brief digressions enrich essays if anchored.', 'الاستطراد الموجز يثري المقال إن رُبط بالأصل.'],
        ['epiphany', 'إشراقة فهم مفاجئة', 'لحظة إدراك عميق تغير نظرة الكاتب', '💡', 'End personal essays with quiet epiphany.', 'اختم المقال الشخصي بإدراك هادئ عميق.'],
        ['universalize', 'يرتقي بالخاص إلى العام', 'جعل تجربة فردية تمس كل إنسان', '🌍', 'Good essayists universalize small moments.', 'يرتقي الكتّاب باللحظات الصغيرة للمشترك الإنساني.'],
      ]],
      ['Satire, Parody & Social Critique', 'الأدب الساخر والنقد الاجتماعي الذكي', 'فهم القصد النقدي الكامن خلف المبالغة المرحة.', 'تمييز السخرية الأدبية من الإساءة المباشرة.', [
        ['satire', 'نقد ساخر هادف', 'كشف العيوب المجتمعية بأسلوب ساخر لطيف', '🎭', 'Classic satire critiques vanity gently.', 'ينتقد الأدب الساخر الغرور بلطف.'],
        ['irony', 'مفارقة وتهكم ذكي', 'قول ما يناقض الظاهر لإبراز التناقض', '🙃', 'Verbal irony requires careful contextual cues.', 'المفارقة اللفظية تتطلب قرائن سياقية واضحة.'],
        ['caricature', 'تصوير مبالغ فيه', 'تضخيم صفة واحدة للفت الانتباه لها', '🎨', 'Avoid reducing real opponents to caricature.', 'تجنب اختزال المخالفين في رسم مبالغ فيه.'],
        ['incisive', 'نافذ وحاد الذكاء', 'نقد يلامس جوهر المشكلة في كلمات معدودة', '💎', 'Her editorial offered an incisive critique.', 'قدّم مقالها نقداً نافذاً وعميقاً.'],
      ]],
      ['Comparative World Literature', 'الأدب العالمي المقارن وتلاقي الثقافات', 'مقارنة رحلات البطولة والحكايات الشعبية بين الشرق والغرب.', 'الحديث عن أثر الآداب العالمية في الفكر.', [
        ['archetype', 'نموذج أصلي متكرر', 'شخصية أو رحلة تتكرر في تراث كل الأمم', '🏺', 'The wise mentor is a universal archetype.', 'المرشد الحكيم نموذج أصلي في كل الثقافات.'],
        ['cross-cultural', 'عابر للثقافات', 'حوار أدبي يتبادل التأثير بين حضارتين', '🌍', 'Arabic poetry shaped cross-cultural Mediterranean verse.', 'أسهم الشعر العربي في التفاعل المتوسطي.'],
        ['canonical', 'كلاسيكي مرجعي', 'عمل معترف بأثره الدائم في تاريخ الأدب', '📚', 'Compare canonical texts with modern voices.', 'قارن الأعمال المرجعية بالأصوات الحديثة.'],
        ['dialogue', 'حوار حضاري أدبي', 'تفاعل حي يثري اللغتين عبر الترجمة', '🤝', 'Translation turns bookshelves into global dialogue.', 'الترجمة تحول الرفوف إلى حوار عالمي.'],
      ]],
      ['Book & Exhibition Reviews C1', 'كتابة مراجعات الكتب والمعارض الكبرى', 'موازنة التلخيص دون حرق الأحداث مع التقييم الأسلوبي.', 'كتابة مراجعة متزنة تنشر الثقة.', [
        ['spoiler', 'حرق أحداث القصة', 'كشف النهاية أو المفاجآت قبل أن يقرأ القارئ', '🤐', 'Evaluate craft without revealing major spoilers.', 'قيّم الصنعة دون كشف المفاجآت الرئيسية.'],
        ['prose', 'نثر أدبي', 'جودة السبك والجمل في الكتاب غير الشعري', '✒️', 'Spare prose suits quiet winter memoirs.', 'النثر الرشيق يناسب مذكرات الشتاء الهادئة.'],
        ['overlook', 'يغفل عن', 'تجاهل جانب مهم أضعف التحليل', '👀', 'Fair reviewers rarely overlook structural strengths.', 'المراجع المنصف قلما يغفل نقاط القوة البنائية.'],
        ['verdict', 'خلاصة التقييم', 'حكم متزن يحدد لمن يناسب الكتاب', '⭐', 'Close reviews with a clear reader verdict.', 'اختم المراجعة بخلاصة واضحة للقارئ.'],
      ]],
      ['Voice, Style & Authorship', 'بصمة الكاتب وتطوير الأسلوب الخاص بالإنجليزية', 'الانتقال من تقليد القوالب إلى التعبير الواثق الأصيل.', 'تأسيس صوت كتابي واضح وطبيعي.', [
        ['voice', 'صوت الكاتب الفريد', 'الإيقاع والاختيارات التي تميز أسلوبك', '🎙️', 'Your authentic voice emerges through frequent writing.', 'يبرز صوتك الأصيل عبر الكتابة المتكررة.'],
        ['diction', 'انتقاء الألفاظ', 'اختيار الكلمة الأدق بين عدة مترادفات', '📖', 'Sharp diction eliminates vague fillers.', 'انتقاء الألفاظ الدقيق يلغي الحشو الغامض.'],
        ['restraint', 'رصانة واقتصاد لغوي', 'عدم الإكثار من التهويل عندما تكفي الحقائق', '⚖️', 'Quiet restraint carries greater dignity.', 'الرصانة والاقتصاد يمنحان هيبة أكبر.'],
        ['clarity', 'صفاء ونصاعة', 'أعلى مراتب الأسلوب أن يُفهم فوراً وبجمال', '💎', 'Clarity remains the crown of great style.', 'يظل الوضوح تاج الأسلوب الرفيع.'],
      ]],
    ],
  },
  {
    prefix: 'c1-lead',
    unitGroupAr: 'القيادة التنفيذية والدبلوماسية المهنية C1',
    emoji: '🤝',
    items: [
      ['Executive Presence & Composure', 'الحضور التنفيذي والاتزان تحت الضغط', 'التحدث بإيجاز، تلخيص الخيارات، وضبط نبرة الصوت في الأزمات.', 'إدارة إحاطة عليا بثقة وهدوء.', [
        ['composure', 'رباطة الجأش', 'هدوء واتزان في اللحظات المتوترة', '🧘', 'Leaders project steady composure in crises.', 'يُظهر القادة رباطة جأش في الأزمات.'],
        ['brevity', 'إيجاز بليغ', 'اختصار الكلام في لب القرار دون إطالة', '⏱️', 'Executive briefings demand respectful brevity.', 'تتطلب الإحاطات العليا إيجازاً رصيناً.'],
        ['gravitas', 'وقار ورصانة مهنية', 'ثقل هادئ يدفع المستمع للإنصات والاحترام', '🏛️', 'Preparation builds calm analytical gravitas.', 'التحضير يبني وقاراً تحليلياً هادئاً.'],
        ['decisiveness', 'الحسم المسؤول', 'إصدار القرار بعد سماع الآراء دون تسويف', '🎯', 'Pair empathy with timely decisiveness.', 'اجمع بين التعاطف والحسم في وقته.'],
      ]],
      ['Managing Up & Stakeholder Alignment', 'إدارة التوقعات ومواءمة أصحاب المصلحة', 'إبلاغ القيادات بالمخاطر مبكراً وتقديم حلول جاهزة.', 'إرسال تحديث أسبوعي واضح للإدارة.', [
        ['alignment', 'مواءمة وتوافق', 'توحيد الأولويات بين فرق متعددة المهام', '🧭', 'Confirm cross-team alignment before sprints.', 'تأكد من مواءمة الفرق قبل البدء.'],
        ['flag', 'ينبّه مبكراً', 'الإشارة لمخاطرة قبل تحولها لأزمة', '🚩', 'Flag timeline bottlenecks three weeks ahead.', 'نبّه لاختناقات الجدول قبل ثلاثة أسابيع.'],
        ['escalate', 'يرفع المسألة', 'طلب دعم مستوى أعلى عند تجاوز الصلاحية', '⬆️', 'Escalate blocked approvals with clear options.', 'ارفع الطلبات المتوقفة مع خيارات واضحة.'],
        ['buyin', 'قناعة ودعم الشركاء', 'موافقة حقيقية من الفرق التي ستنفذ القرار', '🤝', 'Early listening secures lasting stakeholder buyin.', 'الإنصات المبكر يكسب قناعة دائمة.'],
      ]],
      ['High-Stakes Negotiation Nuance', 'دقائق التفاوض في الصفقات الكبرى', 'فهم البديل الأفضل (BATNA) والصمت التفاوضي المدروس.', 'تحسين شروط الشراكة دون توتير الأجواء.', [
        ['stalemate', 'تعثر التفاوض', 'توقف الحوار عند نقطة متعارضة حادة', '🚧', 'Reframe terms to unlock a tense stalemate.', 'أعد صياغة الشروط لفك التعثر المتوتر.'],
        ['reciprocal', 'متبادل التكافؤ', 'تنازل يقابله التزام موازٍ من الطرف الآخر', '⚖️', 'Seek reciprocal safeguards in joint ventures.', 'اطلب ضمانات متبادلة في الشراكات.'],
        ['anchor', 'نقطة الارتكاز الأولى', 'الرقم أو المبدأ الافتتاحي الذي يوجّه النقاش', '⚓', 'Support opening anchors with market benchmarks.', 'ادعم نقطة الارتكاز بمعايير السوق.'],
        ['walkaway', 'حد الانسحاب الواضح', 'معرفة النقطة التي يصبح بعدها الاتفاق خاسراً', '🚪', 'Know your walkaway threshold before entering.', 'اعرف حد الانسحاب قبل دخول القاعة.'],
      ]],
      ['Strategic Planning & Long-Term Vision', 'التخطيط الاستراتيجي وبناء الرؤية', 'الربط بين الأهداف السنوية والقدرات الواقعية.', 'صياغة خارطة طريق سنوية مقنعة.', [
        ['horizon', 'أفق استراتيجي', 'تخطيط يمتد لثلاث إلى خمس سنوات قادمة', '🔭', 'Set measurable milestones across a three-year horizon.', 'ضع محطات قياس لأفق ثلاث سنوات.'],
        ['allocate', 'يعيد توزيع الموارد', 'توجيه الوقت والميزانية للأكثر أثراً', '📊', 'Allocate engineering hours toward core reliability.', 'وجّه ساعات الهندسة نحو الاعتمادية الأساسية.'],
        ['synergy', 'تآزر وتكامل', 'تعاون قسمين ينتج قيمة أكبر من عملهما منفردين', '🔗', 'Audio and SRS create natural learning synergy.', 'الصوت والمراجعة المتباعدة يصنعان تكاملاً طبيعياً.'],
        ['pivot', 'تحول مسار ذكي', 'تغيير التكتيك بناءً على تعلم جديد من الواقع', '🔄', 'Adapt quickly when evidence warrants a pivot.', 'تكيّف سريعاً عندما تسوّغ الأدلة تحولاً.'],
      ]],
      ['Crisis Communication & Apology', 'إدارة الخطاب الإعلامي وقت الأزمات', 'الاعتراف الواضح بالخطأ، تعويض المتضررين، وخطة المنع.', 'كتابة رسالة شفافية ترفع الثقة.', [
        ['forthcoming', 'صريح وشفاف فوراً', 'تقديم الحقائق كاملة دون مراوغة أو إخفاء', '💬', 'Remain forthcoming about root failure causes.', 'ابقَ صريحاً حول أسباب الخلل الجذرية.'],
        ['accountability', 'تحمل المسؤولية الكاملة', 'الاعتراف بالتقصير دون إلقاء اللوم على الظروف', '🛡️', 'Genuine apologies begin with clear accountability.', 'الاعتذار الصادق يبدأ بتحمل المسؤولية.'],
        ['remediate', 'يعالج ويصلح الأثر', 'تعويض المستخدمين وإصلاح العيب التقني', '🔧', 'Publish timelines showing how teams remediate bugs.', 'انشر جداول توضح كيفية إصلاح الأعطال.'],
        ['trustworthy', 'جدير بالثقة', 'سمعة تُبنى بصدق السلوك في السراء والضراء', '✅', 'Honest crisis updates preserve trustworthy brands.', 'التحديثات الصادقة تحفظ ثقة الجمهور.'],
      ]],
      ['Mentoring & Growing Future Leaders', 'رعاية الكفاءات وبناء قادة الصف الثاني', 'تقديم التحديات المناسبة والسؤال الموجّه بدل الجواب الجاهز.', 'قيادة جلسة توجيه مهني عميقة.', [
        ['nurture', 'يرعى وينمّي', 'الاستثمار الصبور في مواهب الفريق الصاعدة', '🌱', 'Great directors nurture independent thinkers.', 'يرعى المديرون العظماء المفكرين المستقلين.'],
        ['delegate', 'يفوّض بتدرج', 'منح صلاحيات أوسع مع شبكة أمان داعمة', '🚀', 'Delegate visible presentations to rising analysts.', 'فوّض العروض المهمة للمحللين الصاعدين.'],
        ['coaching', 'توجيه بالسؤال', 'مساعدة الزميل على اكتشاف الحل بنفسه', '🧭', 'Use coaching questions before giving solutions.', 'استخدم أسئلة التوجيه قبل إعطاء الحل.'],
        ['succession', 'تعاقب وتوارث القيادة', 'تهيئة بدائل جاهزة لضمان استمرار العمل', '🔄', 'Plan thoughtful succession for key roles.', 'خطط لتعاقب قيادي مدروس للأدوار الرئيسية.'],
      ]],
      ['Leading Organizational Change', 'قيادة التغيير المؤسسي وتقليل المقاومة', 'إشراك الفرق مبكراً وشرح السبب قبل الأداة.', 'تقديم نظام عمل جديد بسلاسة.', [
        ['transition', 'مرحلة انتقالية', 'فترة العبور من النظام القديم إلى الجديد', '🌉', 'Support staff throughout every software transition.', 'ادعم الفريق خلال كل مرحلة انتقالية.'],
        ['skepticism', 'تشكيك طبيعي', 'تساؤلات مشروعة لمن اعتاد النظام السابق', '🤔', 'Welcome skepticism as useful design feedback.', 'رحّب بالتساؤلات كملاحظات تصميمية مفيدة.'],
        ['embed', 'يرسّخ في العمل اليومي', 'تحول الأداة الجديدة لعادة سلسة لدى الجميع', '⚙️', 'Coaching embeds new habits after launch.', 'التدريب يرسخ العادات الجديدة بعد الإطلاق.'],
        ['momentum', 'قوة استمرار التغيير', 'إنجازات مبكرة سريعة تثبت نجاح التحول', '📈', 'Early wins sustain change momentum.', 'النجاحات المبكرة تديم زخم التغيير.'],
      ]],
      ['Cross-Cultural Executive Summits', 'القمم الدولية واللقاءات التنفيذية', 'مراعاة الفروق في التوقيت والمقام وتفضيلات الحوار المباشر وغير المباشر.', 'تمثيل مؤسستك باقتدار في مؤتمر دولي.', [
        ['diplomacy', 'دبلوماسية رفيعة', 'فن إدارة العلاقات الدولية بلطف وحصافة', '🌍', 'Corporate diplomacy prevents cultural friction.', 'الدبلوماسية المهنية تمنع الاحتكاك الثقافي.'],
        ['protocol', 'بروتوكول الترحيب والترتيب', 'الالتزام بالتقاليد الرسمية للمضيف والضيف', '🎩', 'Check host protocol prior to arrival.', 'راجع بروتوكول المضيف قبل الوصول.'],
        ['consensus', 'توافق متعدد الأطراف', 'صياغة بيان يجمع الأولويات المشتركة', '🤝', 'Patient dialogue yields durable consensus.', 'الحوار الصبور يثمر توافقاً دائماً.'],
        ['delegate', 'مندوب وممثل رسمي', 'الشخص المخوّل بالحديث والتوقيع باسم الجهة', '🪪', 'Summit delegates shared national literacy targets.', 'تبادل مندوبو القمة أهداف محو الأمية.'],
      ]],
      ['Decision Audits & Post-Mortems', 'مراجعة ما بعد المشاريع دون لوم شخصي', 'تحليل سبب الخطأ في النظام لا معاقبة المبلغين.', 'إدارة جلسة دروس مستفادة بأمان نفسي.', [
        ['blameless', 'تحليل خالٍ من اللوم الشخصي', 'التركيز على ثغرات العملية لا إحراج الأفراد', '🛡️', 'Run blameless reviews after server incidents.', 'أدر مراجعات بلا لوم بعد حوادث النظام.'],
        ['hindsight', 'الإدراك المتأخر', 'رؤية الأمور بوضوح بعد وقوع النتيجة', '🔍', 'Avoid judging early risks solely by hindsight.', 'تجنب الحكم على المخاطر المبكرة بإدراك متأخر.'],
        ['systemic', 'بنيوي شامل', 'خلل ناتج عن تصميم العملية لا سهو عابر', '⚙️', 'Fix systemic checklist gaps permanently.', 'أصلح ثغرات القوائم البنيوية بشكل دائم.'],
        ['preventive', 'ضمانة استباقية', 'تحصين يغلق باب تكرار المشكلة مستقبلاً', '✅', 'Every post-mortem ends with preventive checks.', 'كل مراجعة تختتم بفحوصات وقائية.'],
      ]],
      ['C1 Capstone: High-Impact Communication', 'تتويج المستوى C1: التواصل القيادي والأكاديمي', 'الجمع بين الإقناع والوضوح والدقة الأخلاقية في كل حوار.', 'الاستعداد لمستوى الإتقان التام C2.', [
        ['command', 'تمكّن راسخ', 'سيطرة متزنة على الفكرة والأسلوب والجمهور', '🎓', 'C1 speakers command both clarity and warmth.', 'متحدثو C1 يجمعون بين الوضوح والدفء.'],
        ['synthesis', 'تركيب معرفي عميق', 'قدرة على ربط التخصصات المتباعدة بسهولة', '🧬', 'Synthesize insights swiftly during live debates.', 'ادمج الأفكار بسرعة أثناء المناظرات الحية.'],
        ['precision', 'إصابة المعنى بدقة', 'اختيار اللفظ الذي يغلق باب التأويل الخاطئ', '🎯', 'Precision saves hours of needless clarification.', 'الدقة توفر ساعات من التوضيح غير الضروري.'],
        ['eloquent', 'بليغ ومؤثر', 'خطاب يترك بصمة فكرية وإنسانية باقية', '✨', 'Step confidently toward C2 eloquence.', 'اخطُ بثقة نحو بلاغة المستوى C2.'],
      ]],
    ],
  },
  {
    prefix: 'c1-mastery',
    unitGroupAr: 'إتقان التراكيب المعقدة C1',
    emoji: '🧩',
    items: [
      ['Complex Subordination & Embedding', 'الجمل التابعة المعقدة والتضمين النحوي', 'ربط ثلاث أفكار متدرجة في جملة واحدة سليمة بلا تعقيد مخل.', 'تنويع طول الجمل بإتقان.', [
        ['subordinate', 'جملة فرعية تابعة', 'عبارة تكمل وتقيّد معنى الجملة الرئيسية', '🔗', 'Place subordinate clauses strategically for flow.', 'ضع الجمل الفرعية بذكاء لانسياب النص.'],
        ['whereas', 'في المقابل', 'مقارنة دقيقة بين نتيجتين متقابلتين', '⚖️', 'Drafts grew shorter, whereas clarity soared.', 'قصرت المسودات، بينما ارتفع الوضوح.'],
        ['provided', 'شريطة أن', 'شرط صارم لا يتم الإجراء بدونه', '📜', 'Access syncs provided users verify emails.', 'تتزامن البيانات شريطة توثيق البريد.'],
        ['notwithstanding', 'رغم ذلك', 'حرف رسمي يعني على الرغم من العائق', '🛡️', 'Progress continued notwithstanding tight budgets.', 'استمر التقدم رغم الميزانيات المحدودة.'],
      ]],
      ['Nominalization in Academic Prose', 'الاسمية والمصادر في الكتابة الأكاديمية', 'تحويل الأفعال إلى مصادر اسمية لرفع الرسمية والتركيز.', 'صياغة ملخصات بحثية رصينة.', [
        ['implementation', 'تنفيذ فعلي', 'تحويل الخطة النظرية لعمل مطبق', '⚙️', 'Rapid implementation validated the new syllabus.', 'التنفيذ السريع أثبت صلاحية المنهج.'],
        ['proliferation', 'انتشار سريع متكاثر', 'تزايد متسارع لظاهرة أو أداة رقمية', '📈', 'The proliferation of podcasts aided learners.', 'انتشار البودكاست ساعد المتعلمين.'],
        ['erosion', 'تآكل وتراجع بطيء', 'انحسار تدريجي في المعايير أو الثقة', '📉', 'Guard against subtle erosion of standards.', 'احمِ من التآكل اللطيف للمعايير.'],
        ['culmination', 'ذروة وتتويج', 'النتيجة النهائية التي تتوج جهداً طويلاً', '🏆', 'Graduation marked the culmination of dedication.', 'مثّل التخرج تتويجاً للتفاني.'],
      ]],
      ['Inversion with Negative Adverbials', 'التقديم والتأخير مع ظروف النفي المتقدمة', 'استخدام Scarcely, Hardly, Under no circumstances بمهارة.', 'إضافة فخامة أسلوبية مدروسة في الخطب.', [
        ['scarcely', 'بالكاد / لم يكد', 'تزامن سريع جداً بين حدثين متتاليين', '⚡', 'Scarcely had class ended when rain fell.', 'لم تكد تنتهي الحصة حتى هطل المطر.'],
        ['seldom', 'قلّما / نادراً ما', 'توكيد ندرة حدوث الظاهرة بتصدر الجملة', '🔹', 'Seldom do six hundred modules align so cleanly.', 'قلّما تنتظم ستمائة وحدة بهذا الصفاء.'],
        ['under', 'تحت أي ظرف', 'حظر تام وقاطع لإجراء خطير', '🚫', 'Under no circumstances expose private keys.', 'تحت أي ظرف لا تكشف المفاتيح السرية.'],
        ['only', 'فقط حينها', 'ربط النتيجة بتحقق شرط محدد أولاً', '🔑', 'Only after testing did teams release code.', 'فقط بعد الاختبار أطلقت الفرق الكود.'],
      ]],
      ['Participle & Absolute Constructions', 'التراكيب المطلقة وأسماء الفاعل والمفعول', 'كتابة مقدمات مشهدية موجزة وغنية مثل All things considered.', 'إثراء الرواية والتقرير الرفيع.', [
        ['considering', 'بأخذ الأمر بعين الاعتبار', 'تقييم متزن يشمل كل المعطيات المتاحة', '⚖️', 'All things considered, retention exceeded targets.', 'بأخذ الكل في الحسبان، فاق الاحتفاظ الأهداف.'],
        ['driven', 'مدفوع بـ', 'تحريك الحدث نتيجة عامل رئيسي محدد', '🚀', 'Driven by curiosity, readers stayed engaged.', 'مدفوعين بالفضول، بقي القراء منجذبين.'],
        ['assuming', 'بافتراض صحة', 'تأسيس استنتاج على فرضية معلنة', '🤔', 'Assuming steady habits, fluency follows surely.', 'بافتراض ثبات العادات، تتبع الطلاقة يقيناً.'],
        ['granted', 'مُسلَّم به مؤقتاً', 'الاعتراف بنقطة قبل استكمال الحجة المقابلة', '🤝', 'Granted it takes time, results last decades.', 'مسلّم أنه يتطلب وقتاً، لكن النتائج تدوم عقوداً.'],
      ]],
      ['Discourse Markers of Contrast & Concession', 'أدوات التباين والاستدراك المتقدمة', 'استخدام Be that as it may وEven so وOn the contrary.', 'إدارة الانتقال المنطقي بين الفقرات.', [
        ['contrary', 'على العكس تماماً', 'تصحيح تصور خاطئ بمعلومة مضادة', '🔄', 'On the contrary, adults learn languages well.', 'على العكس تماماً، يتعلم الكبار اللغات ببراعة.'],
        ['nevertheless', 'مع ذلك كله', 'إثبات الفكرة رغم وجود صعوبة حقيقية', '➡️', 'Costs ran high; nevertheless, value justified them.', 'ارتفعت التكاليف؛ ومع ذلك برّرتها القيمة.'],
        ['meanwhile', 'بالتوازي وفي الوقت ذاته', 'رصد مسارين متزامنين في تقرير واحد', '🔀', 'Meanwhile, audio lessons doubled completion.', 'في الأثناء، ضاعفت الدروس الصوتية الإتمام.'],
        ['irrespective', 'بغض النظر عن', 'شمول القاعدة دون تأثر بعامل فرعي', '🌐', 'Rules apply irrespective of prior rank.', 'تنطبق القواعد بغض النظر عن الرتبة السابقة.'],
      ]],
      ['Nuanced Modals of Deduction & Regret', 'الأفعال الناقصة للاستنتاج الماضي والتمني', 'التمييز بين could have وmust have وneedn’t have.', 'التعبير الدقيق عن استنتاجات الماضي.', [
        ['inevitable', 'حتمي لا مفر منه', 'نتيجة كانت متوقعة منطقياً من المعطيات', '⏳', 'Exhaustion must have slowed final edits.', 'لا بد أن الإرهاق أبطأ المراجعات الأخيرة.'],
        ['avoidable', 'كان بالإمكان تجنبه', 'خطأ لم يكن ليحدث مع تخطيط أبكر', '🛡️', 'Those shipping delays could have been avoided.', 'كان يمكن تجنب تأخيرات الشحن تلك.'],
        ['superfluous', 'زائد عن الحاجة', 'إجراء قمت به ولم يكن مطلوباً أصلاً', '✂️', 'You needn’t have printed every page.', 'لم تكن بحاجة لطباعة كل صفحة.'],
        ['overlooked', 'مُغفَل / غير منتبه له', 'تفصيل صغير فات مراجعتنا الأولى', '🔍', 'One comma might have changed interpretation.', 'ربما غيّرت فاصلة واحدة التفسير.'],
      ]],
      ['Advanced Prepositional Phrases', 'العبارات الجارّة الرفيعة في المراسلات', 'استخدام with regard to وby virtue of وin light of وprior to.', 'صياغة المذكرات الرسمية باحترافية عالية.', [
        ['virtue', 'بفضل / بموجب', 'تحقق ميزة كنتيجة مباشرة لصفة أو سبب', '🌟', 'She succeeded by virtue of steady discipline.', 'نجحت بفضل الانضباط المستمر.'],
        ['light', 'في ضوء المعطيات', 'تعديل خطة بناءً على معلومات ظهرت حديثاً', '💡', 'In light of feedback, we simplified steps.', 'في ضوء الملاحظات، بسّطنا الخطوات.'],
        ['prior', 'قبل حدوث', 'توقيت يسبق الحدث الرئيسي رسمياً', '⏮️', 'Complete backups prior to deploying code.', 'أتمم النسخ الاحتياطي قبل نشر الكود.'],
        ['regard', 'فيما يتعلق بـ', 'توجيه الحديث نحو موضوع محدد بوضوح', '📌', 'With regard to pacing, ten minutes fits.', 'فيما يخص الوتيرة، عشر دقائق مناسبة.'],
      ]],
      ['Elision, Substitution & Concise Prose', 'الحذف والإحالة اللغوية لتفادي التكرار', 'استخدام so, not, former, latter, respectively.', 'جعل الجمل الإنجليزية رشيقة ومترابطة.', [
        ['respective', 'كلٌّ على الترتيب', 'ربط قائمتين بنفس تسلسل العناصر', '🔢', 'A1 and C2 hold basic and eloquent words respectively.', 'يحوي A1 وC2 كلمات أساسية وبليغة على الترتيب.'],
        ['latter', 'الأخير المذكور', 'الإشارة إلى الخيار الثاني من خيارين ذُكرا', '👉', 'Between speed and accuracy, favor the latter.', 'بين السرعة والدقة، رجّح الأخيرة.'],
        ['former', 'الأول المذكور سابقاً', 'الإشارة إلى العنصر الأول من ثنائي سلف ذكره', '👈', 'Habits beat cramming; the former builds recall.', 'العادات تغلب التكديس؛ والأولى تبني التذكر.'],
        ['omission', 'حذف مقصود للرشاقة', 'اختصار الكلمة المكررة إذا فُهمت من السياق', '✂️', 'Thoughtful omission avoids clumsy repetition.', 'الحذف المدروس يتجنب التكرار الثقيل.'],
      ]],
      ['Distinguishing Easily Confused Pairs C1', 'تمييز الثنائيات المتشابهة في المستوى المتقدم', 'الفرق بين elicit/illicit وcomplement/compliment وdisinterested/uninterested.', 'صقل الدقة الإملائية والدلالية.', [
        ['elicit', 'يستخرج / يستثير رداً', 'تشجيع مستمع على مشاركة رأي أو معلومة', '💬', 'Open prompts elicit richer student examples.', 'الأسئلة المفتوحة تستثير أمثلة أغنى.'],
        ['complement', 'يكمّل ويتمّم', 'إضافة عنصر يرفع جمال وتوازن الآخر', '🧩', 'Audio clips complement written flashcards cleanly.', 'المقاطع الصوتية تكمّل البطاقات المكتوبة بوضوح.'],
        ['disinterested', 'محايد لا مصلحة شخصية له', 'حَكَم نزيه غير منحاز لطرف', '⚖️', 'Trials need disinterested external reviewers.', 'تحتاج التجارب لمراجعين خارجيين محايدين.'],
        ['imminent', 'وشيك الوقوع', 'حدث قريب جداً يكاد يقع الآن', '⏳', 'Prepare umbrellas when storms look imminent.', 'جهّز المظلات عندما تبدو العواصف وشيكة.'],
      ]],
      ['Cohesion, Rhythm & Paragraph Cadence', 'التماسك النصي وإيقاع الفقرة المتكاملة C1', 'ربط بداية كل جملة بما قبلها لتسهيل القراءة السريعة.', 'تحرير مقال متكامل بمعايير C1.', [
        ['cohesion', 'تماسك نسيج النص', 'ترابط الكلمات والإحالات داخل الفقرة', '🧶', 'Lexical cohesion guides readers effortlessly.', 'التماسك اللفظي يوجه القراء دون عناء.'],
        ['anchor', 'يربط ويُثبّت الفكرة', 'جملة تبدأ بما هو مألوف قبل تقديم الجديد', '⚓', 'Anchor each sentence in familiar context first.', 'اربط كل جملة بسياق مألوف أولاً.'],
        ['crescendo', 'تصاعد تدريجي للفكرة', 'تنامي القوة البلاغية حتى الخاتمة الحاسمة', '📈', 'Build paragraphs cleanly toward an insight crescendo.', 'ابنِ الفقرات بتصاعد نحو البصيرة الختامية.'],
        ['fluidity', 'انسيابية وسلاسة', 'قراءة مريحة لا تتعثر بالصياغة المتكلفة', '🌊', 'Read drafts aloud to verify natural fluidity.', 'اقرأ المسودات جهراً للتحقق من الانسيابية.'],
      ]],
    ],
  },
];

const C1_PART2_SPECS: CompactLessonSpec[] = C1_PART2_GROUPS.flatMap((grp) =>
  grp.items.map((item, idx) => ({
    id: `${grp.prefix}-${String(idx + 1).padStart(2, '0')}`,
    title: item[0],
    titleAr: item[1],
    descriptionAr: item[2],
    objectiveAr: item[3],
    unitGroupAr: grp.unitGroupAr,
    emoji: grp.emoji,
    words: item[4],
  })),
);

export const C1_TOPICS_PART2 = hydrateLevelLessons('C1', C1_PART2_SPECS);
