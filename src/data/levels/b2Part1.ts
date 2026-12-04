import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const B2_PART1_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'b2-mindset',
    unitGroupAr: 'القيادة وعلم النفس العملي',
    emoji: '🧠',
    items: [
      ['Mindset & Resilience', 'العقلية والمرونة النفسية', 'تطوير عقلية النمو والقدرة على التكيف مع التحديات.', 'التعبير بدقة عن الثبات والوضوح تحت الضغط.', [
        ['resilient', 'مرن نفسياً', 'قادر على التعافي والتكيف بسرعة', '🌱', 'Stay resilient under pressure.', 'ابقَ مرناً تحت الضغط.', '/rɪˈzɪljənt/'],
        ['clarity', 'وضوح ذهني', 'صفاء الفكرة وسهولة إيصالها', '💡', 'Speak with clarity during briefings.', 'تحدث بوضوح أثناء الإحاطات.', '/ˈklærəti/'],
        ['perseverance', 'مثابرة', 'مواصلة العمل رغم الصعوبات', '🏔️', 'Perseverance turns setbacks into lessons.', 'المثابرة تحول العقبات إلى دروس.'],
        ['adaptable', 'قابل للتكيف', 'مرن عند تغير الخطط والظروف', '🔄', 'Adaptable teams handle change smoothly.', 'الفرق المتكيفة تتعامل مع التغيير بسلاسة.'],
      ]],
      ['Emotional Intelligence at Work', 'الذكاء العاطفي في القيادة', 'قراءة مشاعر الفريق وضبط الانفعال.', 'إدارة نقاش متوتر بحكمة.', [
        ['selfaware', 'واعٍ بذاته', 'يفهم نقاط قوته وردود فعله', '🪞', 'Selfaware leaders pause before reacting.', 'القادة الواعون يتأنون قبل الرد.'],
        ['compose', 'يضبط أعصابه', 'يحافظ على هدوئه في المواقف الصعبة', '🧘', 'Compose yourself prior to tough calls.', 'اضبط أعصابك قبل المكالمات الصعبة.'],
        ['rapport', 'ألفة مهنية', 'علاقة ثقة وتفاهم بين الزملاء', '🤝', 'Build genuine rapport with new staff.', 'ابنِ ألفة حقيقية مع الموظفين الجدد.'],
        ['tactful', 'لَبِق', 'يقول الحقيقة بلطف دون تجريح', '💬', 'Offer tactful feedback after drafts.', 'قدّم ملاحظات لبقة بعد المسودات.'],
      ]],
      ['Decision Making Under Uncertainty', 'اتخاذ القرار في ظروف غامضة', 'تقييم المخاطر حين لا تتوفر كل البيانات.', 'تبرير قرار استراتيجي بوضوح.', [
        ['uncertainty', 'عدم اليقين', 'نقص المعلومات المؤكدة عن المستقبل', '🌫️', 'Act decisively despite market uncertainty.', 'تصرف بحسم رغم غموض السوق.'],
        ['assess', 'يقيّم المخاطر', 'تحليل العواقب والاحتمالات بدقة', '⚖️', 'Assess risks prior to launching features.', 'قيّم المخاطر قبل إطلاق الميزات.'],
        ['mitigate', 'يخفف الأثر', 'تقليل الخسارة المحتملة مسبقاً', '🛡️', 'Backups mitigate unexpected downtime.', 'النسخ الاحتياطية تخفف التوقف المفاجئ.'],
        ['decisive', 'حاسم', 'يختار المسار بثقة وفي الوقت المناسب', '🎯', 'Decisive leadership prevents costly delays.', 'القيادة الحاسمة تمنع التأخيرات المكلفة.'],
      ]],
      ['Constructive Feedback Loops', 'تقديم وتلقي النقد البنّاء', 'توجيه الملاحظة للسلوك لا للشخص.', 'تحويل الملاحظات إلى خطة تحسين.', [
        ['constructive', 'بنّاء', 'نقد يهدف للتطوير لا للإحباط', '🧱', 'Give constructive advice on clarity.', 'قدّم نصيحة بناءة حول الوضوح.'],
        ['objective', 'موضوعي', 'مستند إلى معايير واضحة لا أهواء', '📏', 'Keep performance reviews strictly objective.', 'اجعل تقييمات الأداء موضوعية تماماً.'],
        ['receptive', 'متقبّل للنصح', 'منفتح للاستماع دون دفاعية', '👂', 'Stay receptive to fresh perspectives.', 'ابقَ منفتحاً لوجهات النظر الجديدة.'],
        ['refine', 'يصقل / يحسّن', 'تطوير العمل خطوة إضافية للجودة', '✨', 'Refine the proposal using user feedback.', 'صقل المقترح باستخدام آراء المستخدمين.'],
      ]],
      ['Negotiation & Mutual Gain', 'التفاوض وتحقيق المكسب المشترك', 'البحث عن مصالح الطرفين لا مجرد التنازل.', 'إدارة مفاوضات عقد أو راتب.', [
        ['leverage', 'ورقة قوة / نفوذ', 'عنصر يمنحك موقعاً أقوى في التفاوض', '⚖️', 'Data gives you strong negotiation leverage.', 'البيانات تمنحك قوة تفاوضية.'],
        ['concession', 'تنازل محسوب', 'تقديم مرونة مقابل مكسب آخر', '🤝', 'Every concession should earn reciprocal value.', 'كل تنازل يجب أن يقابله قيمة متبادلة.'],
        ['mutual', 'متبادل', 'مشترك بين الطرفين بالمنفعة', '🔗', 'Aim for mutual benefit across contracts.', 'استهدف المنفعة المتبادلة في العقود.'],
        ['deadlock', 'طريق مسدود', 'توقف المفاوضات دون اتفاق', '🚧', 'Fresh proposals broke the negotiation deadlock.', 'كسرت المقترحات الجديدة جمود التفاوض.'],
      ]],
      ['Delegating Tasks Effectively', 'تفويض المهام وتمكين الفريق', 'منح الصلاحية مع وضوح النتيجة المتوقعة.', 'نقل مسؤولية مشروع لزميل موثوق.', [
        ['delegate', 'يفوّض', 'توكيل مهمة مع صلاحيات تنفيذها', '📋', 'Effective managers delegate routine approvals.', 'المديرون الفعالون يفوضون الموافقات الروتينية.'],
        ['autonomy', 'استقلالية', 'حرية اختيار أسلوب التنفيذ', '🦅', 'Teams thrive when given clear autonomy.', 'تزدهر الفرق عند منحها استقلالية واضحة.'],
        ['accountable', 'مسؤول عن النتيجة', 'يلتزم بجودة المخرجات النهائية', '🎯', 'Stay accountable for final quality.', 'ابقَ مسؤولاً عن الجودة النهائية.'],
        ['empower', 'يمكّن', 'تزويد الآخرين بالثقة والأدوات', '💪', 'Training tools empower junior developers.', 'أدوات التدريب تمكّن المطورين الجدد.'],
      ]],
      ['Conflict Resolution Strategies', 'حل النزاعات المهنية بحكمة', 'التوسط بين طرفين والتركيز على الحل.', 'إعادة الانسجام بعد خلاف في الرأي.', [
        ['mediate', 'يتوسط لحل الخلاف', 'التدخل المحايد لتقريب وجهات النظر', '🕊️', 'Neutral leads mediate tense debates.', 'يتوسط القادة المحايدون في النقاشات الحادة.'],
        ['escalate', 'يتصاعد النزاع', 'زيادة حدة الخلاف إذا أُهمل', '📈', 'Resolve small disputes before they escalate.', 'حل الخلافات الصغيرة قبل أن تتصاعد.'],
        ['align', 'يُوحّد الرؤية', 'جعل الجميع يعمل نحو هدف مشترك', '🧭', 'Align team expectations early.', 'وحّد توقعات الفريق مبكراً.'],
        ['resolution', 'حل وتسوية', 'اتفاق ينهي الخلاف باحترام', '✅', 'Both parties welcomed a fair resolution.', 'رحّب الطرفان بتسوية عادلة.'],
      ]],
      ['Cognitive Biases & Clear Thinking', 'الانحيازات المعرفية والتفكير النقدي', 'التعرف على تحيز التأكيد والقفز للاستنتاج.', 'تجنب أخطاء الحكم السريعة.', [
        ['assumption', 'افتراض غير مختبر', 'فكرة نعتبرها صحيحة دون دليل كافٍ', '🤔', 'Challenge hidden assumptions early.', 'اختبر الافتراضات الخفية مبكراً.'],
        ['rational', 'عقلاني', 'مبني على المنطق والأدلة المتزنة', '🧠', 'Make rational choices beyond quick emotion.', 'اتخذ خيارات عقلانية بعيداً عن الانفعال.'],
        ['scrutinize', 'يفحص بدقة', 'تمحيص البيانات بحثاً عن ثغرات', '🔍', 'Scrutinize statistics before citing them.', 'افحص الإحصائيات بدقة قبل الاستشهاد بها.'],
        ['insight', 'بصيرة / فهم عميق', 'إدراك مفاجئ لجوهر المشكلة', '💡', 'User interviews revealed surprising insight.', 'كشفت مقابلات المستخدمين عن بصيرة مدهشة.'],
      ]],
      ['Time Blocking & Deep Work', 'العمل العميق وحماية التركيز', 'تخصيص كتل زمنية خالية من المقاطعات.', 'تصميم يوم عمل عالي الإنتاجية.', [
        ['profound', 'عميق الأثر', 'تفكير أو إنتاج يتطلب تركيزاً كاملاً', '🌊', 'Deep work produces profound breakthroughs.', 'العمل العميق ينتج اختراقات عميقة.'],
        ['fragmented', 'مجزأ ومشتت', 'مقسم لفترات قصيرة متقطعة', '🧩', 'Fragmented mornings ruin complex writing.', 'الصباحات المشتتة تفسد الكتابة المعقدة.'],
        ['prioritize', 'يرتّب الأولويات', 'وضع الأهم أولاً قبل العاجل الثانوي', '📌', 'Prioritize impact over busy noise.', 'رتّب الأهمية قبل الضجيج العاجل.'],
        ['momentum', 'زخم الإنجاز', 'استمرار التقدم بقوة متنامية', '🚀', 'Daily habits build unstoppable momentum.', 'العادات اليومية تبني زخماً لا يتوقف.'],
      ]],
      ['Overcoming Imposter Feelings', 'تجاوز الشك بالذات وبناء الثقة', 'توثيق الإنجازات والتعامل مع التعلم المستمر.', 'دعم زميل يشك في كفاءته.', [
        ['competent', 'كفؤ / مؤهل', 'يمتلك المهارة والمعرفة اللازمة', '🎓', 'Remind yourself you are fully competent.', 'ذكّر نفسك أنك مؤهل تماماً.'],
        ['acknowledge', 'يعترف بإنجازه', 'تقدير ما حققته بصدق دون غرور', '🏆', 'Acknowledge milestones you earned fairly.', 'اعترف بالإنجازات التي حققتها بجدارة.'],
        ['humble', 'متواضع للعلم', 'يعرف أن التعلم مستمر دون تقليل من نفسه', '🌱', 'Stay humble while trusting your skills.', 'ابقَ متواضعاً مع ثقتك بمهاراتك.'],
        ['growth', 'نمو وتطور', 'ارتقاء مستمر في المهارة والوعي', '📈', 'Discomfort often signals rapid growth.', 'عدم الارتياح يشير غالباً لنمو سريع.'],
      ]],
    ],
  },
  {
    prefix: 'b2-persuasion',
    unitGroupAr: 'الإقناع والخطابة B2',
    emoji: '🎙️',
    items: [
      ['Structuring Persuasive Arguments', 'بناء الحجة المقنعة', 'الادعاء الواضح، الدليل الداعم، والربط المنطقي.', 'تقديم حجة متكاملة في دقيقتين.', [
        ['argument', 'حجة منطقية', 'رأي مدعوم بأدلة وبراهين', '⚖️', 'Present one structured argument cleanly.', 'قدّم حجة منظمة بوضوح.'],
        ['claim', 'ادعاء / طرح', 'النقطة الرئيسية التي تدافع عنها', '📌', 'Support every central claim with data.', 'ادعم كل طرح رئيسي بالبيانات.'],
        ['coherent', 'متماسك', 'مرتبط الأجزاء منطقياً بلا تناقض', '🧩', 'A coherent essay convinces skeptical readers.', 'المقال المتماسك يقنع القراء المتشككين.'],
        ['compelling', 'مقنع وجذاب', 'قوي التأثير يصعب تجاهله', '✨', 'Share a compelling real-world case.', 'شارك حالة واقعية مقنعة.'],
      ]],
      ['Counterarguments & Rebuttals', 'معالجة الاعتراضات والرد عليها', 'استباق رأي المخالف وتفنيده بموضوعية.', 'تعزيز مقالك بالرد على الرأي الآخر.', [
        ['counter', 'يرد على الاعتراض', 'تقديم حجة تقابل الطرح المخالف', '🔄', 'Address counter viewpoints politely.', 'عالج وجهات النظر المقابلة بلطف.'],
        ['refute', 'يفنّد بالدليل', 'إثبات خطأ فكرة ببرهان منطقي', '🔍', 'Experiments refute outdated myths cleanly.', 'التجارب تفنّد الخرافات القديمة بوضوح.'],
        ['concede', 'يُسلّم بنقطة', 'الاعتراف بصحة جزء من طرح الآخر', '🤝', 'Concede valid constraints before proposing fixes.', 'اعترف بالقيود الصحيحة قبل اقتراح الحلول.'],
        ['strengthen', 'يقوّي الموقف', 'جعل الحجة أصلب أمام النقد', '🛡️', 'Honest counterpoints strengthen your thesis.', 'النقاط المضادة الصادقة تقوّي أطروحتك.'],
      ]],
      ['Public Speaking & Stage Presence', 'الإلقاء الجماهيري وحضور المنصة', 'استخدام الوقفات ونبرة الصوت والتواصل البصري.', 'افتتاح كلمة أمام جمهور كبير.', [
        ['posture', 'وقفة واثقة', 'وضعية جسم ثابتة تبعث الطمأنينة', '🧍', 'Open posture projects calm confidence.', 'الوقفة المنفتحة تعكس ثقة هادئة.'],
        ['articulate', 'فصيح وواضح النطق', 'ينطق الأفكار بدقة دون تلعثم', '🎙️', 'Articulate complex points simply.', 'عبّر عن النقاط المعقدة ببساطة.'],
        ['emphasis', 'توكيد صوتي', 'رفع أو خفض النبرة لإبراز كلمة مهمة', '🔊', 'Use vocal emphasis on key metrics.', 'استخدم التوكيد الصوتي على الأرقام المهمة.'],
        ['engage', 'يُشرك الجمهور', 'جذب انتباه الحضور بسؤال أو قصة', '👀', 'Engage listeners in the first thirty seconds.', 'اجذب المستمعين في أول ثلاثين ثانية.'],
      ]],
      ['Storytelling in Business', 'السرد القصصي في العروض والعمل', 'تحويل الأرقام الجامدة إلى قصة إنسانية مقنعة.', 'بدء عرض مشروع بقصة مستخدم.', [
        ['narrative', 'سرد قصصي', 'حكي متسلسل له بداية وتحدٍ وحل', '📖', 'Frame metrics inside a human narrative.', 'ضع الأرقام داخل سرد إنساني.'],
        ['relatable', 'قريب من الواقع', 'يشعر الجمهور أنه يمس حياتهم', '💛', 'Pick relatable examples from daily life.', 'اختر أمثلة قريبة من الحياة اليومية.'],
        ['turning', 'نقطة تحول', 'لحظة فاصلة يتغير عندها المسار', '🔄', 'Highlight the exact turning point.', 'أبرز نقطة التحول الدقيقة.'],
        ['resonate', 'يترك صدى وتأثيراً', 'يلامس عقول المستمعين ومشاعرهم', '🔔', 'Authentic stories resonate longer than slides.', 'القصص الأصيلة تدوم أطول من الشرائح.'],
      ]],
      ['Academic & Formal Registers', 'التمييز بين الأسلوب الرسمي والأكاديمي', 'اختيار المفردات الدقيقة في التقارير والمقالات.', 'تحويل جملة عامية إلى صياغة رسمية.', [
        ['formal', 'رسمي', 'أسلوب منضبط مناسب للعمل والأبحاث', '🎩', 'Use formal phrasing in grant applications.', 'استخدم صياغة رسمية في طلبات المنح.'],
        ['concise', 'موجز ودقيق', 'يؤدي المعنى بأقل كلمات دون حشو', '✂️', 'Concise writing respects reader time.', 'الكتابة الموجزة تحترم وقت القارئ.'],
        ['furthermore', 'علاوة على ذلك', 'أداة ربط تضيف حجة داعمة جديدة', '➕', 'Furthermore, longitudinal data supports this.', 'علاوة على ذلك، تدعم البيانات الممتدة هذا.'],
        ['whereas', 'بينما / في حين', 'أداة مقارنة بين حالتين متباينتين', '⚖️', 'Plan A lowers risk, whereas Plan B speeds launch.', 'الخطة أ تقلل المخاطر، بينما الخطة ب تسرّع الإطلاق.'],
      ]],
      ['Asking Sharp Analytical Questions', 'طرح الأسئلة التحليلية الدقيقة', 'كشف الفجوات في الخطط بأسلوب مهني.', 'استجواب فرضية مشروع بأدب.', [
        ['probe', 'يستقصي بعمق', 'طرح أسئلة تكشف الجذور لا السطح', '🔎', 'Probe beyond surface assumptions.', 'استقصِ ما وراء الافتراضات السطحية.'],
        ['implication', 'تبِعة / أثر بعيد', 'نتيجة غير مباشرة تترتب على قرار', '🌊', 'Consider long-term policy implications.', 'تأمل تبعات السياسة على المدى الطويل.'],
        ['criterion', 'معيار تقييم', 'مقياس واضح يُحكم به على النجاح', '📏', 'Define success criteria before testing.', 'حدد معايير النجاح قبل الاختبار.'],
        ['clarification', 'استيضاح', 'طلب تفسير إضافي لإزالة اللبس', '❓', 'Seek clarification on ambiguous terms.', 'اطلب استيضاحاً حول المصطلحات الغامضة.'],
      ]],
      ['Diplomatic Disagreement & Tact', 'الدبلوماسية في الاختلاف الحساس', 'رفض فكرة سيئة مع الحفاظ على العلاقة.', 'كتابة بريد رفض مهذب ومحترف.', [
        ['diplomatic', 'دبلوماسي', 'يحفظ الود والاحترام أثناء الخلاف', '🕊️', 'Write diplomatic replies under pressure.', 'اكتب ردوداً دبلوماسية تحت الضغط.'],
        ['hesitate', 'يتحفظ بلطف', 'التعبير المؤدب عن الشك أو التردد', '🤔', 'I hesitate to approve this hastily.', 'أتردد في اعتماد هذا على عجل.'],
        ['feasible', 'عملي وممكن التنفيذ', 'قابل للتطبيق ضمن الموارد المتاحة', '⚙️', 'That timeline looks barely feasible.', 'يبدو ذلك الجدول بالكاد قابلاً للتنفيذ.'],
        ['reconsider', 'يعيد النظر', 'مراجعة القرار بناءً على معطيات جديدة', '🔄', 'Please reconsider the shipping clause.', 'يرجى إعادة النظر في بند الشحن.'],
      ]],
      ['Summarizing Complex Debates', 'تلخيص المناظرات والملفات المركبة', 'استخلاص نقاط الاتفاق والاختلاف بموضوعية.', 'تقديم ملخص تنفيذي لاجتماع طويل.', [
        ['synthesize', 'يجمع ويؤلف', 'دمج عدة أفكار متفرقة في خلاصة واحدة', '🧬', 'Synthesize viewpoints from three teams.', 'لخّص وجهات نظر ثلاثة فرق.'],
        ['distill', 'يستخلص الجوهر', 'استخراج الفكرة المركزية من تفاصيل كثيرة', '💎', 'Distill long reports into five bullets.', 'استخلص التقارير الطويلة في خمس نقاط.'],
        ['divergence', 'تباين في الآراء', 'نقطة افتراق بين رؤيتين', '🔀', 'Note areas of major divergence clearly.', 'سجل مواضع التباين الرئيسية بوضوح.'],
        ['overview', 'نظرة شاملة', 'صورة عامة موجزة للموضوع كله', '🗺️', 'Start with a brief project overview.', 'ابدأ بنظرة شاملة موجزة للمشروع.'],
      ]],
      ['Media Literacy & Rhetoric Analysis', 'تحليل الخطاب الإعلامي والدعائي', 'تمييز الحقيقة من التهويل أو الانتقائية.', 'نقد إعلان أو مقال رأي بوعي.', [
        ['exaggerate', 'يبالغ', 'تضخيم الحدث فوق حجمه الحقيقي', '📣', 'Sensational headlines often exaggerate risk.', 'العناوين المثيرة غالباً ما تبالغ في الخطر.'],
        ['selective', 'انتقائي', 'اختيار ما يدعم الرأي وإخفاء الباقي', '✂️', 'Beware selective quotes taken out of context.', 'احذر الاقتباسات الانتقائية خارج سياقها.'],
        ['credible', 'موثوق / ذو مصداقية', 'جدير بالتصديق بناءً على سجل وسند', '✅', 'Check whether studies cite credible data.', 'تحقق مما إذا كانت الدراسات تستند لبيانات موثوقة.'],
        ['framing', 'تأطير الرسالة', 'زاوية العرض التي توجه فهم المتلقي', '🖼️', 'Word framing shapes reader impressions.', 'تأطير الكلمات يشكل انطباع القارئ.'],
      ]],
      ['Writing Executive Proposals', 'كتابة المقترحات التنفيذية', 'تحديد المشكلة، الحل المقترح، التكلفة والعائد.', 'صياغة عرض مقنع لإدارة المشروع.', [
        ['proposal', 'مقترح رسمي', 'وثيقة تعرض خطة لحل مشكلة أو تطوير عمل', '📑', 'Submit the training proposal Monday.', 'قدّم مقترح التدريب يوم الاثنين.'],
        ['scope', 'نطاق العمل', 'حدود المهام والمخرجات المشمولة', '📐', 'Define scope tightly to prevent delays.', 'حدد النطاق بدقة لمنع التأخير.'],
        ['outcome', 'مخرَج / نتيجة نهائية', 'الأثر الفعلي القابل للقياس بعد التنفيذ', '🎯', 'Measure learning outcomes after ninety days.', 'قس مخرجات التعلم بعد تسعين يوماً.'],
        ['allocate', 'يخصص موارد', 'توزيع الميزانية والوقت على البنود', '💼', 'Allocate hours weekly for team training.', 'خصّص ساعات أسبوعية لتدريب الفريق.'],
      ]],
    ],
  },
  {
    prefix: 'b2-tech',
    unitGroupAr: 'التقنية وأخلاقيات الذكاء الاصطناعي',
    emoji: '🤖',
    items: [
      ['AI Capabilities & Limitations', 'قدرات الذكاء الاصطناعي وحدوده', 'فهم متى يساعد النموذج ومتى يخطئ أو يهلوس.', 'تقييم مخرجات أداة ذكية بعقل نقدي.', [
        ['algorithm', 'خوارزمية', 'سلسلة خطوات رياضية لحل مشكلة', '⚙️', 'Understand how sorting algorithms rank feeds.', 'افهم كيف ترتب الخوارزميات المحتوى.'],
        ['automate', 'يؤتمت', 'تنفيذ المهام المتكررة برمجياً دون تدخل يدوي', '🤖', 'Automate invoices while keeping human review.', 'أتمت الفواتير مع إبقاء المراجعة البشرية.'],
        ['accuracy', 'دقة النتائج', 'مدى مطابقة الإجابة للحقيقة', '🎯', 'Verify output accuracy before publishing.', 'تحقق من دقة المخرجات قبل النشر.'],
        ['limitation', 'قيد / حد وظيفي', 'نقطة لا يستطيع النظام تجاوزها حالياً', '🚧', 'Every software model has clear limitations.', 'لكل نموذج برمجي حدود واضحة.'],
      ]],
      ['Data Privacy & Digital Rights', 'خصوصية البيانات والحقوق الرقمية', 'إدارة الأذونات وتشفير البيانات وحقوق المستخدم.', 'مراجعة سياسة خصوصية تطبيق بوعي.', [
        ['consent', 'موافقة صريحة', 'إذن واعٍ يمنحه المستخدم قبل جمع بياناته', '✅', 'Apps must request explicit user consent.', 'يجب أن تطلب التطبيقات موافقة صريحة.'],
        ['encrypt', 'يشفّر البيانات', 'تحويل المعلومات لرموز غير مقروءة للمتطفل', '🔐', 'Encrypt sensitive records in transit.', 'شفّر السجلات الحساسة أثناء النقل.'],
        ['anonymous', 'مجهول الهوية', 'بيانات لا تكشف شخصك الحقيقي', '🕶️', 'Aggregate analytics should remain anonymous.', 'يجب أن تبقى التحليلات المجمعة مجهولة الهوية.'],
        ['breach', 'اختراق بيانات', 'وصول غير مصرح به لمعلومات خاصة', '🚨', 'Prompt alerts limit damage after breaches.', 'التنبيهات الفورية تحد من الضرر بعد الاختراق.'],
      ]],
      ['Software Lifecycle & Product Teams', 'دورة تطوير المنتجات الرقمية', 'من البحث والتصميم إلى الاختبار والإطلاق.', 'وصف مرحلة اختبار ميزة جديدة.', [
        ['prototype', 'نموذج أولي', 'نسخة تجريبية سريعة لاختبار الفكرة', '🧩', 'Test clickable prototypes with five learners.', 'اختبر النماذج الأولية مع خمسة متعلمين.'],
        ['iterate', 'يحسّن بالتكرار', 'تعديل متواصل بناءً على نتائج الاختبار', '🔄', 'Product teams iterate every two weeks.', 'تكرر فرق المنتج التحسين كل أسبوعين.'],
        ['deploy', 'ينشر التحديث', 'إطلاق النسخة المختبرة للمستخدمين فعلياً', '🚀', 'Deploy updates only after regression checks.', 'انشر التحديثات فقط بعد فحوصات الاختبار.'],
        ['scalable', 'قابل للتوسع', 'يتحمل نمو المستخدمين والمحتوى بسلاسة', '📈', 'Build scalable architecture for six hundred lessons.', 'ابنِ معمارية قابلة للتوسع لستمائة درس.'],
      ]],
      ['Cloud Architecture & Reliability', 'موثوقية الأنظمة السحابية', 'ضمان عمل المنصات دون توقف وبزمن استجابة سريع.', 'مناقشة النسخ الاحتياطي وتوزيع الأحمال.', [
        ['latency', 'زمن الاستجابة', 'المدة بين الطلب ووصول النتيجة', '⚡', 'Caching lowers page latency dramatically.', 'التخزين المؤقت يخفض زمن الاستجابة بشدة.'],
        ['redundancy', 'نسخ احتياطي متكرر', 'وجود بديل فوري عند تعطل خادم', '🛡️', 'Cloud redundancy keeps classrooms online.', 'النسخ السحابي يبقي الفصول متصلة.'],
        ['outage', 'انقطاع الخدمة', 'توقف مؤقت غير مخطط له في النظام', '⚠️', 'Monitoring detects partial outages early.', 'المراقبة ترصد الانقطاعات الجزئية مبكراً.'],
        ['resilient', 'صامد أمام الأعطال', 'يتعافى النظام سريعاً دون فقدان بيانات', '💪', 'Design resilient offline-first storage.', 'صمم تخزيناً صامداً يعمل محلياً أولاً.'],
      ]],
      ['Ethical Tech Design', 'تصميم التقنية الأخلاقية', 'تجنب الإدمان الرقمي والتصاميم الخادعة.', 'نقد واجهة تطبيق بأسلوب مهني.', [
        ['ethical', 'أخلاقي', 'يلتزم بمصلحة الإنسان والشفافية', '🧭', 'Ethical design respects user attention.', 'التصميم الأخلاقي يحترم انتباه المستخدم.'],
        ['transparent', 'شفاف وواضح', 'يشرح الشروط والأسعار دون إخفاء', '🔍', 'Keep subscription terms fully transparent.', 'اجعل شروط الاشتراك شفافة تماماً.'],
        ['distracting', 'مشتت ومزعج', 'يقطع التركيز بإشعارات لا لزوم لها', '🔕', 'Remove distracting popups from study screens.', 'أزل النوافذ المشتتة من شاشات الدراسة.'],
        ['intentional', 'مدروس ومقصود', 'كل زر في الواجهة له هدف واضح', '🎯', 'Intentional pacing prevents learner fatigue.', 'الوتيرة المدروسة تمنع إرهاق المتعلم.'],
      ]],
      ['Digital Divide & Accessibility', 'إتاحة التقنية لذوي الاحتياجات والجميع', 'التباين اللوني، قارئات الشاشة، ودعم لوحة المفاتيح.', 'تقييم سهولة استخدام موقع تعليمي.', [
        ['inclusive', 'شامل للجميع', 'مصمم ليناسب قدرات كل المستخدمين', '♿', 'Inclusive apps support screen readers smoothly.', 'التطبيقات الشاملة تدعم قارئات الشاشة بسلاسة.'],
        ['caption', 'ترجمة نصية مرئية', 'نص مكتوب يرافق الصوت والفيديو', '💬', 'Add clear bilingual captions to clips.', 'أضف ترجمات ثنائية اللغة للمقاطع.'],
        ['contrast', 'تباين لوني مريح', 'وضوح النص فوق الخلفية للقراءة', '🌗', 'High text contrast eases night study.', 'التباين العالي يريح الدراسة الليلية.'],
        ['barrier', 'عائق تقني', 'مشكلة تمنع فئة من الاستفادة', '🚧', 'Offline packs remove bandwidth barriers.', 'الحزم غير المتصلة تزيل عوائق الشبكة.'],
      ]],
      ['Remote Collaboration Cultures', 'ثقافة العمل الموزع عبر المناطق الزمنية', 'التوثيق المكتوب بدلاً من كثرة الاجتماعات.', 'إدارة تواصل غير متزامن بكفاءة.', [
        ['asynchronous', 'غير متزامن', 'تواصل لا يتطلب وجود الجميع في نفس اللحظة', '🕒', 'Written docs enable asynchronous teamwork.', 'الوثائق المكتوبة تتيح عملاً غير متزامن.'],
        ['documentation', 'توثيق مكتوب', 'سجل منظم للقرارات والخطوات', '📚', 'Clear documentation helps new hires faster.', 'التوثيق الواضح يسرّع اندماج الجدد.'],
        ['timezone', 'منطقة زمنية', 'توقيت جغرافي يختلف من بلد لآخر', '🌍', 'Rotate meeting times across timezones.', 'دوّر أوقات الاجتماعات عبر المناطق الزمنية.'],
        ['clarity', 'وضوح المراسلة', 'كتابة رسائل مكتملة تقلل الأسئلة المكررة', '✉️', 'Frontload deadlines for maximum clarity.', 'قدّم المواعيد النهائية لأقصى وضوح.'],
      ]],
      ['Misinformation & Verification Tech', 'أدوات التحقق ومكافحة التضليل', 'التحقق العكسي من الصور وفحص المصادر الأصلية.', 'تطوير مهارات القراءة النقدية للأخبار.', [
        ['fabricate', 'يفبرك / يختلق', 'صناعة خبر أو صورة مزيفة عمداً', '⚠️', 'Bad actors fabricate urgent headlines.', 'يختلق المضللون عناوين عاجلة.'],
        ['authentic', 'أصلي موثق', 'حقيقي لم يتعرض للتلاعب', '✅', 'Trace photos back to authentic origins.', 'تتبع الصور إلى مصادرها الأصلية.'],
        ['debunk', 'يدحض الشائعة', 'كشف زيف معلومة بأدلة دامغة', '🔍', 'Fact-checkers quickly debunk false clips.', 'يفند المدققون المقاطع المزيفة سريعاً.'],
        ['skeptical', 'ناقد ومتثبت', 'لا يصدق الأخبار المثيرة قبل التحقق', '🤔', 'Stay politely skeptical of viral claims.', 'ابقَ ناقداً تجاه الادعاءات المنتشرة.'],
      ]],
      ['Future of Skills & Lifelong Learning', 'مستقبل المهارات والتعلم مدى الحياة', 'الجمع بين الإتقان البشري والأدوات الحديثة.', 'تخطيط مسار تطوير مهني سنوي.', [
        ['upskill', 'يطوّر مهاراته', 'تعلم قدرات جديدة تواكب السوق', '📈', 'Professionals upskill every couple of years.', 'يطوّر المحترفون مهاراتهم كل عامين.'],
        ['versatile', 'متعدد المهارات', 'قادر على التكيف مع أدوار متنوعة', '🛠️', 'Bilingual writers remain highly versatile.', 'الكُتاب ثنائيو اللغة يظلون متعددي المهارات.'],
        ['curiosity', 'فضول معرفي', 'شغف مستمر بالاستكشاف والسؤال', '✨', 'Curiosity sustains long-term adaptability.', 'الفضول يديم القدرة على التكيف.'],
        ['irreplaceable', 'لا يُستغنى عنه', 'قيمة إنسانية فريدة كالتعاطف والحكم الأخلاقي', '💛', 'Human empathy remains irreplaceable.', 'التعاطف البشري يظل لا غنى عنه.'],
      ]],
      ['Open Source & Knowledge Sharing', 'المصادر المفتوحة ومشاركة المعرفة', 'بناء مجتمعات تعليمية وأدوات متاحة للجميع.', 'توثيق مساهمة بسيطة في مشروع مفتوح.', [
        ['contribute', 'يساهم', 'تقديم تحسين أو ترجمة لمشروع جماعي', '🤝', 'Translators contribute lessons to open libraries.', 'يساهم المترجمون بدروس للمكتبات المفتوحة.'],
        ['transparent', 'مكشوف المنهجية', 'يمكن مراجعته والتحقق من أمانه علناً', '📖', 'Open curricula stay transparent and fair.', 'تبقى المناهج المفتوحة شفافة وعادلة.'],
        ['maintain', 'يصون ويحدّث', 'متابعة إصلاح الأخطاء وتطوير المشروع', '🔧', 'Active volunteers maintain shared tools.', 'يحافظ المتطوعون النشطون على الأدوات المشتركة.'],
        ['community', 'مجتمع تعاوني', 'مجموعة تتشارك الهدف وتتبادل الخبرة', '🌍', 'Healthy communities welcome patient newcomers.', 'المجتمعات الصحية ترحب بالجدد بصبر.'],
      ]],
    ],
  },
  {
    prefix: 'b2-economy',
    unitGroupAr: 'الاقتصاد العالمي وريادة الأعمال',
    emoji: '📈',
    items: [
      ['Supply, Demand & Inflation', 'العرض والطلب والتضخم الاقتصادي', 'فهم سبب تغير الأسعار وقوة الشراء.', 'تلخيص خبر اقتصادي بلغة واضحة.', [
        ['inflation', 'تضخم مالي', 'ارتفاع عام ومستمر في مستوى الأسعار', '💸', 'High inflation reduces household purchasing power.', 'التضخم المرتفع يقلل القدرة الشرائية للأسرة.'],
        ['demand', 'الطلب في السوق', 'رغبة المستهلكين وقدرتهم على الشراء', '📊', 'Seasonal demand pushes travel fares up.', 'الطلب الموسمي يرفع أسعار السفر.'],
        ['supply', 'العرض / التوريد', 'الكمية المتاحة من السلع والخدمات', '🚚', 'Smooth supply chains stabilize grocery prices.', 'سلاسل الإمداد السلسة تستقر معها الأسعار.'],
        ['stabilize', 'يستقر', 'توقف التقلب الحاد وعودة التوازن', '⚖️', 'Lower energy costs help prices stabilize.', 'انخفاض تكاليف الطاقة يساعد على استقرار الأسعار.'],
      ]],
      ['Global Supply Chains', 'سلاسل الإمداد والتجارة الدولية', 'رحلة المنتج من المصنع والميناء إلى المستهلك.', 'تحليل سبب تأخر شحنة عالمية.', [
        ['logistics', 'الخدمات اللوجستية', 'تخطيط نقل وتخزين البضائع بكفاءة', '🚢', 'Port delays complicate global logistics.', 'تأخيرات الموانئ تعقد اللوجستيات العالمية.'],
        ['inventory', 'المخزون السلعي', 'البضائع الجاهزة المخزنة للبيع', '📦', 'Retailers balance inventory before holidays.', 'يوازن التجار المخزون قبل العطلات.'],
        ['import', 'يستورد', 'شراء سلع منتجة في بلد آخر', '🌍', 'Countries import specialized medical sensors.', 'تستورد الدول مستشعرات طبية متخصصة.'],
        ['export', 'يصدّر', 'بيع منتجات محلية إلى أسواق خارجية', '🛫', 'Local growers export premium dates worldwide.', 'يصدّر المزارعون المحليون التمور الفاخرة عالمياً.'],
      ]],
      ['Evaluating Business Models', 'نماذج الأعمال وتحقيق الاستدامة', 'الفرق بين الإيرادات والربح وتكلفة الاستحواذ.', 'شرح نموذج عمل منصة تعليمية.', [
        ['revenue', 'إيرادات إجمالية', 'مجموع المال الداخل قبل خصم التكاليف', '💵', 'Annual revenue grew steadily this quarter.', 'نمت الإيرادات السنوية بثبات هذا الربع.'],
        ['margin', 'هامش الربح', 'النسبة المتبقية من الدخل بعد التكاليف', '📊', 'Healthy margins fund future improvements.', 'هوامش الربح الصحية تموّل التطويرات.'],
        ['retain', 'يحتفظ بالعملاء', 'إقناع المستخدم بالبقاء والاستمرار', '🤝', 'Great onboarding helps apps retain learners.', 'البداية الرائعة تساعد التطبيق على إبقاء المتعلمين.'],
        ['sustainable', 'مستدام مالياً', 'يغطي نفقاته وينمو دون خسائر مستمرة', '🌱', 'Seek sustainable growth over noisy hype.', 'اسعَ لنمو مستدام بعيداً عن الضجيج.'],
      ]],
      ['Investing & Compounding Literacy', 'مبادئ الاستثمار والتخطيط طويل المدى', 'الفرق بين الادخار والتنويع وتقليل المخاطر.', 'فهم أهمية الأفق الزمني للاستثمار.', [
        ['diversify', 'ينوّع المحفظة', 'توزيع الاستثمارات لتقليل خطر واحد', '🥧', 'Diversify assets rather than betting everything.', 'نوّع الأصول بدلاً من المخاطرة بكل شيء.'],
        ['compound', 'ينمو تراكمياً', 'تراكم العوائد مع الزمن ككرة الثلج', '📈', 'Small consistent skills compound over years.', 'المهارات الصغيرة المنتظمة تتراكم عبر السنوات.'],
        ['volatility', 'تذبذب الأسعار', 'صعود وهبوط سريع في قيمة السوق', '📉', 'Long horizons absorb short market volatility.', 'الآفاق الطويلة تمتص تذبذبات السوق القصيرة.'],
        ['horizon', 'الأفق الزمني', 'المدة المخططة للاحتفاظ بالاستثمار', '⏳', 'Define your financial horizon first.', 'حدد أفقك الزمني المالي أولاً.'],
      ]],
      ['Consumer Psychology & Pricing', 'علم نفس المستهلك وسياسات التسعير', 'لماذا تؤثر الخصومات والندرة في قرارات الشراء.', 'اتخاذ قرارات مالية واعية بعيداً عن التسرع.', [
        ['scarcity', 'الندرة', 'انخفاض المتاح مما يزيد الاستعجال', '⏳', 'Timers often signal artificial scarcity.', 'المؤقتات تشير غالباً لندرة مصطنعة.'],
        ['impulse', 'اندفاع لحظي', 'شراء عاطفي غير مخطط له مسبقاً', '🛒', 'Wait twenty-four hours before impulse purchases.', 'انتظر ٢٤ ساعة قبل المشتريات الاندفاعية.'],
        ['perceived', 'القيمة المُدرَكة', 'تقدير المشتري لقيمة المنتج في ذهنه', '💎', 'Clean packaging raises perceived quality.', 'التغليف الأنيق يرفع الجودة المدركة.'],
        ['budget', 'ميزانية منضبطة', 'خطة مسبقة توزع الدخل بحكمة', '📋', 'Stick to your monthly learning budget.', 'التزم بميزانيتك الشهرية للتعلم.'],
      ]],
      ['Green Economy & Circular Design', 'الاقتصاد الدائري والاستدامة الصناعية', 'تصميم منتجات قابلة للإصلاح وإعادة التصنيع.', 'مقارنة الاقتصاد الخطي بالدائري.', [
        ['circular', 'اقتصاد دائري', 'نظام يعيد استخدام المواد بدل رميها', '♻️', 'Circular factories repair worn components.', 'المصانع الدائرية تصلح المكونات المستهلكة.'],
        ['durability', 'المتانة وطول العمر', 'جودة تجعل الجهاز يعمل لسنوات طويلة', '🛡️', 'Buyers now reward modular durability.', 'يكافئ المشترون الآن المتانة القابلة للإصلاح.'],
        ['subsidize', 'يدعم مالياً', 'دعم حكومي لتخفيض تكلفة بدائل نظيفة', '🏛️', 'Cities subsidize electric transit buses.', 'تدعم المدن حافلات النقل الكهربائية.'],
        ['incentive', 'حافز تشجيعي', 'مكافأة مالية تدفع نحو سلوك إيجابي', '🌟', 'Tax incentives speed solar adoption.', 'الحوافز الضريبية تسرّع تبني الطاقة الشمسية.'],
      ]],
      ['Workplace Productivity & Metrics', 'مؤشرات الأداء وقياس الإنجاز', 'التمييز بين النشاط الشكلي والقيمة الحقيقية.', 'تحديد مؤشر نجاح منطقي لفريقك.', [
        ['benchmark', 'معيار مرجعي', 'نقطة قياس لمقارنة الأداء الفعلي', '📏', 'Compare quarterly retention against benchmarks.', 'قارن الاحتفاظ الفصلي بالمعايير المرجعية.'],
        ['bottleneck', 'عنق الزجاجة / معوّق', 'مرحلة تبطئ تدفق العمل بأكمله', '🍾', 'Fix approval bottlenecks to ship faster.', 'أصلح معوقات الموافقة للإنجاز أسرع.'],
        ['efficiency', 'الكفاءة التشغيلية', 'تحقيق أعلى جودة بأقل هدر للوقت', '⚡', 'Track efficiency without exhausting staff.', 'راقب الكفاءة دون إرهاق الفريق.'],
        ['milestone', 'إنجاز مرحلي', 'هدف واضح يؤكد سير المشروع بنجاح', '🚩', 'Celebrate shipping six hundred lessons.', 'احتفل بإطلاق ستمائة درس.'],
      ]],
      ['Cross-Border Teams & Culture', 'إدارة الفرق الدولية متعددة الثقافات', 'فهم أساليب التحية والاجتماعات حول العالم.', 'التعاون باحترام مع شركاء من دول مختلفة.', [
        ['etiquette', 'آداب التعامل المهني', 'أعراف متفق عليها تمنع سوء الفهم', '🤝', 'Learn business etiquette before traveling.', 'تعلّم آداب العمل قبل السفر.'],
        ['punctuality', 'دقة المواعيد', 'الالتزام الصارم بوقت البدء', '⏰', 'Punctuality signals respect across cultures.', 'دقة المواعيد تعكس الاحترام بين الثقافات.'],
        ['inclusive', 'مراعٍ للتنوع', 'يرحب باختلاف اللغات والعادات', '🌍', 'Inclusive teams avoid localized slang.', 'الفرق المراعية تتجنب العامية المحلية.'],
        ['negotiator', 'مفاوض ماهر', 'يدير الاتفاق بمرونة وفهم ثقافي', '💼', 'Skilled negotiators listen twice as long.', 'المفاوض الماهر يستمع ضعف ما يتكلم.'],
      ]],
      ['Risk Management & Crisis Plans', 'إدارة الأزمات وخطط الطوارئ', 'التحرك السريع والشفاف لحماية السمعة والسلامة.', 'صياغة بيان طوارئ واضح ومطمئن.', [
        ['contingency', 'خطة طوارئ بديلة', 'إجراء جاهز مسبقاً إذا فشل المسار الأساسي', '🛡️', 'Draft a contingency plan before events.', 'ضع خطة بديلة قبل الفعاليات.'],
        ['disruption', 'تعطل مفاجئ', 'توقف مؤقت في العمل أو الإمداد', '⚠️', 'Storms caused minor airport disruptions.', 'تسببت العواصف في تعطلات طفيفة بالمطارات.'],
        ['reassure', 'يطمئن', 'تهدئة القلق بمعلومات صادقة وخطوات عملية', '💛', 'Reassure clients with honest timelines.', 'طمئن العملاء بجداول زمنية صادقة.'],
        ['audit', 'مراجعة وتدقيق', 'فحص دوري لاكتشاف الثغرات مبكراً', '🔎', 'Quarterly audits keep records clean.', 'المراجعات الفصلية تحفظ سلامة السجلات.'],
      ]],
      ['Social Entrepreneurship', 'ريادة الأعمال الاجتماعية', 'مشاريع تحل مشكلات التعليم والصحة بأسلوب مستدام.', 'تقديم فكرة مشروع ذي أثر اجتماعي.', [
        ['impact', 'أثر اجتماعي ملموس', 'تحسن حقيقي في حياة المستفيدين', '🌱', 'Measure social impact alongside income.', 'قس الأثر الاجتماعي إلى جانب الدخل.'],
        ['mission', 'رسالة المشروع', 'السبب الأسمى الذي أُسست المبادرة لأجله', '🧭', 'Keep the educational mission central.', 'أبقِ الرسالة التعليمية في المركز.'],
        ['accessible', 'ميسّر التكلفة والوصول', 'متاح لفئات واسعة دون عوائق مالية', '🔓', 'Keep core lessons accessible globally.', 'أبقِ الدروس الأساسية متاحة للجميع.'],
        ['empowerment', 'التمكين المعرفي', 'منح المتعلمين أدوات الاعتماد على النفس', '🎓', 'Language opens doors to empowerment.', 'اللغة تفتح أبواب التمكين.'],
      ]],
    ],
  },
  {
    prefix: 'b2-policy',
    unitGroupAr: 'البيئة والسياسات الحضرية',
    emoji: '🏙️',
    items: [
      ['Smart Cities & Urban Density', 'المدن الذكية والكثافة الحضرية', 'موازنة السكن والمواصلات والمساحات الخضراء.', 'مناقشة تطوير الأحياء السكنية.', [
        ['infrastructure', 'البنية التحتية', 'الشبكات الأساسية من طرق وكهرباء ومياه', '🏗️', 'Modern cities need resilient infrastructure.', 'تحتاج المدن الحديثة لبنية تحتية صامدة.'],
        ['density', 'كثافة سكانية', 'عدد السكان قياساً بمساحة الحي', '🏙️', 'Thoughtful density supports local shops.', 'الكثافة المدروسة تدعم المتاجر المحلية.'],
        ['transit', 'نقل جماعي', 'مترو وحافلات تخفف الاعتماد على السيارات', '🚇', 'Fast transit links suburbs to downtown.', 'يربط النقل السريع الضواحي بالمركز.'],
        ['livable', 'صالح لعيش مريح', 'بيئة صحية وآمنة للسكان', '🌳', 'Trees make dense districts more livable.', 'الأشجار تجعل الأحياء المزدحمة أريح للعيش.'],
      ]],
      ['Climate Adaptation Strategies', 'التكيف المناخي وحماية المدن', 'تبريد الشوارع وإدارة مياه الأمطار.', 'طرح حلول عملية لموجات الحر.', [
        ['adaptation', 'تكيّف مناعي/مناخي', 'تعديل التصميم لمواجهة تغير الطقس', '🌡️', 'Urban adaptation lowers heat risks.', 'التكيف الحضري يخفض مخاطر الحرارة.'],
        ['drainage', 'تصريف الأمطار', 'شبكات تمنع تجمع السيول في الشوارع', '🌧️', 'Upgrade street drainage before winter.', 'حدّث مصارف الشوارع قبل الشتاء.'],
        ['reflect', 'يعكس الحرارة', 'أسطح فاتحة تقلل امتصاص أشعة الشمس', '☀️', 'Light roofs reflect intense summer heat.', 'الأسطح الفاتحة تعكس حرارة الصيف.'],
        ['resilience', 'صمود بيئي', 'قدرة المدينة على تجاوز الطوارئ المناخية', '🛡️', 'Coastal barriers build climate resilience.', 'الحواجز الساحلية تبني صموداً مناخياً.'],
      ]],
      ['Biodiversity & Urban Parks', 'التنوع الحيوي والحدائق الحضرية', 'ممرات خضراء تحمي الطيور والنحل داخل المدينة.', 'أهمية الحدائق للأحياء المكتظة.', [
        ['biodiversity', 'تنوع حيوي', 'تعدد النباتات والحشرات والطيور في بيئة ما', '🦋', 'Native plants enrich city biodiversity.', 'النباتات المحلية تثري التنوع الحيوي للمدينة.'],
        ['corridor', 'ممر بيئي أخضر', 'شريط مشجر يربط الحدائق ببعضها', '🌿', 'Green corridors guide migrating birds safely.', 'الممرات الخضراء توجه الطيور المهاجرة بأمان.'],
        ['pollinator', 'مُلقِّح طبيعي', 'نحل وفراشات تساعد النباتات على الإثمار', '🐝', 'Wildflowers protect essential pollinators.', 'الأزهار البرية تحمي الملقحات الأساسية.'],
        ['sanctuary', 'ملاذ هادئ', 'مكان آمن يبتعد عن الضوضاء والتلوث', '🕊️', 'Quiet parks offer a daily sanctuary.', 'الحدائق الهادئة توفر ملاذاً يومياً.'],
      ]],
      ['Sustainable Agriculture & Food Security', 'الزراعة المستدامة والأمن الغذائي', 'الزراعة المائية وتقليل هدر المحاصيل.', 'مناقشة طرق توفير غذاء صحي للمستقبل.', [
        ['irrigation', 'ري زراعي', 'تزويد المحاصيل بالماء بتقنيات موفرة', '💧', 'Drip irrigation saves half the water.', 'الري بالتنقيط يوفر نصف المياه.'],
        ['yield', 'إنتاجية المحصول', 'الكمية المنتجة مقارنة بالمساحة المزروعة', '🌾', 'Healthy soil raises crop yield naturally.', 'التربة الصحية ترفع إنتاجية المحصول طبيعياً.'],
        ['vertical', 'زراعة عمودية', 'زراعة خضروات في طبقات داخل المباني', '🌱', 'Vertical farms grow greens near buyers.', 'المزارع العمودية تنتج الخضار قرب المشترين.'],
        ['spoilage', 'تلف الغذاء', 'فساد المحاصيل قبل وصولها للمستهلك', '📦', 'Cold storage cuts harvest spoilage.', 'التبريد يقلل تلف المحاصيل.'],
      ]],
      ['Clean Oceans & Marine Conservation', 'حماية البحار والمحيطات', 'تقليل البلاستيك وحماية الشعاب المرجانية.', 'دور السواحل النظيفة في الاقتصاد والبيئة.', [
        ['marine', 'بحري', 'مرتبط بالبحر وكائناته الحية', '🐠', 'Protect marine ecosystems from plastic.', 'احمِ النظم البحرية من البلاستيك.'],
        ['coral', 'شعاب مرجانية', 'بيئات بحرية غنية بالأسماك والألوان', '🪸', 'Warming oceans stress fragile coral reefs.', 'احترار المحيطات يرهق الشعاب المرجانية.'],
        ['microplastic', 'بلاستيك دقيق', 'جزيئات بلاستيكية صغيرة تضر الأسماك', '⚠️', 'Filters help trap tiny microplastics.', 'تساعد المرشحات في احتجاز البلاستيك الدقيق.'],
        ['coastal', 'ساحلي', 'يقع على امتداد شاطئ البحر', '🏖️', 'Coastal towns rely on healthy seas.', 'تعتمد المدن الساحلية على بحار صحية.'],
      ]],
      ['Public Libraries & Cultural Spaces', 'المكتبات العامة والمساحات الثقافية', 'دور المكتبات الحديثة كمراكز تعلم وعمل مشترك.', 'تشجيع استثمار البلديات في الثقافة.', [
        ['archive', 'أرشيف تاريخي', 'حفظ الوثائق والصحف والصور القديمة', '🗄️', 'Explore digital maps inside the archive.', 'استكشف الخرائط الرقمية داخل الأرشيف.'],
        ['civic', 'مدني ومجتمعي', 'يخدم الصالح العام لأهالي المدينة', '🏛️', 'Libraries remain vital civic anchors.', 'تبقى المكتبات ركائز مدنية حيوية.'],
        ['resource', 'مورد معرفي', 'أداة أو مرجع مجاني للبحث والتعلم', '📚', 'Audio booths expand library resources.', 'مقصورات الصوت توسع موارد المكتبة.'],
        ['gather', 'يجتمع ويتعاون', 'التقاء الناس للقراءة والنقاش الهادئ', '👥', 'Students gather in sunlit reading rooms.', 'يجتمع الطلاب في قاعات القراءة المشمسة.'],
      ]],
      ['Housing Affordability & Zoning', 'السكن الميسّر والتخطيط العمراني', 'توفير مساكن قريبة من المدارس ومقار العمل.', 'فهم تحديات السكن في المدن الكبرى.', [
        ['affordable', 'ميسّر التكلفة', 'بسعر يناسب دخل الأسر المتوسطة', '🏠', 'Cities need more affordable apartments.', 'تحتاج المدن لمزيد من الشقق الميسّرة.'],
        ['commute', 'مشوار العمل', 'الوقت المستغرق للوصول للعمل يومياً', '🚆', 'Mixed neighborhoods shorten long commutes.', 'الأحياء المختلطة تقصّر مشوار العمل.'],
        ['zoning', 'تنظيم عمراني', 'قواعد تحدد استخدام الأرض سكني أو تجاري', '🗺️', 'Smart zoning places clinics near homes.', 'التنظيم الذكي يضع العيادات قرب البيوت.'],
        ['revitalize', 'يجدد الحي', 'إعادة الحيوية لأحياء قديمة دون إقصاء', '✨', 'Parks revitalize older city blocks.', 'الحدائق تجدد الأحياء القديمة.'],
      ]],
      ['Energy Storage & Smart Grids', 'تخزين الطاقة والشبكات الذكية', 'بطاريات الشبكة وإدارة الذروة الكهربائية.', 'شرح دور الشبكات الذكية للمواطن.', [
        ['grid', 'شبكة الكهرباء', 'نظام توزيع الطاقة عبر المدن', '⚡', 'Smart grids balance peak electricity loads.', 'توازن الشبكات الذكية أحمال الذروة.'],
        ['storage', 'تخزين الطاقة', 'حفظ الكهرباء الشمسية للاستخدام الليلي', '🔋', 'Battery storage powers homes after sunset.', 'تخزين البطاريات يشغل البيوت بعد الغروب.'],
        ['outage', 'انقطاع التيار', 'توقف الكهرباء نتيجة خلل أو حمل زائد', '🔌', 'Local microgrids prevent wide outages.', 'الشبكات المصغرة تمنع الانقطاع الواسع.'],
        ['surge', 'ارتفاع الذروة', 'زيادة مفاجئة في الاستهلاك والطلب', '📈', 'Off-peak charging avoids evening surges.', 'الشحن خارج الذروة يتجنب ضغط المساء.'],
      ]],
      ['Disaster Preparedness & Warning Systems', 'الاستعداد للكوارث والإنذار المبكر', 'أنظمة التنبيه وملاجئ السلامة وتدريب المتطوعين.', 'أهمية الإجراءات الوقائية قبل الطوارئ.', [
        ['evacuate', 'يُخلي المكان', 'مغادرة منطقة الخطر بأمان منظم', '🚨', 'Follow routes to evacuate safely.', 'اتبع المسارات للإخلاء بأمان.'],
        ['shelter', 'مأوى آمن', 'مكان محصن يحتمي فيه السكان مؤقتاً', '🏠', 'Schools often serve as emergency shelters.', 'تُستخدم المدارس غالباً كمآوٍ للطوارئ.'],
        ['alert', 'إنذار مبكر', 'رسالة سريعة تحذر قبل وصول الخطر', '📱', 'Phone alerts save precious response minutes.', 'تنبيهات الهاتف تنقذ دقائق ثمينة.'],
        ['coordinate', 'ينسّق الإغاثة', 'تنظيم فرق الإنقاذ والإسعاف معاً', '🤝', 'Volunteers coordinate relief supplies swiftly.', 'ينسق المتطوعون إمدادات الإغاثة بسرعة.'],
      ]],
      ['Global Cooperation & Treaties', 'التعاون الدولي والاتفاقيات البيئية', 'توحيد الجهود لحماية الأنهار والمناخ والمحيطات.', 'مناقشة دور المعاهدات في حفظ الموارد.', [
        ['treaty', 'معاهدة دولية', 'اتفاق رسمي مُلزم بين عدة دول', '📜', 'Nations signed a clean river treaty.', 'وقّعت الدول معاهدة حماية الأنهار.'],
        ['pledge', 'تعهّد علني', 'التزام رسمي بتحقيق هدف محدد', '🤝', 'Cities pledged deeper emissions cuts.', 'تعهدت المدن بخفض أكبر للانبعاثات.'],
        ['monitor', 'يراقب الالتزام', 'متابعة التقدم عبر قياسات مستقلة', '📊', 'Satellites monitor forest recovery monthly.', 'تراقب الأقمار الصناعية تعافي الغابات شهرياً.'],
        ['collective', 'جهد جماعي', 'عمل مشترك يتجاوز حدود فرد أو دولة', '🌍', 'Global challenges demand collective wisdom.', 'التحديات العالمية تتطلب حكمة جماعية.'],
      ]],
    ],
  },
];

export const B2_PART1_SPECS: CompactLessonSpec[] = B2_PART1_GROUPS.flatMap((grp, grpIdx) =>
  grp.items.map((item, idx) => ({
    id: grpIdx === 0 && idx === 0 ? 'mindset' : `${grp.prefix}-${String(idx + 1).padStart(2, '0')}`,
    title: item[0],
    titleAr: item[1],
    descriptionAr: item[2],
    objectiveAr: item[3],
    unitGroupAr: grp.unitGroupAr,
    emoji: grp.emoji,
    words: item[4],
  })),
);

export const B2_TOPICS_PART1 = hydrateLevelLessons('B2', B2_PART1_SPECS);
