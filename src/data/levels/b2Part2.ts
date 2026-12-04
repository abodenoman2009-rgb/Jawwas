import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const B2_PART2_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'b2-gram',
    unitGroupAr: 'الدقة النحوية والتعبير B2',
    emoji: '📐',
    items: [
      ['Mixed Conditionals in Reflection', 'الجمل الشرطية المركبة والتأمل', 'ربط قرار ماضٍ بأثره المستمر في الحاضر.', 'التعبير عن الندم أو التقدير بـ If + had, would now.', [
        ['outcome', 'نتيجة راهنة', 'أثر ما زال ملموساً حتى اللحظة', '🔍', 'If we had left earlier, we would be home now.', 'لو غادرنا أبكر، لكنا في البيت الآن.'],
        ['regret', 'يندم / يتأسف', 'شعور تجاه فرصة لم تُستغل سابقاً', '😔', 'I rarely regret trying hard.', 'نادراً ما أندم على المحاولة الجادة.'],
        ['alter', 'يغيّر المسار', 'تعديل مجرى الأحداث والنتائج', '🔄', 'One choice can alter entire paths.', 'اختيار واحد قد يغيّر مسارات كاملة.'],
        ['hindrance', 'عائق', 'عقبة أبطأت التقدم سابقاً', '🚧', 'Fear proved a bigger hindrance than cost.', 'ثبت أن الخوف عائق أكبر من التكلفة.'],
      ]],
      ['Inversion for Dramatic Emphasis', 'تقديم الفعل للتوكيد الأسلوبي', 'استخدام Never have I وNot only did في الكتابة الرفيعة.', 'تأكيد فكرة مهمة بأسلوب بليغ.', [
        ['seldom', 'نادراً جداً', 'ظرف نفي جزئي يتصدر الجملة للتأكيد', '✨', 'Seldom have learners progressed so steadily.', 'نادراً ما تقدم المتعلمون بهذا الثبات.'],
        ['noteworthy', 'جدير بالملاحظة', 'مهم يستحق لفت الانتباه', '📌', 'Not only is it fast, it is noteworthy.', 'ليس سريعاً فحسب، بل جدير بالملاحظة.'],
        ['underline', 'يؤكد / يبرز', 'تسليط الضوء على أهمية الفكرة', '🖍️', 'Such examples underline our main point.', 'تؤكد هذه الأمثلة نقطتنا الرئيسية.'],
        ['rarely', 'قلّما', 'يحدث في حالات استثنائية فقط', '📉', 'Rarely did two studies align closely.', 'قلّما تطابقت دراستان بهذا الشكل.'],
      ]],
      ['Participle Clauses & Concision', 'الجمل الوصفية المختصرة', 'دمج جملتين باستخدام اسم الفاعل أو المفعول.', 'اختصار جمل التقارير بأناقة لغوية.', [
        ['streamline', 'يختصر ويسهّل', 'إزالة الحشو وتبسيط التركيب', '✂️', 'Written clearly, emails get faster replies.', 'عندما تُكتب الرسائل بوضوح تنال رداً أسرع.'],
        ['having', 'بعد إتمام', 'ربط حدث منتهٍ بحدث تالٍ في جملة واحدة', '🔗', 'Having reviewed notes, she felt ready.', 'بعد مراجعة الملاحظات، شعرت بالجاهزية.'],
        ['precede', 'يسبق', 'يأتي قبل الحدث التالي زمنياً', '⏮️', 'Careful research should precede decisions.', 'ينبغي أن يسبق البحث الدقيق القرارات.'],
        ['derive', 'يستمد / يشتق', 'استخلاص فائدة أو معنى من مصدر', '📖', 'Meaning is often derived from context.', 'يُستمد المعنى غالباً من السياق.'],
      ]],
      ['Subtle Hedging & Probability', 'التعبير الدقيق عن الاحتمال والاحتراز', 'تجنب الجزم المطلق بـ tends to وappears likely.', 'صياغة تقارير علمية متزنة.', [
        ['plausible', 'معقول / وجيه', 'يبدو مقنعاً وقابلاً للتصديق', '🤔', 'That explanation sounds entirely plausible.', 'يبدو ذلك التفسير معقولاً تماماً.'],
        ['tendency', 'ميل عام', 'اتجاه متكرر دون أن يكون قاعدة مطلقة', '📊', 'Learners show a tendency toward visuals.', 'يُظهر المتعلمون ميلاً نحو المرئيات.'],
        ['tentative', 'مبدئي غير نهائي', 'تقدير أولي قابل للتعديل لاحقاً', '📝', 'Share a tentative schedule for Friday.', 'شارك جدولاً مبدئياً ليوم الجمعة.'],
        ['moderate', 'معتدل / متحفظ', 'متزن دون مبالغة أو تهويل', '⚖️', 'Expect moderate gains in week one.', 'توقع مكاسب معتدلة في الأسبوع الأول.'],
      ]],
      ['Cleft Sentences for Precision', 'الجمل المشتقة للتركيز على المعلومة', 'استخدام It is ... that وWhat matters most is.', 'تحديد الفاعل أو السبب بدقة تامة.', [
        ['pinpoint', 'يحدد بدقة', 'الإشارة الدقيقة إلى السبب الفعلي', '🎯', 'What matters most is daily consistency.', 'ما يهم أكثر هو الاستمرارية اليومية.'],
        ['distinct', 'متميز بوضوح', 'لا يختلط بغيره من المفاهيم', '🔹', 'It was clarity that won applause.', 'الوضوح هو ما نال التصفيق.'],
        ['crucial', 'حاسم / جوهري', 'أساسي يتوقف عليه نجاح الفكرة', '🔑', 'What remains crucial is patience.', 'ما يظل حاسماً هو الصبر.'],
        ['solely', 'حصراً / فقط', 'بشكل منفرد دون عوامل أخرى', '☝️', 'Progress rarely stems solely from luck.', 'نادراً ما ينبع التقدم من الحظ وحده.'],
      ]],
      ['Advanced Phrasal Verbs at Work', 'أفعال مركبة متقدمة في العمل', 'فهم carry out وfollow up وphase out وiron out.', 'التواصل بسلاسة مع الناطقين باللغة.', [
        ['implement', 'ينفّذ / يطبّق', 'وضع الخطة موضع التنفيذ الفعلي', '⚙️', 'Teams will carry out user tests.', 'ستنفذ الفرق اختبارات المستخدمين.'],
        ['resolve', 'يسوّي تفاصيل', 'معالجة العقبات الصغيرة المتبقية', '🔧', 'Let us iron out minor schedule bugs.', 'لنحل الخلل البسيط في الجدول.'],
        ['eliminate', 'يلغي تدريجياً', 'إيقاف نظام قديم خطوة بخطوة', '📉', 'Firms plan to phase out paper slips.', 'تخطط الشركات للاستغناء عن الورق تدريجياً.'],
        ['followup', 'يتابع بعد الحدث', 'التأكد من تنفيذ الاتفاق بعد الاجتماع', '📩', 'Send a polite followup email tomorrow.', 'أرسل رسالة متابعة لطيفة غداً.'],
      ]],
      ['Nuanced Collocations & Verbs', 'المتلازمات اللفظية الدقيقة B2', 'اختيار الفعل الطبيعي مع الاسم مثل pose a question وreach consensus.', 'الارتقاء بالكتابة فوق الترجمة الحرفية.', [
        ['collocation', 'تلازم لفظي', 'كلمتان تعتاد اللغة اجتماعهما معاً', '🔗', 'Natural collocations elevate your speech.', 'المتلازمات الطبيعية ترتقي بحديثك.'],
        ['allocate', 'يخصص', 'توزيع الميزانية أو الوقت بدقة', '💼', 'Allocate thirty minutes to speaking.', 'خصّص ثلاثين دقيقة للتحدث.'],
        ['undertake', 'يتولى مهمة', 'البدء بمسؤولية أو مشروع جاد', '🚀', 'Students undertake independent research.', 'يتولى الطلاب بحثاً مستقلاً.'],
        ['generate', 'يولّد / يُنتج', 'إحداث أفكار أو طاقة أو نتائج', '💡', 'Brainstorming helps generate fresh angles.', 'العصف الذهني يولّد زوايا جديدة.'],
      ]],
      ['Subjunctive & Formal Proposals', 'صيغ التوصية والاقتراح الرسمي', 'استخدام recommend that he attend وinsist that it be.', 'كتابة التوصيات الرسمية بدقة.', [
        ['mandate', 'يُلزم رسمياً', 'قرار يوجب اتباع معيار محدد', '📜', 'Rules mandate that exits stay clear.', 'تُلزم القواعد ببقاء المخارج سالكة.'],
        ['propose', 'يتقدم باقتراح', 'عرض فكرة رسمية للمناقشة والاعتماد', '💡', 'Advisors propose that tests remain brief.', 'يقترح المستشارون أن تبقى الاختبارات موجزة.'],
        ['insist', 'يصرّ على', 'التمسك بمطلب مهم بوضوح', '📌', 'Editors insist that dates be verified.', 'يصر المحررون على التحقق من التواريخ.'],
        ['essential', 'ضروري للغاية', 'شرط لا غنى عنه للنجاح', '🔑', 'It is essential that everyone attend.', 'من الضروري أن يحضر الجميع.'],
      ]],
      ['Concessive Connectors (Albeit, Despite)', 'أدوات الاستدراك والتعارض الدقيقة', 'الربط المتوازن بـ albeit وnotwithstanding وdespite the fact.', 'كتابة فقرات متوازنة تناقش طرفين.', [
        ['albeit', 'رغم كونه / وإن كان', 'أداة استدراك مختصرة تليها صفة أو ظرف', '⚖️', 'Progress feels slow, albeit steady.', 'يبدو التقدم بطيئاً وإن كان ثابتاً.'],
        ['despite', 'على الرغم من', 'حرف جر يتبعه اسم أو مصدر', '🛡️', 'We continued despite sudden rain.', 'واصلنا رغم المطر المفاجئ.'],
        ['nonetheless', 'مع ذلك كله', 'تأكيد الاستمرار رغم الصعوبة المذكورة', '➡️', 'The exam was long; nonetheless, she excelled.', 'كان الاختبار طويلاً؛ ومع ذلك تفوقت.'],
        ['paradox', 'مفارقة منطقية', 'وضع يجمع نتيجتين تبدوان متناقضتين', '🔄', 'Choice overload creates a funny paradox.', 'كثرة الخيارات تخلق مفارقة عجيبة.'],
      ]],
      ['Precision with Academic Modifiers', 'الظروف والمعدّلات الدقيقة للمعنى', 'استخدام marginally وsubstantially وvirtually بدقة.', 'وصف الرسوم البيانية والتغيرات بدقة.', [
        ['substantially', 'بشكل جوهري وكبير', 'تغير ملحوظ وذو وزن كبير', '📈', 'Comprehension rose substantially this month.', 'ارتفع الفهم بشكل جوهري هذا الشهر.'],
        ['marginally', 'بشكل طفيف جداً', 'زيادة أو نقصان محدود للغاية', '📉', 'Waiting times dropped marginally.', 'انخفضت أوقات الانتظار بشكل طفيف.'],
        ['virtually', 'تقريباً بالكامل', 'بنسبة تكاد تصل للتمام', '✅', 'Digital notes are virtually instant.', 'الملاحظات الرقمية فورية تقريباً.'],
        ['consistently', 'باستمرار وانتظام', 'بثبات متكرر في كل مرة', '🔁', 'Practice consistently for lasting recall.', 'تدرّب باستمرار لتذكر دائم.'],
      ]],
    ],
  },
  {
    prefix: 'b2-science',
    unitGroupAr: 'العلوم والطب والابتكار B2',
    emoji: '🔬',
    items: [
      ['Clinical Trials & Evidence-Based Medicine', 'التجارب السريرية والطب القائم على الدليل', 'فهم المجموعة الضابطة والدراسات المحكمة.', 'قراءة ملخص دراسة صحية بوعي.', [
        ['placebo', 'علاج وهمي ضابط', 'مادة غير فعالة تُستخدم للمقارنة في التجربة', '💊', 'Compare active medicine against a placebo.', 'قارن الدواء الفعال بمجموعة ضابطة.'],
        ['empirical', 'تجريبي ملموس', 'قائم على الملاحظة والاختبار لا الظن', '🔬', 'Trust empirical clinical results.', 'ثق بالنتائج السريرية التجريبية.'],
        ['dosage', 'الجرعة العلاجية', 'المقدار المحدد للدواء وتوقيته', '⏱️', 'Never alter prescribed dosage alone.', 'لا تغير الجرعة الموصوفة بمفردك.'],
        ['efficacy', 'فعالية العلاج', 'القدرة الحقيقية على تحقيق التحسن', '✅', 'Trials measure safety alongside efficacy.', 'تقيس التجارب السلامة إلى جانب الفعالية.'],
      ]],
      ['Neuroscience of Memory & Learning', 'علم الأعصاب والذاكرة والتكرار', 'كيف تقوّي الروابط العصبية بالاسترجاع النشط والنوم.', 'تطبيق قواعد الذاكرة في تعلم اللغات.', [
        ['retention', 'الاحتفاظ بالمعلومة', 'بقاء المفردات في الذاكرة بعد أسابيع', '🧠', 'Spaced intervals double long-term retention.', 'الفترات المتباعدة تضاعف الاحتفاظ طويل المدى.'],
        ['recall', 'استرجاع نشط', 'استدعاء الكلمة من الذاكرة دون النظر', '💡', 'Testing triggers active memory recall.', 'الاختبار يحفز الاسترجاع النشط للذاكرة.'],
        ['synapse', 'مشبك عصبي', 'نقطة تواصل بين الخلايا العصبية', '⚡', 'Practice strengthens neural synapses daily.', 'الممارسة تقوي المشابك العصبية يومياً.'],
        ['consolidate', 'يثبّت المعلومات', 'ترسيخ ما تعلّمته أثناء النوم العميق', '🌙', 'Deep sleep helps consolidate new words.', 'النوم العميق يساعد على تثبيت الكلمات الجديدة.'],
      ]],
      ['Space Exploration & Satellites', 'استكشاف الفضاء والأقمار الصناعية', 'دور الأقمار في المناخ والملاحة والاتصالات.', 'شرح فائدة أبحاث الفضاء للحياة اليومية.', [
        ['orbit', 'مدار فضائي', 'مسار دائري يدور فيه القمر الصناعي', '🛰️', 'Weather satellites remain in high orbit.', 'تبقى أقمار الطقس في مدار مرتفع.'],
        ['telemetry', 'قياس عن بُعد', 'إرسال بيانات الأجهزة من مسافات شاسعة', '📡', 'Ground stations monitor rocket telemetry.', 'تراقب المحطات الأرضية قياسات الصاروخ.'],
        ['propulsion', 'دفع صاروخي', 'تقنية تحريك المركبات في الفضاء', '🚀', 'Electric propulsion extends mission life.', 'الدفع الكهربائي يطيل عمر المهمة.'],
        ['atmosphere', 'الغلاف الجوي', 'طبقات الغاز المحيطة بالكوكب', '🌍', 'Instruments analyze upper atmosphere gases.', 'تحلل الأجهزة غازات الغلاف الجوي العلوي.'],
      ]],
      ['Genetics & Biotechnology Ethics', 'علم الجينات وأخلاقيات التقنية الحيوية', 'فهم الإمكانات العلاجية والضوابط الأخلاقية.', 'مناقشة فوائد وحدود التحرير الجيني.', [
        ['genome', 'المحتوى الجيني', 'الخريطة الوراثية الكاملة للكائن الحي', '🧬', 'Mapping the human genome transformed medicine.', 'رسم الخريطة الجينية غيّر وجه الطب.'],
        ['hereditary', 'وراثي', 'ينتقل من الآباء إلى الأبناء عبر الجينات', '👨‍👩‍👧', 'Screen early for hereditary heart risks.', 'افحص مبكراً عن المخاطر الوراثية للقلب.'],
        ['therapy', 'علاج موجه', 'خطة علاجية تستهدف السبب بدقة', '💉', 'Targeted therapy reduces side effects.', 'العلاج الموجه يقلل الآثار الجانبية.'],
        ['regulate', 'ينظّم قانونياً', 'وضع ضوابط تحمي السلامة والأخلاق', '⚖️', 'Committees strictly regulate genetic trials.', 'تنظّم اللجان التجارب الجينية بصرامة.'],
      ]],
      ['Materials Science & Clean Manufacturing', 'علم المواد والتصنيع النظيف', 'ابتكار مواد أخف وأمتن وقابلة للتحلل.', 'وصف بدائل البلاستيك الحديثة.', [
        ['biodegradable', 'قابل للتحلل الحيوي', 'يتفكك طبيعياً دون تلويث التربة', '🌱', 'Switch to biodegradable food packaging.', 'تحول إلى تغليف غذائي قابل للتحلل.'],
        ['composite', 'مادة مركبة', 'مزيج من مادتين يمنح صلابة وخفة', '🧱', 'Carbon composites lighten airplane wings.', 'المواد المركبة تخفف أجنحة الطائرات.'],
        ['thermal', 'حراري', 'متعلق بانتقال الحرارة أو عزلها', '🌡️', 'Ceramic tiles resist thermal shock.', 'البلاط الخزفي يقاوم الصدمات الحرارية.'],
        ['extract', 'يستخلص', 'استخراج المعدن أو المادة بأقل ضرر', '⛏️', 'Clean plants extract lithium cleanly.', 'تستخلص المصانع النظيفة الليثيوم بنقاء.'],
      ]],
      ['Behavioral Economics in Health', 'الاقتصاد السلوكي والعادات الصحية', 'كيف تساعد التذكيرات اللطيفة على خيارات أصح.', 'تصميم بيئة تشجع على الصحة.', [
        ['nudge', 'توجيه لطيف', 'ترتيب البيئة لجعل الخيار الأصح أسهل', '👉', 'Placing fruit at eye level nudges health.', 'وضع الفاكهة بمستوى العين يشجع الصحة.'],
        ['default', 'الخيار الافتراضي', 'الوضع المحدد مسبقاً ما لم تغيره', '⚙️', 'Smart defaults simplify clinic signups.', 'الخيارات الافتراضية الذكية تسهل التسجيل.'],
        ['friction', 'عائق إجرائي', 'صعوبة بسيطة تمنع الاستمرار في العادة', '🚧', 'Reduce login friction for daily study.', 'قلل عوائق الدخول للدراسة اليومية.'],
        ['incentivize', 'يحفّز على', 'تقديم دافع إيجابي للسلوك الصحي', '🏆', 'Parks incentivize walking after dinner.', 'الحدائق تحفز المشي بعد العشاء.'],
      ]],
      ['Public Health & Epidemiology', 'الصحة العامة ومكافحة الأوبئة', 'أهمية الوقاية والبيانات الوبائية والتوعية.', 'قراءة تقارير منظمة الصحة بفهم.', [
        ['outbreak', 'تفشي مرضي', 'ظهور سريع لحالات عدوى في منطقة', '🩺', 'Early reporting contains local outbreaks.', 'الإبلاغ المبكر يطوّق التفشي المحلي.'],
        ['immunity', 'مناعة مجتمعية', 'حماية واسعة تقلل انتشار العدوى', '🛡️', 'Vaccination campaigns strengthen immunity.', 'حملات التطعيم تقوي المناعة.'],
        ['sanitation', 'صرف صحي ونظافة', 'أنظمة مياه ونظافة تحفظ سلامة المدن', '🚰', 'Clean sanitation doubled life expectancy.', 'النظافة الصحية ضاعفت متوسط العمر.'],
        ['surveillance', 'رصد وبائي', 'متابعة المؤشرات الصحية لاكتشاف الخطر مبكراً', '📊', 'Water testing supports health surveillance.', 'فحص المياه يدعم الرصد الصحي.'],
      ]],
      ['Robotics & Precision Engineering', 'الروبوتات والهندسة الدقيقة', 'استخدام الأذرع الآلية في الجراحة والمختبرات.', 'التمييز بين مساعدة الآلة والقرار البشري.', [
        ['precision', 'دقة متناهية', 'إتقان الحركة والمقاس لأجزاء المليمتر', '🎯', 'Surgical robots move with steady precision.', 'تتحرك روبوتات الجراحة بدقة ثابتة.'],
        ['autonomous', 'ذاتي التحكم', 'يعمل وفق أجهزة استشعار دون توجيه مستمر', '🤖', 'Autonomous drones inspect high wind blades.', 'تفحص المسيّرات الآلية شفرات الرياح.'],
        ['calibrate', 'يعاير الجهاز', 'ضبط الحساسات لضمان قراءة صحيحة', '🔧', 'Calibrate lab scales every morning.', 'عاير موازين المختبر كل صباح.'],
        ['actuator', 'مشغّل حركي', 'جزء يحول الإشارة الكهربائية إلى حركة', '⚙️', 'Tiny actuators guide robotic fingers smoothly.', 'توجّه المشغلات الدقيقة الأصابع الآلية بسلاسة.'],
      ]],
      ['Oceanography & Deep-Sea Research', 'علم البحار واستكشاف الأعماق', 'دراسة التيارات البحرية وأثرها على مناخ الأرض.', 'وصف أهمية البحار في توازن الكوكب.', [
        ['current', 'تيار بحري', 'حركة مائية منتظمة عبر المحيطات', '🌊', 'Warm ocean currents shape coastal winters.', 'تشكل التيارات الدافئة شتاء السواحل.'],
        ['sonar', 'سونار صوتي', 'تحديد الأعماق والأجسام بالموجات الصوتية', '📡', 'Ships use sonar to map deep canyons.', 'تستخدم السفن السونار لرسم الخنادق العميقة.'],
        ['pressure', 'ضغط مائي', 'ثقل الماء الهائل في الأعماق السحيقة', '⬇️', 'Submarines endure crushing ocean pressure.', 'تتحمل الغواصات ضغط المحيط الهائل.'],
        ['expedition', 'بعثة استكشافية', 'رحلة علمية منظمة للبحث والقياس', '🧭', 'The marine expedition filmed rare reefs.', 'صوّرت البعثة البحرية شعاباً نادرة.'],
      ]],
      ['Communicating Science to the Public', 'تبسيط العلوم للجمهور العام', 'تحويل المصطلحات المعقدة إلى استعارات واضحة.', 'كتابة ملخص علمي بلغة شيقة ودقيقة.', [
        ['jargon', 'مصطلحات تخصصية معقدة', 'لغة مغلقة يصعب على غير المختص فهمها', '🧩', 'Replace technical jargon with plain words.', 'استبدل المصطلحات المعقدة بكلمات بسيطة.'],
        ['analogy', 'تشبيه توضيحي', 'مقارنة شيء مجهول بمثال يومي مألوف', '💡', 'Use an everyday analogy to explain memory.', 'استخدم تشبيهاً يومياً لشرح الذاكرة.'],
        ['accurate', 'دقيق علمياً', 'يحافظ على صحة المعلومة أثناء التبسيط', '✅', 'Keep simplified headlines strictly accurate.', 'حافظ على دقة العناوين المبسطة تماماً.'],
        ['engage', 'يجذب اهتمام القارئ', 'إيصال المعرفة بأسلوب حي غير ممل', '✨', 'Visual charts engage curious readers quickly.', 'الرسوم التوضيحية تجذب القراء بسرعة.'],
      ]],
    ],
  },
  {
    prefix: 'b2-edu',
    unitGroupAr: 'التعليم ونظريات التعلّم B2',
    emoji: '🎓',
    items: [
      ['Active Recall vs Passive Reading', 'الاسترجاع النشط مقابل القراءة السلبية', 'لماذا يتفوق اختبار نفسك على إعادة قراءة الملخصات.', 'تغيير أسلوب مذاكرتك اليوم.', [
        ['passive', 'تلقي سلبي', 'قراءة دون اختبار أو إنتاج من المتعلم', '😴', 'Passive highlighting creates false confidence.', 'التظليل السلبي يخلق ثقة زائفة.'],
        ['retrieval', 'استدعاء من الذاكرة', 'إجبار الدماغ على تذكر المعلومة', '🔑', 'Active retrieval builds stronger memory paths.', 'الاستدعاء النشط يبني مسارات ذاكرة أقوى.'],
        ['illusion', 'وهم الإتقان', 'الشعور بالفهم لمجرد أن النص مألوف', '🌫️', 'Avoid the illusion of easy familiarity.', 'تجنب وهم الألفة السهلة.'],
        ['mastery', 'إتقان فعلي', 'القدرة على توظيف الكلمة بثقة في جملة', '🏆', 'True mastery shows up in real speaking.', 'الإتقان الحقيقي يظهر في التحدث الفعلي.'],
      ]],
      ['Metacognition & Self-Assessment', 'ما وراء المعرفة وتقييم الذات', 'مراقبة أخطائك وتعديل خطة الدراسة بوعي.', 'كتابة سجل أسبوعي لتقدمك.', [
        ['metacognition', 'الوعي بعملية التعلم', 'التفكير في كيف تتعلم وأين تخطئ', '🪞', 'Metacognition turns errors into roadmaps.', 'الوعي بالتعلم يحول الأخطاء لخرائط طريق.'],
        ['evaluate', 'يقيّم أداءه', 'مراجعة ما تحقق وما يحتاج تقوية', '📋', 'Evaluate weak areas every Sunday.', 'قيّم نقاط الضعف كل أحد.'],
        ['adjust', 'يعدّل الخطة', 'تغيير سرعة الدراسة أو أسلوبها عند الحاجة', '🔧', 'Adjust daily minutes when schedules tighten.', 'عدّل الدقائق اليومية عند ضيق الوقت.'],
        ['blindspot', 'نقطة عمياء', 'خطأ يتكرر دون أن ننتبه له', '⚠️', 'Quizzes uncover hidden grammar blindspots.', 'الاختبارات تكشف النقاط العمياء في القواعد.'],
      ]],
      ['Task-Based Language Learning', 'تعلّم اللغة عبر المهام الواقعية', 'التعلم أثناء حل مشكلة أو إجراء مقابلة لا بالحفظ المنعزل.', 'تصميم تمرين عملي يومي.', [
        ['authentic', 'مهمة واقعية أصيلة', 'محاكاة موقف حقيقي خارج الصف', '🌍', 'Practice authentic airport and office dialogs.', 'تدرّب على حوارات المطار والمكتب الحقيقية.'],
        ['immersion', 'انغماس لغوي', 'إحاطة نفسك بالإنجليزية سمعياً وبصرياً', '🎧', 'Ten minutes of immersion daily accumulates fast.', 'عشر دقائق من الانغماس تتراكم سريعاً.'],
        ['fluent', 'سلس التعبير', 'ينقل الفكرة بتدفق طبيعي مريح', '🗣️', 'Fluency grows when fear of errors shrinks.', 'تنمو الطلاقة عندما يقل الخوف من الخطأ.'],
        ['context', 'سياق حي', 'فهم التعبير داخل قصة أو مشهد', '🎬', 'Context makes idioms easy to remember.', 'السياق يسهل تذكر التعبيرات.'],
      ]],
      ['Designing Fair Assessments', 'تصميم الاختبارات العادلة والفعالة', 'الفرق بين التقييم البنائي التشخيصي والامتحان النهائي.', 'قراءة نتائجك لتحسين الفهم.', [
        ['diagnostic', 'تشخيصي', 'اختبار يحدد مستواك ونقاط احتياجك بدقة', '🩺', 'Diagnostic checks guide where to begin.', 'الفحوصات التشخيصية توجه نقطة البداية.'],
        ['rubric', 'معيار التقييم', 'جدول يوضح شروط الدرجة الكاملة', '📏', 'Clear rubrics remove grading surprises.', 'المعايير الواضحة تمنع مفاجآت الدرجات.'],
        ['benchmark', 'مستوى مرجعي', 'درجة تمثل الكفاءة المطلوبة في CEFR', '🎓', 'Reach the B2 benchmark before academic study.', 'ابلغ معيار B2 قبل الدراسة الأكاديمية.'],
        ['feedback', 'تغذية راجعة', 'توضيح سبب الخطأ وكيفية تصحيحه', '💡', 'Immediate feedback speeds up correction.', 'التغذية الراجعة الفورية تسرّع التصحيح.'],
      ]],
      ['Bilingualism & Cognitive Flexibility', 'ثنائية اللغة ومرونة الدماغ', 'كيف تعزز اللغة الثانية التركيز وتبديل المهام.', 'تحفيز نفسك بفوائد تعلم الإنجليزية.', [
        ['bilingual', 'ثنائي اللغة', 'يتواصل بمهارة بلغتين مختلفتين', '🌐', 'Bilingual thinkers switch perspectives swiftly.', 'ثنائيو اللغة يبدلون وجهات النظر بسرعة.'],
        ['flexibility', 'مرونة ذهنية', 'سرعة الانتقال بين القواعد والأنماط', '🤸', 'Language study builds cognitive flexibility.', 'دراسة اللغات تبني مرونة ذهنية.'],
        ['nuance', 'فارق تعبيري', 'ظل معنى دقيق يميز كلمة عن أختها', '🔍', 'Notice subtle nuance across translations.', 'لاحظ الفوارق الدقيقة بين الترجمات.'],
        ['bridge', 'جسر حضاري', 'وسيلة تواصل وتفاهم بين الثقافات', '🌉', 'Translation builds lasting cultural bridges.', 'الترجمة تبني جسوراً ثقافية دائمة.'],
      ]],
      ['Peer Learning & Study Groups', 'التعلم التشاركي ومجموعات الدراسة', 'شرح المفهوم لزميل يرسّخ فهمك أنت أيضاً.', 'تنظيم جلسة ممارسة محادثة أسبوعية.', [
        ['peer', 'زميل دراسة', 'متعلم في نفس المستوى يشاركك التدريب', '🤝', 'Practice short dialogues with a peer.', 'تدرّب على حوارات قصيرة مع زميل.'],
        ['reciprocal', 'متبادل المنفعة', 'الطرفان يعلمان ويتعلمان في نفس الوقت', '🔄', 'Reciprocal review keeps motivation high.', 'المراجعة المتبادلة تبقي الحماس عالياً.'],
        ['accountability', 'الالتزام المتبادل', 'وجود شريك يشجعك على عدم التوقف', '📅', 'Weekly accountability partners reduce dropouts.', 'شركاء الالتزام يقللون الانقطاع.'],
        ['constructive', 'داعم ومحفز', 'نقد يصحح الخطأ بلطف واحترام', '💛', 'Keep peer corrections kind and concrete.', 'اجعل تصحيحات الزملاء لطيفة ومحددة.'],
      ]],
      ['Critical Reading of Academic Abstracts', 'قراءة ملخصات الأبحاث الأكاديمية', 'تحديد الفرضية، المنهج، والنتيجة في 150 كلمة.', 'تلخيص ورقة بحثية بوضوح.', [
        ['abstract', 'ملخص البحث', 'فقرة أولية تلخص الدراسة ونتائجها', '📄', 'Scan the paper abstract before downloading.', 'افحص ملخص الورقة قبل تحميلها.'],
        ['hypothesis', 'فرضية البحث', 'توقع علمي مبدئي تخضعه الدراسة للاختبار', '🔬', 'State the study hypothesis cleanly.', 'وضّح فرضية الدراسة ببيان مباشر.'],
        ['methodology', 'منهجية البحث', 'الطريقة والأدوات المستخدمة لجمع البيانات', '⚙️', 'Examine the methodology and sample size.', 'افحص المنهجية وحجم العينة.'],
        ['conclusion', 'الاستنتاج', 'الخلاصة المدعومة بما أظهرته الأرقام', '🏁', 'Compare conclusions against actual tables.', 'قارن الاستنتاجات بالجداول الفعلية.'],
      ]],
      ['Note-Taking Systems (Cornell & Synthesis)', 'أنظمة تدوين الملاحظات الذكية', 'تقسيم الصفحة للأسئلة والملخص والمفاهيم.', 'إعداد دفتر مفردات فعّال.', [
        ['synthesize', 'يلخص بأسلوبه', 'إعادة كتابة المعلومة بكلماتك لا نسخها', '✍️', 'Synthesize lectures in your own words.', 'لخّص المحاضرات بكلماتك الخاصة.'],
        ['margin', 'هامش الصفحة', 'مساحة جانبية لكتابة الأسئلة والمفاتيح', '📝', 'Write cue questions in the left margin.', 'اكتب أسئلة الاسترجاع في الهامش.'],
        ['index', 'فهرس المراجعة', 'تنظيم الدروس للوصول السريع لاحقاً', '🗂️', 'Index tough words by CEFR unit.', 'فهرس الكلمات الصعبة حسب الوحدة.'],
        ['distill', 'يقطّر الخلاصة', 'كتابة سطرين يلخصان الصفحة كاملة', '💎', 'Distill every page into two sentences.', 'استخلص كل صفحة في جملتين.'],
      ]],
      ['Motivational Psychology & Habits', 'سيكولوجية الاستمرار وبناء العادات', 'ربط الدراسة بروتين ثابت كالقهوة الصباحية.', 'تجاوز فترات الفتور دون انقطاع.', [
        ['cue', 'إشارة البدء', 'توقيت أو عادة تبدأ بعدها الدراسة تلقائياً', '🔔', 'Link study to a daily morning cue.', 'اربط الدراسة بعادة صباحية ثابتة.'],
        ['plateau', 'ثبات مرحلي', 'فترة يبدو فيها التحسن بطيئاً مؤقتاً', '➖', 'Every learner hits a brief B1-B2 plateau.', 'يمر كل متعلم بفترة ثبات مؤقتة.'],
        ['streak', 'سلسلة أيام متواصلة', 'الالتزام اليومي الذي يحافظ على الزخم', '🔥', 'Protect a steady five-minute streak.', 'حافظ على سلسلة يومية لخمس دقائق.'],
        ['reward', 'مكافأة ذاتية', 'شعور بالإنجاز بعد إتمام هدف اليوم', '⭐', 'Notice daily progress as real reward.', 'لاحظ التقدم اليومي كمكافأة حقيقية.'],
      ]],
      ['Bridging Classroom to Real Fluency', 'العبور من الدراسة إلى الطلاقة الحقيقية', 'التفكير المباشر بالإنجليزية في المهام اليومية.', 'تحويل المفردات الخاملة إلى نشطة.', [
        ['passive', 'مفردات خاملة', 'كلمات تفهمها عند القراءة ولا تستخدمها بعد', '📦', 'Turn passive vocabulary into active speech.', 'حوّل المفردات الخاملة لكلام نشط.'],
        ['spontaneous', 'عفوي وتلقائي', 'يتحدث دون تحضير مكتوب مسبقاً', '🗣️', 'Answer spontaneous questions calmly.', 'أجب عن الأسئلة العفوية بهدوء.'],
        ['idiomatic', 'طبيعي السياق', 'تعبير يستخدمه أهل اللغة في الحياة', '💬', 'Pick natural idiomatic phrases over stiffness.', 'اختر العبارات الطبيعية بدل الجمود.'],
        ['milestone', 'محطة إتقان', 'لحظة تدرك فيها سهولة الفهم التلقائي', '🏁', 'Understanding movies unassisted is a milestone.', 'فهم الأفلام دون مساعدة محطة إتقان.'],
      ]],
    ],
  },
  {
    prefix: 'b2-ethics',
    unitGroupAr: 'القانون والأخلاق والمجتمع B2',
    emoji: '⚖️',
    items: [
      ['Intellectual Property & Copyright', 'الملكية الفكرية وحقوق النشر', 'التمييز بين الاستخدام العادل، المشاع الإبداعي، والانتحال.', 'احترام حقوق المؤلفين في مشاريعك.', [
        ['copyright', 'حقوق النشر', 'حماية قانونية لأعمال الكاتب والمصمم', '©️', 'Respect copyright on photos and audio.', 'احترم حقوق النشر في الصور والصوت.'],
        ['license', 'ترخيص استخدام', 'إذن قانوني يحدد شروط إعادة النشر', '📜', 'Verify open educational licenses upfront.', 'تحقق من التراخيص التعليمية المفتوحة مسبقاً.'],
        ['attribute', 'ينسب الفضل للمصدر', 'ذكر اسم المؤلف الأصلي عند الاقتباس', '✍️', 'Always attribute quotes to original authors.', 'انسب الاقتباسات دائماً لمؤلفيها.'],
        ['plagiarism', 'انتحال أدبي', 'نقل عمل الآخرين ونسبته لنفسك', '🚫', 'Universities penalize academic plagiarism strictly.', 'تعاقب الجامعات الانتحال الأكاديمي بصرامة.'],
      ]],
      ['Digital Contracts & Terms of Service', 'العقود الرقمية وشروط الاستخدام', 'قراءة بنود الإلغاء، الخصوصية، وحل النزاعات.', 'فهم حقوقك قبل الضغط على موافق.', [
        ['clause', 'بند في العقد', 'فقرة محددة تنص على حق أو التزام', '📄', 'Inspect the cancellation clause carefully.', 'افحص بند الإلغاء بعناية.'],
        ['binding', 'ملزم قانونياً', 'اتفاق تترتب عليه التزامات واجبة التنفيذ', '⚖️', 'Written agreements become legally binding.', 'تصبح الاتفاقيات المكتوبة ملزمة قانونياً.'],
        ['arbitration', 'تحكيم خارج المحكمة', 'تسوية النزاع عبر محكم محايد', '🤝', 'Check whether arbitration clauses apply.', 'تحقق مما إذا كانت بنود التحكيم تنطبق.'],
        ['terminate', 'ينهي العقد', 'إيقاف الاتفاق رسمياً وفق الشروط', '🔚', 'You may terminate plans anytime.', 'يمكنك إنهاء الخطط في أي وقت.'],
      ]],
      ['Journalism Ethics & Source Protection', 'أخلاقيات الصحافة وحماية المصادر', 'التوازن، تصحيح الأخطاء علناً، وعدم الانحياز.', 'تمييز الصحافة الرصينة من الإثارة.', [
        ['integrity', 'نزاهة مهنية', 'الالتزام بالصدق والعدالة حتى مع الضغط', '⚖️', 'Editorial integrity earns lasting trust.', 'النزاهة التحريرية تكسب ثقة دائمة.'],
        ['retraction', 'تصحيح وتراجع علني', 'اعتراف الصحيفة بخطأ منشور وتعديله', '📝', 'Honest outlets publish clear retractions.', 'تنشر المنصات الصادقة تصحيحات واضحة.'],
        ['verify', 'يتحقق من مصدرين', 'قاعدة التأكد من الخبر قبل النشر', '✅', 'Editors verify facts across two sources.', 'يتحقق المحررون من مصدرين على الأقل.'],
        ['impartial', 'محايد وموضوعي', 'لا ينحاز لطرف على حساب الحقيقة', '🧭', 'Keep news coverage strictly impartial.', 'أبقِ التغطية الإخبارية محايدة تماماً.'],
      ]],
      ['Consumer Advocacy & Fair Trade', 'حماية المستهلك والتجارة العادلة', 'الشفافية في الأسعار، سلامة المنتجات، وحق الإصلاح.', 'كتابة شكوى رسمية محترمة وموثقة.', [
        ['advocate', 'يدافع عن حق', 'المطالبة العلنية بالعدل والإنصاف', '📣', 'Consumer groups advocate right-to-repair laws.', 'تدافع جمعيات المستهلك عن حق الإصلاح.'],
        ['redress', 'إنصاف وتعويض', 'تصحيح الضرر أو رد المال للمتضرر', '💳', 'Buyers deserve timely financial redress.', 'يستحق المشترون تعويضاً مالياً عاجلاً.'],
        ['disclose', 'يفصح عن', 'كشف الرسوم أو الشروط المخفية بوضوح', '🔍', 'Sellers must disclose total shipping fees.', 'يجب أن يفصح البائعون عن كامل الرسوم.'],
        ['compliance', 'الامتثال للنظام', 'الالتزام الكامل بمعايير السلامة والجودة', '✅', 'Safety compliance protects every household.', 'الامتثال للسلامة يحمي كل أسرة.'],
      ]],
      ['Fairness in Hiring & Meritocracy', 'العدالة في التوظيف وتكافؤ الفرص', 'التقييم القائم على الكفاءة والمقابلات المنظمة.', 'وصف معايير تقييم مهنية عادلة.', [
        ['merit', 'الجدارة والكفاءة', 'التأهل بناءً على المهارة والأداء الحقيقي', '🎓', 'Hiring should reflect skill and merit.', 'يجب أن يعكس التوظيف المهارة والجدارة.'],
        ['standardized', 'موحد المعايير', 'يطبق نفس الأسئلة والشروط على الجميع', '📏', 'Standardized rubrics reduce interview bias.', 'المعايير الموحدة تقلل تحيز المقابلات.'],
        ['transparent', 'شفاف الإجراءات', 'وضوح المراحل والمتطلبات للمتقدمين', '🔍', 'Share transparent salary bands upfront.', 'شارك نطاقات الرواتب بشفافية مسبقاً.'],
        ['inclusive', 'شامل وعادل', 'يتيح الفرصة لكل مؤهل دون تمييز', '🤝', 'Build inclusive workplaces for everyone.', 'ابنِ بيئات عمل عادلة للجميع.'],
      ]],
      ['Civic Discourse & Respectful Debate', 'أدب الاختلاف والحوار المدني', 'التركيز على الأفكار لا الأشخاص عند مناقشة القضايا العامة.', 'إدارة نقاش مجتمعي بنّاء.', [
        ['civility', 'لباقة الحوار العام', 'الاحترام المتبادل رغم حدة الخلاف الفكري', '🕊️', 'Democracy depends on everyday civility.', 'يعتمد الحوار العام على اللباقة اليومية.'],
        ['perspective', 'زاوية نظر', 'تجربة شخص تجعله يرى القضية بشكل مختلف', '👁️', 'Understand rural and urban perspectives alike.', 'افهم وجهات النظر الريفية والحضرية معاً.'],
        ['construct', 'يبني أرضية مشتركة', 'العمل نحو نقطة اتفاق مفيدة للجميع', '🧱', 'Find common ground before voting.', 'ابحث عن أرضية مشتركة قبل التصويت.'],
        ['nuanced', 'متوازن ودقيق', 'يرى تدرجات القضية بعيداً عن التبسيط', '⚖️', 'Complex issues deserve nuanced debate.', 'القضايا المعقدة تستحق نقاشاً متزناً.'],
      ]],
      ['Charitable Governance & Transparency', 'حوكمة العمل الخيري والشفافية', 'توجيه التبرعات بكفاءة ونشر تقارير الأثر.', 'تقييم مبادرة مجتمعية قبل دعمها.', [
        ['stewardship', 'أمانة الإدارة', 'حفظ الموارد الموكلة وصرفها في موضعها', '🛡️', 'Good charities practice careful stewardship.', 'تمارس الجمعيات الرصينة أمانة الإدارة.'],
        ['audit', 'تدقيق مالي مستقل', 'مراجعة حسابات المؤسسة عبر جهة محايدة', '📊', 'Publish annual independent audits publicly.', 'انشر التدقيق المالي السنوي علناً.'],
        ['allocate', 'يوزّع الدعم', 'تخصيص التبرعات للبرامج الميدانية المباشرة', '🤝', 'Allocate ninety percent toward direct aid.', 'وجّه تسعين بالمئة للدعم المباشر.'],
        ['measurable', 'قابل للقياس', 'نتائج واضحة بالأرقام وليس وعوداً عامة', '📈', 'Report measurable literacy gains quarterly.', 'قدّم تقارير ربع سنوية قابلة للقياس.'],
      ]],
      ['Environmental Stewardship & Responsibility', 'المسؤولية البيئية وحقوق الأجيال', 'موازنة التنمية الاقتصادية مع حماية الماء والهواء.', 'صياغة التزام بيئي واقعي.', [
        ['steward', 'راعٍ ومحافظ', 'من يصون الأمانة الطبيعية للأجيال القادمة', '🌍', 'Act as responsible stewards of shared rivers.', 'تصرفوا كحماة مسؤولين عن الأنهار المشتركة.'],
        ['pollutant', 'مادة ملوثة', 'عنصر ضار يفسد الهواء أو المياه الجوفية', '⚠️', 'Strict filters trap industrial pollutants.', 'تحتجز المرشحات الصارمة الملوثات الصناعية.'],
        ['accountable', 'خاضع للمساءلة', 'يتحمل مسؤولية إصلاح الضرر الناتج عن نشاطه', '⚖️', 'Hold polluters accountable under clear laws.', 'حاسب الملوثين وفق قوانين واضحة.'],
        ['legacy', 'إرث للأجيال', 'ما نتركه لأبنائنا من بيئة صحية وعلم', '🌱', 'Clean forests are a proud legacy.', 'الغابات النظيفة إرث مشرّف للأجيال.'],
      ]],
      ['Global Humanitarian Aid & Relief', 'الإغاثة الإنسانية والتضامن الدولي', 'سرعة الاستجابة اللوجستية في الكوارث الطبيعية.', 'وصف تنسيق المساعدات الطبية والغذائية.', [
        ['humanitarian', 'إنساني إغاثي', 'موجه لإنقاذ الأرواح وتخفيف المعاناة', '🕊️', 'Medical teams launched humanitarian relief.', 'أطلقت الفرق الطبية إغاثة إنسانية.'],
        ['corridor', 'ممر إنساني', 'مسار آمن لوصول الغذاء والدواء للمحتاجين', '🚚', 'Open safe corridors for medical convoys.', 'افتح ممرات آمنة لقوافل الدواء.'],
        ['solidarity', 'تضامن إنساني', 'وقوف المجتمعات مع بعضها وقت الأزمات', '🤝', 'Neighbors showed extraordinary solidarity.', 'أظهر الجيران تضامناً استثنائياً.'],
        ['dispatch', 'يرسل عاجلاً', 'توجيه الإمدادات والفرق نحو موقع الحدث', '✈️', 'Volunteers dispatched tents within hours.', 'أرسل المتطوعون الخيام خلال ساعات.'],
      ]],
      ['Personal Integrity & Workplace Ethics', 'النزاهة الشخصية في بيئة العمل', 'رفض تضارب المصالح والصدق في التقارير والوقت.', 'التعامل الحكيم مع معضلة أخلاقية.', [
        ['conflict', 'تضارب مصالح', 'تعارض مصلحة شخصية مع واجب وظيفي', '⚠️', 'Disclose any potential conflict immediately.', 'أفصح عن أي تضارب محتمل فوراً.'],
        ['ethical', 'نزيه ومبدئي', 'يختار الصواب حتى عندما لا يراقبه أحد', '🧭', 'Ethical conduct builds lasting reputation.', 'السلوك الأخلاقي يبني سمعة دائمة.'],
        ['accountable', 'أمين وموثوق', 'يعترف بخطئه ويعالجه بشجاعة', '✅', 'Trusted professionals stay accountable daily.', 'المحترفون الموثوقون يتحملون المسؤولية يومياً.'],
        ['principle', 'مبدأ راسخ', 'قاعدة أخلاقية لا تتبدل بتغير المنفعة', '🏛️', 'Lead teams with clear fairness principles.', 'قُد الفرق بمبادئ عدالة واضحة.'],
      ]],
    ],
  },
  {
    prefix: 'b2-culture',
    unitGroupAr: 'الأدب والثقافة والمسار المهني B2',
    emoji: '✒️',
    items: [
      ['Modern Short Stories & Symbolism', 'القصة القصيرة والرمزية الأدبية', 'فهم الدلالات الخفية وتطور الشخصية.', 'تحليل فكرة قصة قصيرة بالإنجليزية.', [
        ['symbolism', 'رمزية أدبية', 'استخدام عنصر مادي للدلالة على فكرة عميقة', '🕊️', 'The locked gate carries clear symbolism.', 'تحمل البوابة المغلقة رمزية واضحة.'],
        ['foreshadow', 'يمهد لحدث قادم', 'إشارة لطيفة تنبئ بما سيقع لاحقاً', '🔮', 'Early lines gently foreshadow the twist.', 'تمهد السطور الأولى للتحول القادم.'],
        ['theme', 'ثيمة / فكرة مركزية', 'الرسالة الفلسفية التي يناقشها النص', '📖', 'Courage stands as the central theme.', 'تقف الشجاعة كفكرة مركزية.'],
        ['protagonist', 'بطل القصة', 'الشخصية المحورية التي نواكب رحلتها', '🧑', 'The protagonist learns to forgive quietly.', 'يتعلم بطل القصة التسامح بهدوء.'],
      ]],
      ['Translating Idioms Across Cultures', 'ترجمة الأمثال والتعبيرات الثقافية', 'نقل الروح والمعنى لا الكلمات الحرفية.', 'إيجاد مكافئ طبيعي لعبارة عربية أو إنجليزية.', [
        ['idiom', 'تعبير اصطلاحي', 'عبارة يختلف معناها الإجمالي عن مفرداتها', '💬', 'Translate idioms by meaning, not literally.', 'ترجم التعبيرات بمعناها لا حرفياً.'],
        ['equivalent', 'مكافئ ثقافي', 'تعبير في اللغة الهدف يؤدي نفس الأثر', '⚖️', 'Seek a natural Arabic equivalent phrase.', 'ابحث عن عبارة عربية مكافئة طبيعية.'],
        ['literal', 'ترجمة حرفية', 'نقل كلمة بكلمة مما يشوه المعنى أحياناً', '📏', 'Literal phrasing often sounds unnatural.', 'الصياغة الحرفية تبدو غير طبيعية غالباً.'],
        ['preserve', 'يحفظ النغمة', 'الإبقاء على روح النص وظله العاطفي', '🎨', 'Good translators preserve original tone.', 'يحفظ المترجم الجيد نبرة النص الأصلية.'],
      ]],
      ['World History & Turning Points', 'محطات مفصلية في التاريخ الإنساني', 'اختراع الطباعة، طرق التجارة، والنهضة العلمية.', 'ربط أحداث التاريخ بتطور اللغات.', [
        ['renaissance', 'نهضة علمية وفنية', 'فترة ازدهار معرفي وإبداعي واسع', '🏛️', 'Trade crossroads sparked cultural renaissance.', 'أشعلت ملتقيات التجارة نهضة ثقافية.'],
        ['chronicle', 'سجل تاريخي', 'توثيق متسلسل للأحداث والشهادات', '📜', 'Travelers wrote vivid chronicles of cities.', 'كتب الرحالة سجلات حية للمدن.'],
        ['transform', 'يُحدث تحولاً جذرياً', 'تغيير بنية المجتمع والمعرفة جذرياً', '🔄', 'Printing presses transformed literacy forever.', 'حوّلت المطابع القراءة والكتابة للأبد.'],
        ['artifact', 'أثر مادي قديم', 'أداة أو مخطوطة باقية من حضارة سابقة', '🏺', 'Clay artifacts reveal daily market life.', 'تكشف الآثار الفخارية حياة الأسواق القديمة.'],
      ]],
      ['Architectural Wonders & Climate Design', 'روائع العمارة التقليدية الصديقة للمناخ', 'الملاقف الهوائية، الأفنية المظللة، والاستدامة القديمة.', 'شرح ذكاء العمارة التراثية باللغة الإنجليزية.', [
        ['courtyard', 'فناء داخلي', 'مساحة مفتوحة وسط البيت تلطف الهواء', '🏡', 'Shaded courtyards cool desert homes naturally.', 'الأفنية المظللة تبرّد بيوت الصحراء طبيعياً.'],
        ['ventilation', 'تهوية طبيعية', 'تجديد الهواء بالتيارات دون كهرباء', '🌬️', 'High windows improve cross ventilation.', 'النوافذ المرتفعة تحسن التهوية المتقابلة.'],
        ['craftsmanship', 'براعة حرفية', 'إتقان دقيق يظهر في الزخارف والبناء', '🪵', 'Carved woodwork displays timeless craftsmanship.', 'يُظهر الخشب المنقوش براعة خالدة.'],
        ['adapt', 'يتكيّف مع البيئة', 'تصميم ينسجم مع حرارة وأمطار المكان', '🌿', 'Traditional builders adapted gracefully to sun.', 'تكيف البناؤون التقليديون بلباقة مع الشمس.'],
      ]],
      ['Cinema Appreciation & Visual Language', 'تذوق السينما واللغة البصرية', 'كيف تنقل اللقطة والإضاءة والمونتاج الشعور دون كلام.', 'كتابة مراجعة فيلم بمستوى B2.', [
        ['cinematography', 'التصوير السينمائي', 'فن الإضاءة وحركة الكاميرا وتكوين المشهد', '🎥', 'Quiet cinematography replaces heavy dialogue.', 'التصوير الهادي يغني عن كثرة الحوار.'],
        ['pacing', 'إيقاع السرد', 'سرعة تطور الأحداث وتصاعدها', '⏱️', 'Balanced pacing holds viewer curiosity.', 'الإيقاع المتوازن يحافظ على فضول المشاهد.'],
        ['subtext', 'معنى ضمني', 'شعور يُفهم بين السطور لا في المنطوق', '💭', 'Actors conveyed rich subtext through glances.', 'نقل الممثلون معاني ضمنية عبر النظرات.'],
        ['critique', 'قراءة نقدية', 'تحليل متزن يبرز القوة والضعف معاً', '📝', 'Write a thoughtful film critique.', 'اكتب قراءة نقدية متأملة للفيلم.'],
      ]],
      ['Interviewing for Senior Roles', 'مقابلات العمل المتقدمة وعرض الأثر', 'منهجية STAR لوصف موقف ومهمة وإجراء ونتيجة.', 'الإجابة باحترافية عن أصعب أسئلة المقابلة.', [
        ['quantify', 'يعبّر بالأرقام', 'بيان أثر عملك بنسبة أو وقت موفّر', '📊', 'Quantify results using clear metrics.', 'عبّر عن النتائج بمقاييس رقمية واضحة.'],
        ['initiative', 'مبادرة شخصية', 'التحرك لحل مشكلة قبل أن يُطلب منك', '🚀', 'Describe an initiative you led calmly.', 'صف مبادرة قدتها بهدوء.'],
        ['collaborate', 'يتعاون بين الأقسام', 'التنسيق الفعال مع فرق متنوعة التخصص', '🤝', 'Explain how you collaborate across teams.', 'اشرح كيف تتعاون عبر الفرق.'],
        ['articulate', 'يعرض بوضوح', 'تقديم خبراتك بإيجاز وثقة مقنعة', '🎙️', 'Articulate lessons from difficult projects.', 'اعرض الدروس من المشاريع الصعبة.'],
      ]],
      ['Writing Cover Letters & Statements', 'كتابة خطابات التغطية والبيان الشخصي', 'ربط شغفك باحتياجات الجامعة أو المؤسسة.', 'صياغة فقرة افتتاحية تخطف الانتباه.', [
        ['tailor', 'يخصّص الرسالة', 'مواءمة خطابك مع الجهة المتقدم إليها', '✂️', 'Tailor every letter to the mission.', 'خصّص كل رسالة لتناسب رسالة الجهة.'],
        ['motivation', 'الدافع الحقيقي', 'السبب الجوهري لاختيار هذا التخصص', '🔥', 'Open with genuine motivation, not clichés.', 'ابدأ بدافع صادق لا بعبارات مكررة.'],
        ['align', 'يتوافق مع', 'انسجام أهدافك مع رؤية المؤسسة', '🎯', 'Show how your skills align cleanly.', 'أظهر كيف تتوافق مهاراتك بوضوح.'],
        ['distinctive', 'بصمة مميزة', 'قيمة خاصة تضيفها عن بقية المتقدمين', '🌟', 'Highlight one distinctive project cleanly.', 'أبرز مشروعاً مميزاً واحداً بوضوح.'],
      ]],
      ['Leading Productive Meetings', 'إدارة الاجتماعات القصيرة المثمرة', 'اختصار الوقت، إشراك الهادئين، وتحديد المسؤوليات.', 'تحويل الاجتماع إلى خطة عمل.', [
        ['facilitate', 'يُيسّر النقاش', 'توجيه الحوار ليشارك الجميع دون تشتت', '🧭', 'Facilitate meetings so quiet voices speak.', 'يسّر الاجتماعات ليشارك أصحاب الصوت الهادئ.'],
        ['concise', 'مختصر ومباشر', 'التركيز على القرار لا التكرار', '⏱️', 'Keep status updates concise and written.', 'اجعل تحديثات الحالة مختصرة ومكتوبة.'],
        ['assign', 'يعيّن مسؤولاً', 'ربط كل مهمة باسم وتاريخ تسليم', '📌', 'Assign an owner to every action.', 'عيّن مسؤولاً لكل خطوة تنفيذية.'],
        ['wrapup', 'ختام منظم', 'مراجعة القرارات في الدقيقتين الأخيرتين', '🏁', 'Always wrapup five minutes early.', 'اختم دائماً قبل الموعد بخمس دقائق.'],
      ]],
      ['Cross-Cultural Humor & Politeness', 'اللطف الاجتماعي والفكاهة بين الثقافات', 'فهم متى تكون النكتة غير واضحة وكيف تبتسم بود.', 'تجنب الإحراج في البيئات الدولية.', [
        ['context', 'سياق ثقافي', 'خلفية مشتركة تجعل العبارة مفهومة', '🌍', 'Local jokes often need shared context.', 'النكات المحلية تحتاج غالباً لسياق مشترك.'],
        ['warmth', 'دفء وود', 'لطف صادق يرحب بالآخرين دون تكلف', '☀️', 'Sincere warmth translates across all borders.', 'الدفء الصادق يُفهم عبر كل الحدود.'],
        ['sensitive', 'حساس ومراعٍ', 'ينتبه لما قد يُفهم بشكل خاطئ', '🤝', 'Stay sensitive to diverse cultural norms.', 'كن مراعياً للأعراف الثقافية المتنوعة.'],
        ['clarity', 'وضوح لطيف', 'تفضيل العبارات الواضحة في المجموعات الدولية', '💬', 'Choose clarity when unsure of slang.', 'اختر الوضوح عند الشك في العامية.'],
      ]],
      ['Mastering Level B2 Transition', 'محطة إتقان المستوى B2 والانتقال إلى C1', 'الانتقال من التعبير الجيد إلى الدقة البلاغية والتحليل العميق.', 'تقييم جاهزيتك لموضوعات المستوى المتقدم.', [
        ['analytical', 'تحليلي متعمق', 'يفكك الفكرة ويزن الأدلة بمهارة', '🧠', 'Develop sharp analytical reading habits.', 'طوّر عادات قراءة تحليلية حادة.'],
        ['versatility', 'تنوع أسلوبي', 'القدرة على التبديل بين الرسمي والودي بدقة', '🎭', 'B2 graduates speak with real versatility.', 'خريجو B2 يتحدثون بتنوع حقيقي.'],
        ['command', 'تمكّن لغوي', 'سيطرة واثقة على المفردات والتراكيب', '🏆', 'Gain confident command of English structure.', 'اكتسب تمكناً واثقاً من بنية الإنجليزية.'],
        ['threshold', 'عتبة التقدّم', 'بوابة الانتقال إلى الفصاحة العالية C1', '🚪', 'Welcome to the threshold of C1!', 'أهلاً بك على عتبة المستوى C1!'],
      ]],
    ],
  },
];

const B2_PART2_SPECS: CompactLessonSpec[] = B2_PART2_GROUPS.flatMap((grp) =>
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

export const B2_TOPICS_PART2 = hydrateLevelLessons('B2', B2_PART2_SPECS);
