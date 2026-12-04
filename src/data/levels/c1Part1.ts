import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const C1_PART1_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'c1-discourse',
    unitGroupAr: 'الخطاب الأكاديمي والدقة التعبيرية',
    emoji: '✒️',
    items: [
      ['Nuance & Coherent Discourse', 'الدقة التعبيرية وتماسك الخطاب', 'تمييز الظلال الدقيقة للمعنى وبناء الحجة المتماسكة.', 'توظيف الفروق الدقيقة في المقالات والعروض.', [
        ['nuance', 'فارق تعبيري دقيق', 'اختلاف لطيف في المعنى أو الإيحاء', '🔍', 'Notice every nuance in diplomatic wording.', 'لاحظ كل فارق دقيق في الصياغة الدبلوماسية.', '/ˈnuːɑːns/'],
        ['coherent', 'مترابط ومنسجم', 'بناء منطقي تتدفق أفكاره بسلاسة', '🧩', 'Write a coherent analytical essay.', 'اكتب مقالاً تحليلياً مترابطاً.', '/koʊˈhɪrənt/'],
        ['eloquence', 'فصاحة وبلاغة', 'جمال العبارة مع وضوح القصد', '✒️', 'Precision often outweighs ornate eloquence.', 'الدقة تتفوق غالباً على الزخرف اللفظي.'],
        ['articulate', 'يبين بدقة', 'صياغة فكرة مركبة بلغة ناصعة', '🎙️', 'Articulate policy trade-offs transparently.', 'اشرح المقايضات التنظيمية بشفافية.'],
      ]],
      ['Epistemic Modality & Caution', 'صيغ التحفظ العلمي ودرجات اليقين', 'استخدام conceivably وostensibly وplausibly بموضوعية.', 'تجنب المبالغة في الخلاصات البحثية.', [
        ['ostensibly', 'ظاهرياً / في الظاهر', 'ما يبدو عليه الأمر قبل الفحص الأعمق', '🌫️', 'The reform was ostensibly aimed at savings.', 'بدا الإصلاح ظاهرياً موجهاً للتوفير.'],
        ['conceivably', 'من المحتمل عقلاً', 'أمر يمكن تصوره وفق المعطيات المتاحة', '🤔', 'Rates could conceivably stabilize by autumn.', 'يمكن نظرياً أن تستقر المعدلات بحلول الخريف.'],
        ['corroborate', 'يُؤيّد بدليل مستقل', 'دعم نتيجة قائمة ببيانات جديدة', '✅', 'Field audits corroborate lab forecasts.', 'التدقيق الميداني يؤيد توقعات المختبر.'],
        ['unsubstantiated', 'غير مسنود بدليل', 'ادعاء يفتقر إلى برهان كافٍ', '⚠️', 'Dismiss unsubstantiated claims briskly.', 'تجاوز الادعاءات غير الموثقة سريعاً.'],
      ]],
      ['Hedging vs Assertive Authority', 'الموازنة بين التواضع العلمي والحسم', 'معرفة متى تجزم ومتى تتحفظ في الخطاب المهني.', 'كتابة فقرة نقدية عالية المصداقية.', [
        ['assertive', 'حازم بثقة', 'يطرح موقفه بوضوح دون عدوانية', '🎯', 'Maintain an assertive yet respectful posture.', 'حافظ على موقف حازم مع الاحترام.'],
        ['unequivocal', 'قاطع لا لبس فيه', 'تصريح واضح يزيل كل غموض', '⚖️', 'Evidence points to an unequivocal link.', 'تشير الأدلة إلى رابط قاطع.'],
        ['tentative', 'أوليّ قابل للمراجعة', 'طرح مبدئي ينتظر مزيداً من الشواهد', '📝', 'Offer tentative projections early.', 'قدّم توقعات مبدئية في البداية.'],
        ['warrant', 'يسوّغ / يبرّر', 'يجعل الاستنتاج أو الإجراء مبرراً منطقياً', '📜', 'Minor errors seldom warrant full redesigns.', 'الأخطاء الطفيفة قلما تسوّغ إعادة تصميم شاملة.'],
      ]],
      ['Rhetorical Framing & Emphasis', 'التأطير البلاغي وتوجيه التركيز', 'استخدام التقديم، التكرار المدروس، والمقابلة اللفظية.', 'إبراز الفكرة المحورية دون إطالة.', [
        ['juxtapose', 'يجاور للمقارنة', 'وضع فكرتين متقابلتين لإبراز التباين', '⚖️', 'Authors juxtapose rural calm with city speed.', 'يجاور الكتّاب هدوء الريف وسرعة المدينة.'],
        ['underscore', 'يشدد على أهمية', 'تأكيد محورية عامل معين في النتيجة', '🖍️', 'Rising costs underscore efficiency needs.', 'ارتفاع التكاليف يؤكد الحاجة للكفاءة.'],
        ['paradigm', 'نموذج فكري سائد', 'إطار مرجعي يفسر الظواهر في عصر ما', '🧭', 'Remote work shifted the office paradigm.', 'غيّر العمل عن بُعد النموذج المكتبي السائد.'],
        ['salient', 'بارز ومحوري', 'النقطة الأظهر التي تلتقط الانتباه أولاً', '📌', 'Highlight salient takeaways at slide one.', 'أبرز الاستنتاجات المحورية في الشريحة الأولى.'],
      ]],
      ['Logical Fallacies in Argumentation', 'رصد المغالطات المنطقية وتجنبها', 'مغالطة رجل القش، الانحدار الزلق، والسبب الزائف.', 'تفكيك الحجج الضعيفة بأدب ودقة.', [
        ['fallacy', 'مغالطة منطقية', 'خلل في الاستدلال يفسد صحة الحجة', '⚠️', 'Correlation does not excuse causal fallacy.', 'الارتباط لا يبرر مغالطة السببية.'],
        ['conflate', 'يخلط بين مفهومين', 'دمج أمرين مختلفين وكأنهما شيء واحد', '🔀', 'Never conflate fluency with memorized scripts.', 'لا تخلط بين الطلاقة وحفظ النصوص.'],
        ['dichotomy', 'ثنائية زائفة', 'حصر الخيارات في طرفين وإغفال الوسط', '⚖️', 'Speed versus accuracy is a false dichotomy.', 'السرعة مقابل الدقة ثنائية زائفة.'],
        ['refutation', 'دحض منهجي', 'رد منطقي هادئ يكشف ضعف الفرضية', '🔎', 'Clear data yields a concise refutation.', 'البيانات الواضحة تنتج دحضاً موجزاً.'],
      ]],
      ['Academic Synthesis Across Sources', 'التوليف الأكاديمي بين المصادر المتعارضة', 'مقارنة ثلاث دراسات وبناء موقف مركّب.', 'كتابة مراجعة أدبيات مترابطة.', [
        ['synthesize', 'يدمج المصادر بذكاء', 'صياغة رؤية موحدة من أوراق متعددة', '🧬', 'Synthesize conflicting studies without bias.', 'ادمج الدراسات المتعارضة دون تحيز.'],
        ['consensus', 'إجماع علمي', 'اتفاق واسع بين الباحثين المتخصصين', '🤝', 'Scientific consensus favors spaced retrieval.', 'الإجماع العلمي يرجّح الاسترجاع المتباعد.'],
        ['discrepancy', 'تفاوت / تعارض', 'اختلاف غير متوقع بين مجموعتي نتائج', '🔍', 'Explain any discrepancy in sample sizes.', 'فسّر أي تفاوت في أحجام العينات.'],
        ['extrapolate', 'يستقرئ امتداداً', 'توسيع الاستنتاج خارج نطاق العينة الحالية', '📈', 'Avoid extrapolating broadly from tiny trials.', 'تجنب التعميم الواسع من تجارب صغيرة.'],
      ]],
      ['Elevated Connectors & Flow', 'روابط الانسياب الأسلوبي الرفيع', 'استخدام albeit وinasmuch as وconversely وby the same token.', 'تحقيق سلاسة مدهشة في الكتابة الطويلة.', [
        ['conversely', 'على النقيض من ذلك', 'إدخال حالة مقابلة معاكسة في الاتجاه', '🔄', 'Conversely, active testing sharpens recall.', 'على النقيض، الاختبار النشط يشحذ التذكر.'],
        ['nonetheless', 'رغم ذلك كله', 'استمرار النتيجة الإيجابية رغم العائق', '➡️', 'Challenges persisted; nonetheless, standards rose.', 'استمرت التحديات؛ ومع ذلك ارتفعت المعايير.'],
        ['insofar', 'بقدر ما', 'تحديد مدى انطباق القاعدة بدقة', '📏', 'Rules help insofar as teams apply them.', 'تفيد القواعد بقدر ما تطبقها الفرق.'],
        ['hence', 'ومن ثمّ / لذلك', 'ربط نتيجة منطقية مباشرة بمقدمتها', '🎯', 'Inputs doubled, hence output scaled cleanly.', 'تضاعفت المدخلات، ومن ثم تضاعف الناتج.'],
      ]],
      ['Precision in Verb Choice C1', 'اختيار الأفعال الدقيقة بدلاً من الكلمات العامة', 'استبدال make/do/get بأفعال متخصصة مثل foster وcurtail وmitigate.', 'إضفاء قوة وأناقة على نثرك الإنجليزي.', [
        ['foster', 'يعزز وينمّي', 'رعاية بيئة تشجع على التطور', '🌱', 'Mentors foster curiosity across departments.', 'يرعى الموجهون الفضول عبر الأقسام.'],
        ['curtail', 'يقلّص / يكبح', 'تقليل ظاهرة سلبية أو إنفاق غير ضروري', '✂️', 'Clear agendas curtail aimless meetings.', 'جداول الأعمال الواضحة تقلص الاجتماعات العبثية.'],
        ['exacerbate', 'يفاقم المشكلة', 'جعل الوضع السيئ أسوأ من قبل', '🔥', 'Delays only exacerbate client frustration.', 'التأخير لا يفعل سوى مفاقمة إحباط العميل.'],
        ['alleviate', 'يخفف المعاناة', 'تقليل الضغط أو الصعوبة بشكل ملموس', '🩹', 'Clear guides alleviate onboarding confusion.', 'الأدلة الواضحة تخفف ارتباك البداية.'],
      ]],
      ['Irony, Understatement & Tone Control', 'ضبط النبرة والسخرية المهذبة والتقليل البلاغي', 'فهم التلميح غير المباشر في الخطاب البريطاني والدولي.', 'قراءة ما بين السطور في المقالات الرفيعة.', [
        ['understate', 'يقلل من وقع القول عمداً', 'عرض حقيقة كبرى بصياغة هادئة ملفتة', '🎭', 'Calling that delay brief would understate it.', 'وصف ذلك التأخير بالوجيز فيه تقليل كبير.'],
        ['ironic', 'مفارق / ساخر بسياق', 'تعارض النتيجة الفعلية مع المتوقع تماماً', '🙃', 'It is ironic that silence spoke loudest.', 'من المفارقات أن الصمت كان الأعلى صوتاً.'],
        ['subtle', 'خفي / لطيف الدلالة', 'لا يصرخ بالمعنى بل يلمّح برقي', '✨', 'Spot subtle shifts in editorial tone.', 'التقط التحولات اللطيفة في النبرة التحريرية.'],
        ['candid', 'صريح ومباشر بود', 'قول الحقيقة بوضوح ونية صادقة', '💬', 'Offer candid feedback behind closed doors.', 'قدّم ملاحظات صريحة في جلسة مغلقة.'],
      ]],
      ['Editing & Stylistic Tightening', 'التحرير اللغوي وشحذ الأسلوب', 'حذف التكرار والحشو وتحويل المبني للمجهول الثقيل إلى حيوية.', 'مراجعة نص من 300 كلمة لرفعه إلى C1.', [
        ['redundant', 'زائد ومكرر', 'كلمات لا تضيف معنى جديداً للجملة', '✂️', 'Cut redundant adjectives to sharpen prose.', 'احذف الصفات الزائدة لشحذ النثر.'],
        ['succinct', 'موجز ببلاغة', 'يجمع قصر العبارة مع تمام المعنى', '💎', 'Executive summaries must stay succinct.', 'يجب أن تبقى الملخصات التنفيذية موجزة.'],
        ['ambiguous', 'ملتبس / يحتمل وجهين', 'غير محدد قد يُفهم بطرق متضاربة', '🌫️', 'Rewrite ambiguous deadlines with exact dates.', 'أعد صياغة المواعيد الملتبسة بتواريخ محددة.'],
        ['polish', 'يصقل النص', 'اللمسة النهائية التي ترفع جودة التعبير', '✨', 'Always polish opening sentences last.', 'صقل الجمل الافتتاحية دائماً في النهاية.'],
      ]],
    ],
  },
  {
    prefix: 'c1-research',
    unitGroupAr: 'منهجية البحث وتحليل البيانات C1',
    emoji: '📊',
    items: [
      ['Experimental Design & Variables', 'تصميم التجارب وضبط المتغيرات', 'التمييز بين المتغير المستقل والتابع والعوامل المربكة.', 'نقد تصميم تجربة تعليمية.', [
        ['variable', 'متغير بحثي', 'عامل قابل للتبدل يُقاس أثره في التجربة', '📐', 'Isolate one independent variable per run.', 'اعزل متغيراً مستقلاً واحداً في كل تجربة.'],
        ['confounding', 'عامل مربك متداخل', 'مؤثر خفي قد يشوه العلاقة بين السبب والنتيجة', '🔀', 'Control confounding factors before concluding.', 'اضبط العوامل المربكة قبل الاستنتاج.'],
        ['baseline', 'خط الأساس المرجعي', 'القياس الأولي قبل تطبيق أي تغيير', '📊', 'Record a clean baseline score first.', 'سجّل درجة خط الأساس أولاً.'],
        ['replicate', 'يكرر التجربة للتحقق', 'إعادة الدراسة في ظروف أخرى للتأكد من ثباتها', '🔁', 'Independent labs must replicate findings.', 'يجب أن تكرر مختبرات مستقلة النتائج.'],
      ]],
      ['Statistical Literacy & Causation', 'الثقافة الإحصائية والسببية مقابل الارتباط', 'فهم الدلالة الإحصائية، الانحراف المعياري، وأحجام الأثر.', 'تفسير الأرقام دون تضليل.', [
        ['correlation', 'ارتباط إحصائي', 'تزامن تغيرين دون إثبات أن أحدهما سبب الآخر', '🔗', 'Correlation alone never proves causation.', 'الارتباط وحده لا يثبت السببية أبداً.'],
        ['outlier', 'قيمة شاذة متطرفة', 'نقطة بيانات بعيدة جداً عن المتوسط العام', '📍', 'Inspect extreme outliers before averaging.', 'افحص القيم الشاذة قبل حساب المتوسط.'],
        ['skewed', 'منحاز / مائل التوزيع', 'توزيع يشد المتوسط بعيداً عن الوسيط', '📉', 'High incomes often yield skewed averages.', 'الدخول المرتفعة غالباً ما تنتج متوسطات مائلة.'],
        ['threshold', 'عتبة فاصلة', 'حد رقمي تبدأ عنده مرحلة أو قرار جديد', '📏', 'Scores exceeding threshold earn three stars.', 'الدرجات فوق العتبة تنال ثلاث نجوم.'],
      ]],
      ['Qualitative Inquiry & Interviews', 'البحث النوعي وتحليل المقابلات', 'تجنب الأسئلة الموحية وتقنية الترميز الموضوعي.', 'إعداد دليل مقابلة بحثية غير متحيز.', [
        ['qualitative', 'نوعي / وصفي', 'بحث يستكشف التجارب والقصص بعمق', '💬', 'Qualitative interviews uncover hidden pain points.', 'المقابلات النوعية تكشف نقاط الألم الخفية.'],
        ['leading', 'سؤال موحٍ بالإجابة', 'صياغة تدفع المجيب نحو رأي محدد مسبقاً', '⚠️', 'Eliminate leading questions from surveys.', 'أزل الأسئلة الموحية من الاستبيانات.'],
        ['saturated', 'تشبّع موضوعي', 'مرحلة لا تضيف فيها مقابلات جديدة أفكاراً جديدة', '✅', 'Themes stabilized once samples reached saturation.', 'استقرت المحاور عند بلوغ التشبع.'],
        ['subjective', 'ذاتي غير محض', 'يتأثر بخبرة الفرد وشعوره الشخصي', '👁️', 'Balance subjective impressions with hard logs.', 'وازن الانطباعات الذاتية بسجلات فعلية.'],
      ]],
      ['Longitudinal Studies & Cohort Effects', 'الدراسات الممتدة وتتبع المجموعات', 'متابعة نفس الفئة عبر سنوات لرصد التغير الحقيقي.', 'تمييز أثر العمر عن أثر الجيل.', [
        ['longitudinal', 'طولي / ممتد زمنياً', 'دراسة تتابع نفس المشاركين عبر فترة طويلة', '⏳', 'Longitudinal tracking reveals lasting habits.', 'التتبع الطولي يكشف العادات الراسخة.'],
        ['cohort', 'فوج / مجموعة متزامنة', 'أشخاص بدؤوا في نفس العام أو المرحلة', '👥', 'Compare the January cohort against June.', 'قارن فوج يناير بفوج يونيو.'],
        ['attrition', 'تسرّب المشاركين', 'تراجع عدد العينة بمرور الوقت', '📉', 'High attrition weakens long-term surveys.', 'التسرب المرتفع يضعف الدراسات الطويلة.'],
        ['trajectory', 'مسار التطور', 'اتجاه النمو أو التراجع عبر الزمن', '📈', 'Plot each learner’s retention trajectory.', 'ارسم مسار الاحتفاظ لكل متعلم.'],
      ]],
      ['Peer Review & Academic Rigor', 'التحكيم العلمي والرصانة البحثية', 'الرد الموضوعي على ملاحظات المحكمين وتنقيح الورقة.', 'صياغة رد مهذب وموثق لمراجع البحث.', [
        ['rigorous', 'صارم المنهجية', 'دقيق يلتزم بأعلى معايير الفحص', '🔬', 'Apply rigorous checks prior to submission.', 'طبّق فحوصات صارمة قبل التسليم.'],
        ['scrutiny', 'تمحيص دقيق', 'مراجعة متفحصة تكشف الثغرات الخفية', '🔎', 'Peer scrutiny filters out flawed methods.', 'تمحيص الأقران يستبعد المناهج المعيبة.'],
        ['rebut', 'يرد بحجة مضادة', 'تفنيد اعتراض المحكم بالبيانات لا بالجدل', '⚖️', 'Rebut critiques calmly with added tables.', 'رد على الانتقادات بهدوء مع جداول إضافية.'],
        ['revise', 'ينقح جذرياً', 'تعديل البنية والاستنتاج وفق الأدلة', '📝', 'Revise overbroad claims in section four.', 'نقّح الادعاءات المبالغ فيها في القسم الرابع.'],
      ]],
      ['Data Visualization & Honesty', 'التمثيل البصري للبيانات ونزاهة العرض', 'أخطاء المحاور المبتورة وكيفية قراءة المخطط بوعي.', 'انتقاد رسم بياني مضلل بمهارة.', [
        ['truncate', 'يبتر المحور', 'قص بداية المقياس لتضخيم الفروق البسيطة', '✂️', 'Truncated axes exaggerate minor fluctuations.', 'المحاور المبتورة تضخم التقلبات الطفيفة.'],
        ['proportion', 'نسبة وتناسب', 'علاقة الجزء بالكل بوضوح بصري سليم', '🥧', 'Keep chart proportions strictly honest.', 'حافظ على صدق نسب المخططات تماماً.'],
        ['aggregate', 'يُجمّع البيانات', 'دمج القراءات الفردية في مؤشر كلي', '📊', 'Aggregate scores mask individual outliers.', 'المتوسطات المجمعة تخفي القيم الشاذة.'],
        ['granular', 'تفصيلي دقيق', 'عرض على مستوى الوحدة الصغيرة لا الإجمالي فقط', '🔍', 'Granular metrics track each single lesson.', 'المقاييس الدقيقة تتابع كل درس مفرد.'],
      ]],
      ['Sampling Bias & Representativeness', 'تحيز العينة وتمثيل المجتمع', 'لماذا تفشل الاستطلاعات المعتمدة على المتطوعين فقط.', 'تصميم عينة عشوائية متوازنة.', [
        ['representative', 'ممثل للمجتمع', 'عينة تعكس تنوع الشرائح الحقيقية بدقة', '🌍', 'Ensure the sample remains widely representative.', 'تأكد من بقاء العينة ممثلة للجميع.'],
        ['selection', 'تحيز الانتقاء', 'ميل غير مقصود لجذب فئة واحدة فقط', '⚠️', 'Online polls suffer severe selection bias.', 'تعاني الاستطلاعات الإلكترونية من تحيز الانتقاء.'],
        ['stratified', 'عينة طبقية متوازنة', 'تقسيم المجتمع لفئات والاختيار من كل فئة', '📐', 'Stratified sampling covers every skill level.', 'العينة الطبقية تغطي كل المستويات.'],
        ['margin', 'هامش الخطأ', 'نطاق الدقة المتوقع لنتائج الاستطلاع', '📏', 'Always publish the survey margin of error.', 'انشر دائماً هامش خطأ الاستطلاع.'],
      ]],
      ['Literature Gaps & Research Questions', 'تحديد الفجوة البحثية وصياغة السؤال العلمي', 'الانتقال من موضوع عام إلى سؤال قابل للاختبار.', 'كتابة مقدمة بحثية تقنع القارئ بأهميتها.', [
        ['gap', 'فجوة معرفية', 'مساحة لم تدرسها الأبحاث السابقة بعمق', '🕳️', 'Identify an authentic gap in prior studies.', 'حدد فجوة حقيقية في الدراسات السابقة.'],
        ['feasible', 'قابل للبحث والقياس', 'سؤال يمكن الإجابة عنه ضمن الوقت والموارد', '✅', 'Narrow broad themes into feasible questions.', 'ضيّق الموضوعات الواسعة لأسئلة قابلة للبحث.'],
        ['scope', 'حدود الدراسة', 'الإطار الذي يشمله البحث وما يستثنيه', '🖼️', 'Clarify scope boundaries in paragraph two.', 'وضّح حدود النطاق في الفقرة الثانية.'],
        ['contribute', 'يضيف للمعرفة', 'تقديم زاوية أو حل جديد للبنية العلمية', '🌟', 'State how your paper contributes practically.', 'وضّح كيف تساهم ورقتك عملياً.'],
      ]],
      ['Open Science & Reproducibility', 'العلم المفتوح وقابلية إعادة الإنتاج', 'مشاركة الشفرة والبيانات الخام لتعزيز الثقة.', 'وصف أهمية التوثيق المنهجي للنتائج.', [
        ['reproducible', 'قابل لإعادة الإنتاج', 'يحصل باحث آخر على نفس النتيجة من نفس البيانات', '🔁', 'Reproducible methods guard scientific trust.', 'الطرق القابلة لإعادة الإنتاج تحمي الثقة.'],
        ['repository', 'مستودع بيانات مفتوح', 'منصة محفوظة تنشر المجموعات البحثية للعموم', '🗄️', 'Archive datasets in a public repository.', 'أرشف مجموعات البيانات في مستودع عام.'],
        ['transparency', 'شفافية علمية', 'كشف الخطوات السلبية والإيجابية دون إخفاء', '🔍', 'Report null results for full transparency.', 'أبلغ عن النتائج الصفرية لشفافية كاملة.'],
        ['protocol', 'بروتوكول التجربة', 'وثيقة مفصلة للخطوات المسجلة قبل البدء', '📜', 'Preregister the research protocol beforehand.', 'سجّل بروتوكول البحث مسبقاً.'],
      ]],
      ['Policy Translation of Evidence', 'تحويل نتائج الأبحاث إلى سياسات عامة', 'سد الفجوة بين المختبر وصانع القرار والمجتمع.', 'تقديم توصية سياساتية مختصرة ومقنعة.', [
        ['actionable', 'قابل للتطبيق العملي', 'توصية واضحة التنفيذ للجهات الميدانية', '🚀', 'Deliver actionable briefs to school leaders.', 'قدّم ملخصات عملية لقادة المدارس.'],
        ['feasibility', 'جدوى التطبيق', 'تقييم التكلفة والقبول المجتمعي قبل الإقرار', '⚖️', 'Assess budget feasibility before scaling pilots.', 'قيّم الجدوى المالية قبل توسيع التجربة.'],
        ['stakeholder', 'صاحب مصلحة', 'كل طرف يتأثر بالقرار أو يساهم فيه', '🤝', 'Consult parents as vital education stakeholders.', 'استشر الآباء كأصحاب مصلحة رئيسيين.'],
        ['evaluate', 'يقيّم الأثر لاحقاً', 'قياس نجاح السياسة بعد شهور من تنفيذها', '📈', 'Mandate follow-up audits to evaluate policies.', 'الزم بإجراء تدقيق لاحق لتقييم السياسات.'],
      ]],
    ],
  },
  {
    prefix: 'c1-systems',
    unitGroupAr: 'الأنظمة الاقتصادية والاجتماعية C1',
    emoji: '🏛️',
    items: [
      ['Monetary Policy & Central Banks', 'السياسة النقدية ودور البنوك المركزية', 'أثر أسعار الفائدة على القروض والادخار والأسعار.', 'فهم تقارير البنوك المركزية بوضوح.', [
        ['monetary', 'نقدي / مالي', 'متعلق بإدارة النقود والسيولة والفائدة', '🏦', 'Monetary policy cools rapid inflation slowly.', 'السياسة النقدية تهدئ التضخم السريع تدريجياً.'],
        ['liquidity', 'سيولة مالية', 'توفر النقد السريع في الأسواق والبنوك', '💧', 'Central banks protect banking liquidity.', 'تحمي البنوك المركزية سيولة المصارف.'],
        ['stimulus', 'تحفيز اقتصادي', 'إجراء مالي لتنشيط الإنفاق والنمو وقت الركود', '⚡', 'Targeted stimulus aids small workshops.', 'التحفيز الموجه يساعد الورش الصغيرة.'],
        ['stagnation', 'ركود اقتصادي', 'تباطؤ النمو وجمود الاستثمارات لفترة طويلة', '📉', 'Productivity gains prevent long stagnation.', 'مكاسب الإنتاجية تمنع الركود الطويل.'],
      ]],
      ['Labor Markets & Automation Shifts', 'أسواق العمل وتحولات الأتمتة', 'إعادة تدريب القوى العاملة وتغير المهارات المطلوبة.', 'تحليل مستقبل الوظائف بموضوعية.', [
        ['displacement', 'إحلال وظيفي', 'تغير الوظائف التقليدية بفعل التقنية الجديدة', '🔄', 'Training programs soften labor displacement.', 'برامج التدريب تخفف أثر الإحلال الوظيفي.'],
        ['reskill', 'إعادة التأهيل المهني', 'تعلم حرفة أو مسار وظيفي جديد بالكامل', '🎓', 'Mid-career grants help workers reskill.', 'تساعد المنح الموظفين على إعادة التأهيل.'],
        ['productivity', 'الإنتاجية', 'مقدار القيمة المضافة لكل ساعة عمل', '📈', 'Smart tools lift team productivity markedly.', 'الأدوات الذكية ترفع إنتاجية الفريق بوضوح.'],
        ['equitable', 'عادل ومتكافئ', 'توزيع الفرص والمكاسب بعدالة مجتمعية', '⚖️', 'Strive for equitable transitions across regions.', 'اسعَ لتحولات عادلة عبر مختلف المناطق.'],
      ]],
      ['Urban Mobility & Transit Equity', 'العدالة في النقل وتخطيط المواصلات', 'ترابط الأحياء الطرفية مع المراكز بأسعار ميسرة.', 'مقارنة الاستثمار في المترو مقابل الطرق السريعة.', [
        ['congestion', 'اختناق مروري', 'ازدحام كثيف يضيع الوقت والطاقة', '🚗', 'Reliable rail eases highway congestion.', 'السكك الحديدية الموثوقة تخفف ازدحام الطرق.'],
        ['equity', 'تكافؤ وعدالة', 'وصول الأحياء البعيدة لنفس جودة الخدمات', '⚖️', 'Transit equity links outer neighborhoods fairly.', 'عدالة النقل تربط الأحياء الخارجية بإنصاف.'],
        ['subsidy', 'دعم حكومي', 'تمويل عام يبقي تذاكر القطار في متناول الجميع', '🎫', 'Public subsidies keep bus fares low.', 'الدعم العام يبقي أسعار الحافلات منخفضة.'],
        ['intermodal', 'تكامل الوسائط', 'تبديل سلس بين الدراجة والحافلة والقطار', '🔄', 'Intermodal hubs speed daily commutes.', 'مراكز التكامل تسرّع التنقل اليومي.'],
      ]],
      ['Global Governance & Supply Resilience', 'الحوكمة العالمية ومرونة سلاسل التوريد', 'تنويع الموردين وتقليل الاعتماد على مصدر وحيد.', 'صياغة استراتيجية توريد متوازنة.', [
        ['concentrated', 'متركّز في جهة واحدة', 'اعتماد مفرط على منطقة أو مصنع وحيد', '⚠️', 'Over-concentrated sourcing creates fragile chains.', 'التركيز المفرط يخلق سلاسل هشة.'],
        ['diversify', 'ينوّع الموردين', 'التعاقد مع بدائل إقليمية لتفادي الانقطاع', '🌍', 'Manufacturers diversify suppliers across regions.', 'ينوع المصنعون الموردين عبر الأقاليم.'],
        ['buffer', 'مخزون أمان احتياطي', 'كمية إضافية تمتص الصدمات المفاجئة', '🛡️', 'Hold buffer stock for critical parts.', 'احتفظ بمخزون احتياطي للقطع الحرجة.'],
        ['tariff', 'تعرفة جمركية', 'رسم مفروض على البضائع العابرة للحدود', '📜', 'Sudden tariffs alter regional trade routes.', 'التعرفات المفاجئة تغير مسارات التجارة.'],
      ]],
      ['Demographic Shifts & Aging Societies', 'التحولات الديموغرافية وتغير الأعمار', 'أثر التركيبة السكانية على التعليم والرعاية والمعاشات.', 'مناقشة سياسات الأسرة والعمل المرن.', [
        ['demographic', 'تركيبة سكانية', 'توزيع السكان حسب العمر والتعليم والمنطقة', '👥', 'Demographic shifts reshape school planning.', 'التحولات الديموغرافية تعيد تشكيل تخطيط المدارس.'],
        ['longevity', 'طول متوسط العمر', 'تحسن الرعاية الذي يطيل سنوات النشاط الصحي', '🌱', 'Rising longevity invites lifelong learning.', 'زيادة متوسط العمر تدعو للتعلم مدى الحياة.'],
        ['pension', 'راتب تقاعدي', 'دخل مستقر بعد انتهاء سنوات العمل الرسمية', '🏦', 'Sound funds safeguard future pensions.', 'الصناديق الرشيدة تحمي معاشات المستقبل.'],
        ['dependency', 'نسبة الإعالة', 'توازن الفئة المنتجة مع غير العاملين', '⚖️', 'Care networks support balanced dependency ratios.', 'شبكات الرعاية تدعم توازن الإعالة.'],
      ]],
      ['Energy Transition & Industrial Policy', 'التحول الطاقي والسياسة الصناعية النظيفة', 'بناء شبكات حديثة وموازنة التكلفة الاجتماعية.', 'تحليل تحديات الانتقال نحو الطاقة النظيفة.', [
        ['decarbonize', 'يخفض الانبعاثات الكربونية', 'تقليل الاعتماد على الوقود الأحفوري تدريجياً', '♻️', 'Grid storage helps cities decarbonize transit.', 'تخزين الشبكة يساعد المدن على خفض الانبعاثات.'],
        ['retrofit', 'يحدّث المباني القديمة', 'تحسين العزل والطاقة في المنشآت القائمة', '🏢', 'Retrofitting offices slashes winter heating waste.', 'تحديث المكاتب يخفض هدر التدفئة شتاءً.'],
        ['viable', 'قابل للاستمرار والجدوى', 'حل ناضج تقنياً ومقبول التكلفة الآن', '✅', 'Solar storage became commercially viable.', 'أصبح تخزين الطاقة الشمسية مجدياً تجارياً.'],
        ['phaseout', 'إنهاء تدريجي منظم', 'جدول زمني واقعي لاستبدال التقنية الأقدم', '⏳', 'Plan an orderly phaseout of noisy generators.', 'خطط لإنهاء منظم للمولدات المزعجة.'],
      ]],
      ['Public Education Equity & Funding', 'عدالة تمويل التعليم العام وجودته', 'تقليص الفجوة الرقمية ودعم المعلمين في المناطق النائية.', 'الدفاع عن الاستثمار طويل المدى في التعليم.', [
        ['disparity', 'تفاوت / فجوة', 'اختلاف غير عادل في الفرص والموارد بين المناطق', '⚖️', 'Bridge learning disparities with shared libraries.', 'جسّر التفاوت التعليمي بمكتبات مشتركة.'],
        ['endowment', 'وقف / صندوق دعم مستدام', 'رأس مال مستثمر يموّل المنح والمدارس سنوياً', '🏛️', 'Alumni endowments fund rural scholarships.', 'تموّل الأوقاف التعليمية منح القرى.'],
        ['retention', 'استبقاء الكفاءات', 'حفاظ المدارس على المعلمين ذوي الخبرة', '🎓', 'Fair pay strengthens teacher retention.', 'الأجر العادل يعزز بقاء المعلمين.'],
        ['catalyst', 'محفز للتطور', 'عامل يسرّع الحراك الاجتماعي والمعرفي', '🚀', 'Public schooling acts as an upward catalyst.', 'يعمل التعليم العام كمحفز للارتقاء.'],
      ]],
      ['Tradeoffs in Regulation vs Innovation', 'الموازنة بين التنظيم القانوني والابتكار', 'حماية السلامة دون خنق المبادرات الناشئة.', 'تحليل نموذج البيئة التجريبية التنظيمية.', [
        ['oversight', 'إشراف ورقابة', 'متابعة حكومية تضمن الالتزام بمعايير السلامة', '🔎', 'Balanced oversight builds consumer trust.', 'الإشراف المتوازن يبني ثقة المستهلك.'],
        ['stifle', 'يخنق الإبداع', 'إجراءات معقدة تعرقل التجربة والمبادرة', '🚧', 'Excessive paperwork can stifle startups.', 'الأوراق المفرطة قد تخنق الشركات الناشئة.'],
        ['sandbox', 'بيئة اختبار تنظيمية', 'إطار مرن لتجربة أفكار جديدة تحت المراقبة', '🧪', 'Regulatory sandboxes test fintech tools safely.', 'تختبر البيئات التنظيمية الأدوات المالية بأمان.'],
        ['safeguard', 'ضمانة وقائية', 'بند يحمي المستخدمين من الأضرار المحتملة', '🛡️', 'Embed privacy safeguards from day one.', 'ادمج ضمانات الخصوصية منذ اليوم الأول.'],
      ]],
      ['Media Ownership & Public Sphere', 'ملكية الإعلام والمجال العام المتنوع', 'أهمية تعدد الأصوات واستقلال غرف الأخبار.', 'قراءة أخبارك من منصات متنوعة.', [
        ['pluralism', 'تعددية إعلامية', 'تواجد أصوات ووجهات نظر متنوعة ومستقلة', '🗞️', 'Healthy democracies depend on media pluralism.', 'تعتمد المجتمعات الواعية على التعددية الإعلامية.'],
        ['monopoly', 'احتكار', 'سيطرة جهة واحدة على سوق أو منصة إعلامية', '⚠️', 'Prevent information monopolies through competition.', 'امنع احتكار المعلومات عبر المنافسة.'],
        ['editorial', 'تحريري مستقل', 'قرار صحفي مبني على الصدق لا الممول', '✒️', 'Guard editorial independence strictly.', 'احمِ الاستقلال التحريري بصرامة.'],
        ['discourse', 'حوار عام', 'النقاش المجتمعي حول الأولويات والقيم', '💬', 'Constructive discourse lifts civic awareness.', 'الحوار البناء يرفع الوعي المدني.'],
      ]],
      ['Institutional Trust & Accountability', 'الثقة بالمؤسسات والمساءلة الشفافة', 'كيف تُبنى الثقة عبر الوفاء بالوعود والوضوح عند الأخطاء.', 'تلخيص شروط الحوكمة الرشيدة.', [
        ['accountability', 'مساءلة', 'تحمل المسؤولية وتقديم كشف واضح للجمهور', '📋', 'Public accountability earns steady respect.', 'المساءلة العلنية تكسب احتراماً دائماً.'],
        ['credibility', 'مصداقية', 'تراكم الصدق عبر الأفعال لا الشعارات', '✅', 'Consistent delivery builds institutional credibility.', 'الإنجاز المستمر يبني المصداقية.'],
        ['erode', 'يتآكل تدريجياً', 'تراجع الثقة ببطء نتيجة تكرار التقصير', '📉', 'Hidden fees quickly erode user trust.', 'الرسوم الخفية تؤكل ثقة المستخدم سريعاً.'],
        ['stewardship', 'أمانة المسؤولية', 'إدارة الشأن العام بروح الخدمة لا الاستئثار', '🏛️', 'Fair stewardship serves generations ahead.', 'الإدارة الأمينة تخدم الأجيال القادمة.'],
      ]],
    ],
  },
  {
    prefix: 'c1-phil',
    unitGroupAr: 'الفلسفة والتفكير النقدي C1',
    emoji: '🏛️',
    items: [
      ['Moral Frameworks: Duty vs Consequence', 'الأطر الأخلاقية: الواجب مقابل العواقب', 'مقارنة المبدأ الثابت بنتيجة الفعل وتأثيره في القرارات.', 'تحليل موقف أخلاقي من زاويتين.', [
        ['principle', 'مبدأ أخلاقي', 'قاعدة أساسية تحكم الصواب بصرف النظر عن المنفعة', '🧭', 'Stand firm on core fairness principles.', 'اثبت على مبادئ العدالة الأساسية.'],
        ['consequence', 'عاقبة / أثر مترتب', 'النتيجة العملية التي تصيب الناس من قرار ما', '🌊', 'Weigh unintended consequences carefully.', 'زن العواقب غير المقصودة بعناية.'],
        ['dilemma', 'معضلة أخلاقية', 'اختيار صعب تتعارض فيه قيمتان نبيلتان', '⚖️', 'Clinicians navigate delicate ethical dilemmas.', 'يتعامل الأطباء مع معضلات أخلاقية دقيقة.'],
        ['universal', 'عالمي شامل', 'مبدأ يصلح تطبيقه قاعدة عامة للجميع', '🌍', 'Seek rules fit to become universal standards.', 'ابحث عن قواعد تصلح معايير شاملة.'],
      ]],
      ['Skepticism & Limits of Certainty', 'الشك المنهجي وحدود اليقين البشري', 'التمييز بين التشكيك البنّاء والإنكار العدمي.', 'التعامل الحكيم مع المعرفة المتجددة.', [
        ['certainty', 'يقين تام', 'ثقة مطلقة خالية من أي احتمال خطأ', '💎', 'Treat forecasts with caution rather than certainty.', 'تعامل مع التوقعات بحذر لا بيقين مطلق.'],
        ['humility', 'تواضع معرفي', 'الاعتراف بأن معرفتنا قابلة للتصحيح والتوسع', '🌱', 'Intellectual humility invites lifelong learning.', 'التواضع المعرفي يدعو للتعلم المستمر.'],
        ['dogma', 'جمود فكري', 'فكرة تُقبل دون فحص أو قبول لمراجعة الأدلة', '🪨', 'Question inherited dogma respectfully.', 'افحص المسلّمات الجامدة باحترام ومنهجية.'],
        ['revise', 'يراجع قناعاته', 'تحديث الرأي عندما تظهر أدلة أوضح', '🔄', 'Wise minds revise conclusions upon new evidence.', 'العقول الحكيمة تراجع استنتاجاتها عند توفر الأدلة.'],
      ]],
      ['Aesthetics, Beauty & Meaning', 'علم الجمال والمعنى في الفنون', 'لماذا تؤثر الموسيقى والعمارة والأدب في النفس.', 'التعبير الفلسفي عن تجربة جمالية.', [
        ['aesthetic', 'جمالي', 'مرتبط بتذوق الجمال والتناسق الفني', '🎨', 'Minimalist spaces cultivate calm aesthetic order.', 'المساحات البسيطة تزرع نظاماً جمالياً هادئاً.'],
        ['transcend', 'يتجاوز الحدود', 'يرتفع فوق المألوف أو الفوارق الزمانية', '✨', 'Great poetry can transcend language barriers.', 'الشعر العظيم يتجاوز حواجز اللغة.'],
        ['harmony', 'انسجام وتناغم', 'تآلف العناصر معاً بجمال متوازن', '🎶', 'True beauty lies in quiet proportion and harmony.', 'يكمن الجمال في التناسب والانسجام الهادئ.'],
        ['evoke', 'يستحضر شعوراً', 'إيقاظ ذكرى أو عاطفة عميقة عبر صورة أو نغمة', '💭', 'Old lanes evoke gentle childhood wonder.', 'الأزقة القديمة تستحضر دهشة الطفولة.'],
      ]],
      ['Language, Thought & Perception', 'اللغة والفكر وكيف نصوغ العالم', 'كيف تمنح المفردات الجديدة دقة في وصف المشاعر والأفكار.', 'ربط تعلم اللغة بتوسيع آفاق الوعي.', [
        ['conception', 'تصور ذهني', 'الفكرة المجردة التي نبنيها حول مفهوم ما', '🧠', 'New words sharpen our conception of nuance.', 'الكلمات الجديدة تشحذ تصورنا للدقة.'],
        ['articulate', 'يُبلور الفكرة', 'تحويل شعور غامض إلى عبارة محددة مفهومة', '✒️', 'Naming feelings helps articulate hidden needs.', 'تسمية المشاعر تساعد على بلورة الاحتياجات.'],
        ['metaphor', 'استعارة لغوية', 'وصف فكرة مجردة عبر صورة حسية معبرة', '🌉', 'Time is money is a pervasive metaphor.', 'الوقت مال استعارة واسعة الانتشار.'],
        ['shape', 'يشكّل الإدراك', 'التأثير اللطيف في زاوية انتباهنا للأشياء', '👁️', 'Habitual framing shapes daily attention.', 'الصياغة المعتادة تشكل انتباهنا اليومي.'],
      ]],
      ['Freedom, Responsibility & Choice', 'الحرية والمسؤولية الفردية', 'الربط بين القدرة على الاختيار وتحمل أثره.', 'الكتابة بأسلوب تأملي ناضج.', [
        ['agency', 'فاعلية وقدرة على الاختيار', 'إحساس المرء بقدرته على المبادرة والتأثير', '🧭', 'Practical habits restore personal agency.', 'العادات العملية تعيد للشخص فاعليته.'],
        ['deliberate', 'متأنٍ ومدروس', 'اختيار واعٍ بعد تفكير لا رد فعل آلي', '🤔', 'Make deliberate commitments you can honor.', 'اتخذ التزامات مدروسة تقدر على الوفاء بها.'],
        ['constraint', 'قيد واقعي', 'حدود الوقت أو الموارد التي نتحرك داخلها', '🚧', 'Creativity thrives inside thoughtful constraints.', 'يزدهر الإبداع داخل القيود المدروسة.'],
        ['accountable', 'يتحمل تبعات خياره', 'مواجهة النتائج بشجاعة ونزاهة', '⚖️', 'Freedom remains incomplete without accountability.', 'تبقى الحرية ناقصة دون تحمل المسؤولية.'],
      ]],
      ['Empathy Across Differences', 'التعاطف العميق وتجاوز الأحكام المسبقة', 'الإنصات الوجودي لفهم تجربة إنسان مختلف عنك.', 'ممارسة الإنصات التأملي في الحوار.', [
        ['compassion', 'رحمة وتآزر', 'تعاطف عملي يدفعه الرغبة في تخفيف الألم', '❤️', 'Lead disagreements with patience and compassion.', 'قد الخلافات بصبر ورحمة.'],
        ['prejudice', 'حكم مسبق', 'انطباع جاهز غير مبني على معرفة حقيقية', '🚫', 'Travel slowly dissolves quiet prejudice.', 'السفر يذيب الأحكام المسبقة ببطء.'],
        ['reconcile', 'يوفّق ويصالح', 'تقريب وجهتي نظر متباعدتين بصدق', '🕊️', 'Dialogue helps reconcile competing traditions.', 'الحوار يساعد على التوفيق بين التقاليد.'],
        ['dignity', 'كرامة إنسانية', 'قيمة أصيلة يستحقها كل إنسان دون شرط', '🌟', 'Speak in ways that honor human dignity.', 'تحدث بما يصون كرامة الإنسان.'],
      ]],
      ['Progress, Heritage & Continuity', 'التقدم التكنولوجي والحفاظ على الهوية', 'هل التحديث يعني محو التراث أم البناء عليه؟', 'صياغة مقالة متوازنة حول الحداثة والأصالة.', [
        ['continuity', 'استمرارية حضارية', 'اتصال الحاضر بالجذور الثقافية دون انقطاع', '🔗', 'Cities thrive by balancing innovation and continuity.', 'تزدهر المدن بموازنة الابتكار والاستمرارية.'],
        ['preserve', 'يصون الجوهر', 'حماية القيم والأصول الثابتة أثناء التطور', '🏛️', 'Preserve oral stories while digitizing archives.', 'صُن القصص الشفهية أثناء رقمنة الأرشيف.'],
        ['obsolete', 'عفا عليه الزمن', 'أداة أو طريقة استبدلت بأخرى أكفأ', '🕰️', 'Tools turn obsolete faster than wisdom.', 'تتقادم الأدوات أسرع من الحكمة.'],
        ['synthesis', 'توليف متوازن', 'جمع محاسن القديم والحديث في صيغة حية', '✨', 'Aim for a living synthesis of old and new.', 'اسعَ لتوليف حي بين الأصالة والحداثة.'],
      ]],
      ['Nature of Excellence & Craft', 'فلسفة الإتقان والصنعة المخلصة', 'العمل الصبور في التفاصيل التي قد لا يراها الجميع.', 'كتابة تأمل حول قيمة الإتقان في عصر السرعة.', [
        ['craftsmanship', 'إتقان الصنعة', 'عناية مخلصة بالتفاصيل الدقيقة للعمل', '🛠️', 'Quiet craftsmanship distinguishes enduring work.', 'الإتقان الهادئ يميز الأعمال الخالدة.'],
        ['mediocrity', 'الرضا بالدون', 'القبول بنتيجة متوسطة سريعة بلا تجويد', '📉', 'Haste often breeds careless mediocrity.', 'العجلة غالباً ما تنتج عملاً متوسطاً مهملاً.'],
        ['refinement', 'صقل وتهذيب', 'تحسين مستمر هادئ حتى يبلغ العمل صفاءه', '💎', 'Years of quiet refinement show clearly.', 'تظهر سنوات الصقل الهادئ بوضوح.'],
        ['devotion', 'تفانٍ هادئ', 'إخلاص مستمر لمهنة أو علم تحبه', '🌟', 'Mastery reflects steady devotion over time.', 'يعكس الإتقان تفانياً ثابتاً عبر الزمن.'],
      ]],
      ['Silence, Attention & Reflection', 'قيمة الانتباه والتأمل في عصر الضجيج', 'حماية الوعي من التشتت اللحظي والعودة للقراءة العميقة.', 'تنظيم بيئة قراءة متأملة.', [
        ['contemplate', 'يتأمل بعمق', 'التفكير الهادئ المتروي في معنى كبير', '🧘', 'Set aside quiet evenings to contemplate ideas.', 'خصص أمسيات هادئة لتأمل الأفكار.'],
        ['fleeting', 'عابر وسريع الزوال', 'ينتهي أثره في ثوانٍ كمنشور عابر', '💨', 'Replace fleeting feeds with enduring books.', 'استبدل التصفح العابر بكتب باقية.'],
        ['attentiveness', 'حضور ذهني كامل', 'توجيه كل الحواس لما بين يديك الآن', '🎯', 'Deep reading trains rare attentiveness.', 'القراءة العميقة تدرب حضوراً ذهنياً نادراً.'],
        ['solitude', 'خلوة مثمرة', 'وقت هادئ منفرد يصفّي الذهن للإبداع', '🌿', 'Thoughtful solitude refreshes weary minds.', 'الخلوة المثمرة تنعش العقول المنهكة.'],
      ]],
      ['Defining Purpose & Contribution', 'صياغة المعنى الشخصي والمساهمة النافعة', 'ربط مهاراتك باحتياجات الناس من حولك.', 'كتابة بيان رسالة شخصية بالإنجليزية.', [
        ['fulfillment', 'رضا وامتلاء معنوي', 'طمأنينة نابعة من عمل نافع ذي قيمة', '💛', 'Service brings deeper fulfillment than applause.', 'العطاء يجلب امتلاءً أعمق من التصفيق.'],
        ['endeavor', 'مسعى جاد', 'مشروع إنساني أو علمي تبذل فيه جهدك', '🚀', 'Direct energy toward an enduring endeavor.', 'وجّه طاقتك نحو مسعى باقٍ.'],
        ['legacy', 'أثر باقٍ', 'النفع الذي يستمر بعد رحيلك أو تخرجك', '🌳', 'Shared knowledge creates a noble legacy.', 'العلم المشترك يصنع أثراً نبيلاً.'],
        ['coherent', 'متسق القيم', 'انسجام أقوالك وأولوياتك اليومية معاً', '🧭', 'Live a coherent life guided by purpose.', 'عش حياة متسقة القيم تقودها الغاية.'],
      ]],
    ],
  },
  {
    prefix: 'c1-idiom',
    unitGroupAr: 'التعبيرات الاصطلاحية الرفيعة C1',
    emoji: '💬',
    items: [
      ['Diplomatic Metaphors in Action', 'الاستعارات الدبلوماسية والسياسية', 'فهم عبارات مثل bridge the divide وwalk a tightrope.', 'قراءة التحليلات الدولية بسلاسة.', [
        ['tightrope', 'سير دقيق على حبل مشدود', 'موازنة دقيقة بين مصالح متضادة', '⚖️', 'Negotiators walked a tightrope on pricing.', 'سار المفاوضون بحذر شديد في التسعير.'],
        ['common', 'أرضية مشتركة', 'نقاط اتفاق يبدأ منها الطرفان الحوار', '🤝', 'Leaders found common ground by noon.', 'وجد القادة أرضية مشتركة بحلول الظهر.'],
        ['stalemate', 'جمود وتكافؤ عائق', 'توقف المفاوضات دون تقدم لأي طرف', '♟️', 'Fresh mediation ended a month-long stalemate.', 'أنهت الوساطة الجديدة جموداً استمر شهراً.'],
        ['watershed', 'نقطة تحول تاريخية', 'لحظة فاصلة تغير ما بعدها تماماً', '🌊', 'The agreement marked a watershed moment.', 'مثّل الاتفاق لحظة تحول فاصلة.'],
      ]],
      ['Precision Idioms for Problem Solving', 'تعبيرات حل المشكلات المستعصية', 'استخدام get to the root وnip in the bud وiron out.', 'التحدث بطلاقة في اجتماعات المشاريع.', [
        ['root', 'أصل وجذر المشكلة', 'السبب الحقيقي الكامن خلف الأعراض', '🌱', 'Get to the root cause before patching.', 'صل لجذر المشكلة قبل الترقيع.'],
        ['bud', 'يوأد في مهده', 'معالجة خلل صغير قبل أن يكبر ويتفاقم', '✂️', 'Nip scope creep in the bud early.', 'أوقف تمدد النطاق في مهده مبكراً.'],
        ['stopgap', 'حل مؤقت إسعافي', 'معالجة عاجلة ريثما يجهز الحل الدائم', '🩹', 'Treat spreadsheets as a brief stopgap only.', 'تعامل مع الجداول كحل مؤقت فقط.'],
        ['overhaul', 'إصلاح شامل من الجذور', 'إعادة بناء النظام بعمق لا تعديل سطحي', '🔧', 'Outdated portals require a clean overhaul.', 'تحتاج البوابات القديمة لإصلاح شامل.'],
      ]],
      ['Subtle Collocations with Mind & Thought', 'تلازمات التفكير والذاكرة C1', 'استخدام bear in mind وcross one’s mind وslip one’s mind.', 'التعبير الطبيعي عن الانتباه والتذكر.', [
        ['bear', 'يضع في الحسبان', 'استحضار نقطة مهمة أثناء التخطيط', '🧠', 'Bear learner fatigue in mind daily.', 'ضع إرهاق المتعلم في الحسبان يومياً.'],
        ['slip', 'يسقط سهواً من البال', 'نسيان أمر غير مقصود لضغط الانشغال', '💭', 'The follow-up date slipped my mind.', 'سقط موعد المتابعة من بالي سهواً.'],
        ['second', 'يعيد التفكير بتروٍ', 'مراجعة قرار قبل الإقدام النهائي', '🤔', 'Have second thoughts before signing hastily.', 'فكر مجدداً قبل التوقيع على عجل.'],
        ['frame', 'مزاج وذهنية صافية', 'الحالة النفسية التي تستقبل بها العمل', '☀️', 'Arrive in a calm frame of mind.', 'احضر بصفاء ذهني هادئ.'],
      ]],
      ['Business & Strategy Idioms', 'تعبيرات الاستراتيجية والأعمال', 'فهم level playing field وraise the bar وlong haul.', 'استيعاب المقالات الاقتصادية دون تعثر.', [
        ['bar', 'يرفع سقف المعايير', 'تقديم مستوى جودة يفوق المألوف', '🏆', 'Every update aims to raise the bar.', 'كل تحديث يهدف لرفع سقف الجودة.'],
        ['haul', 'المدى الطويل', 'الاستمرار الصبور على سنوات لا أسابيع', '🚂', 'True fluency is built for the long haul.', 'الطلاقة الحقيقية تُبنى للمدى الطويل.'],
        ['field', 'ساحة متكافئة الفرص', 'قواعد عادلة تطبق على جميع المنافسين', '⚖️', 'Open scholarships level the playing field.', 'المنح المفتوحة تحقق تكافؤ الفرص.'],
        ['cornerstone', 'حجر الأساس', 'العنصر الأهم الذي يقوم عليه البناء', '🧱', 'Daily listening is the cornerstone of recall.', 'الاستماع اليومي حجر أساس التذكر.'],
      ]],
      ['Nuanced Adjectives of Character', 'صفات الشخصية الدقيقة في C1', 'التمييز بين resilient وtenacious وpragmatic وscrupulous.', 'وصف القيادات والشخصيات بدقة عالية.', [
        ['pragmatic', 'عملي واقعي', 'يركز على ما ينجح فعلياً لا النظريات المجردة', '🛠️', 'Adopt a pragmatic ten-minute daily plan.', 'اعتمد خطة عملية واقعية لعشر دقائق.'],
        ['scrupulous', 'دقيق الضمير والمراقبة', 'يهتم بالتفاصيل والأمانة بأقصى درجاتها', '🔍', 'Keep scrupulous records of every citation.', 'احتفظ بسجلات شديدة الدقة لكل اقتباس.'],
        ['tenacious', 'عنيد ومثابر في الحق', 'يتمسك بالهدف ولا يستسلم أمام العقبات', '💪', 'Tenacious learners master tough pronunciation.', 'المتعلمون المثابرون يتقنون النطق الصعب.'],
        ['magnanimous', 'شهم ومتسامح عند القدرة', 'كريم النفس يتجاوز الإساءات بصدر رحب', '🌟', 'Be magnanimous in victory and debate.', 'كن كريماً ومتسامحاً عند النجاح والنقاش.'],
      ]],
      ['Expressions of Precision & Timing', 'عبارات الدقة والتوقيت المثالي', 'استخدام in the nick of time وright on cue وby leaps and bounds.', 'إغناء السرد القصصي والمحادثة.', [
        ['leaps', 'قفزات سريعة متسارعة', 'تقدم واضح ومضاعف خلال فترة وجيزة', '🚀', 'Her vocabulary grew by leaps and bounds.', 'نمت مفرداتها بقفزات متسارعة.'],
        ['nick', 'في اللحظة الحاسمة الأخيرة', 'الوصول قبيل فوات الأوان بثوانٍ', '⏱️', 'Backups saved the draft in the nick of time.', 'أنقذت النسخ الاحتياطية المسودة في اللحظة الحاسمة.'],
        ['clockwork', 'بدقة الساعة المنضبطة', 'سير الإجراءات بانتظام تام بلا أخطاء', '⚙️', 'Logistics ran like smooth clockwork.', 'سارت اللوجستيات بدقة الساعة.'],
        ['ahead', 'سابق لعصره ووقته', 'رؤية متقدمة تسبق المألوف', '🧭', 'Those library tools were years ahead.', 'كانت أدوات المكتبة سابقة لعصرها.'],
      ]],
      ['Verbs of Change & Transformation', 'أفعال التغير والتحول الجذري C1', 'التمييز بين evolve وreshape وgalvanize وerode.', 'تجنب تكرار change في المقالات الطويلة.', [
        ['evolve', 'يتطور تدريجياً', 'تغير متدرج عبر الزمن نحو نضج أعلى', '🌱', 'Language naturally evolves across generations.', 'تتطور اللغة طبيعياً عبر الأجيال.'],
        ['galvanize', 'يشحذ الهمم ويدفع للعمل', 'تحريك المجموعة بحماس قوي نحو هدف', '⚡', 'A clear vision can galvanize volunteers.', 'الرؤية الواضحة تشحذ همم المتطوعين.'],
        ['reshape', 'يعيد تشكيل البنية', 'تغيير جوهري في ترتيب النظام وشكله', '🔄', 'Mobile audio reshaped daily commuting habits.', 'أعاد الصوت المحمول تشكيل عادات التنقل.'],
        ['dwindle', 'يتضاءل تدريجياً', 'انخفاض مستمر حتى يقترب من النفاد', '📉', 'Excuses dwindle once routines take hold.', 'تتضاءل الأعذار ما إن تترسخ العادات.'],
      ]],
      ['Formal Expressions for Agreement & Doubt', 'تعابير الموافقة الرفيعة والشك المهذب', 'استخدام wholeheartedly وreservations وtake issue with.', 'إبداء التحفظ الراقي في المحاضر الرسمية.', [
        ['wholeheartedly', 'من صميم القلب وبالتأييد التام', 'موافقة صادقة كاملة لا يشوبها تردد', '💛', 'I wholeheartedly endorse your reading plan.', 'أؤيد خطة القراءة الخاصة بك تأييداً تاماً.'],
        ['reservations', 'تحفظات مدروسة', 'مخاوف محددة تمنع الموافقة غير المشروطة', '🤔', 'I have minor reservations about budget timing.', 'لدي تحفظات طفيفة حول توقيت الميزانية.'],
        ['endorse', 'يزكي ويعتمد علناً', 'إعلان الدعم الرسمي لفكرة أو مرشح', '✅', 'Faculty endorsed the revised syllabus.', 'اعتمدت الهيئة المنهج المنقّح.'],
        ['caveat', 'تنبيه واستدراك شرطي', 'شرط مهم يجب فهمه مع الخبر الجيد', '📌', 'One caveat applies to seasonal discounts.', 'ينطبق تنبيه واحد على الخصومات الموسمية.'],
      ]],
      ['Visual & Spatial Metaphors', 'الاستعارات المكانية في التعبير الإنجليزي', 'فهم uncharted waters وhorizon وsilver lining.', 'تطعيم خطبك بجمل بليغة سهلة الفهم.', [
        ['uncharted', 'مجهول غير مسبوق', 'مجال جديد لا توجد له خرائط أو تجارب سابقة', '🧭', 'Teams navigated uncharted remote workflows.', 'تبحرت الفرق في مسارات عمل غير مسبوقة.'],
        ['lining', 'جانب مشرق خفي', 'فائدة غير متوقعة وسط ظرف صعب', '🌤️', 'Every setback holds a silver lining.', 'كل عقبة تحمل جانباً مشرقاً خفياً.'],
        ['beacon', 'منارة هادية', 'نموذج مضيء يُقتدى به وسط التحديات', '🗼', 'Open libraries shine as beacons of hope.', 'المكتبات المفتوحة تسطع كمنارات أمل.'],
        ['horizon', 'أفق قريب', 'مرحلة جديدة تلوح بوادرها في المستقبل', '🌅', 'New bilingual opportunities sit on the horizon.', 'فرص جديدة ثنائية اللغة تلوح في الأفق.'],
      ]],
      ['Register Switching: Boardroom to Cafe', 'المرونة بين الرسمي والودي بسلاسة C1', 'كيف تعبّر عن نفس الفكرة بثلاث درجات رسمية مختلفة.', 'اختيار المفردات الملائمة للموقف بدقة.', [
        ['register', 'مستوى الرسمية اللغوي', 'تدرج الأسلوب بين الأكاديمي والمهني والودي', '🎭', 'Adapt register smoothly to each setting.', 'كيّف مستوى الرسمية بسلاسة مع كل موقف.'],
        ['colloquial', 'دارج محكي لطيف', 'عبارات مألوفة في الحديث اليومي غير الرسمي', '☕', 'Colloquial greetings warm casual conversations.', 'التحيات الودية تدفئ الحوارات غير الرسمية.'],
        ['elevated', 'رصين رفيع المستوى', 'أسلوب مهذب وموزون للمحافل والكتابات الجادة', '🎩', 'Choose elevated prose for formal speeches.', 'اختر نثراً رصيناً للخطب الرسمية.'],
        ['seamlessly', 'بانسيابية تامة', 'انتقال سلس لا يشعر السامع بتكلفه', '🌊', 'Switch seamlessly between email and chat.', 'انتقل بانسيابية بين البريد والدردشة.'],
      ]],
    ],
  },
];

export const C1_PART1_SPECS: CompactLessonSpec[] = C1_PART1_GROUPS.flatMap((grp, grpIdx) =>
  grp.items.map((item, idx) => ({
    id: grpIdx === 0 && idx === 0 ? 'discourse' : `${grp.prefix}-${String(idx + 1).padStart(2, '0')}`,
    title: item[0],
    titleAr: item[1],
    descriptionAr: item[2],
    objectiveAr: item[3],
    unitGroupAr: grp.unitGroupAr,
    emoji: grp.emoji,
    words: item[4],
  })),
);

export const C1_TOPICS_PART1 = hydrateLevelLessons('C1', C1_PART1_SPECS);
