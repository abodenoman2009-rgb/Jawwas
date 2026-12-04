import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const C2_PART1_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'c2-rhetoric',
    unitGroupAr: 'البلاغة والإقناع الرفيع C2',
    emoji: '🎓',
    items: [
      ['Rhetoric & Eloquence', 'البلاغة وفصاحة البيان', 'صياغة الخطاب المؤثر الذي يجمع وضوح الحجة وجمال اللفظ.', 'تذوق البلاغة المتزنة وتوظيفها في الخطابة.', [
        ['eloquent', 'بليغ ومؤثر', 'قادر على التعبير الفصيح المقنع بيسر وجمال', '🎙️', 'An eloquent speech inspires patient action.', 'الخطاب البليغ يلهم عملاً صبوراً.', '/ˈeləkwənt/'],
        ['persuasion', 'فن الإقناع', 'توجيه القناعة عبر الدليل والأخلاق والوجدان', '⚖️', 'Balanced persuasion honors listener intelligence.', 'الإقناع المتوازن يحترم ذكاء المستمع.'],
        ['cadence', 'جرس وإيقاع الخطاب', 'توازن الفواصل والنبرات الصوتية في الجملة', '🎵', 'Measured cadence anchors memorable speeches.', 'الإيقاع الموزون يرسّخ الخطب الخالدة.'],
        ['cogent', 'دامغ ومتماسك الحجة', 'واضح الإقناع متسلسل المقدمات والنتائج', '💎', 'Deliver a cogent defense of open libraries.', 'قدّم دفاعاً متماسكاً عن المكتبات المفتوحة.'],
      ]],
      ['Ethos, Pathos & Logos Harmonized', 'توازن المصداقية والعاطفة والمنطق', 'المزج الدقيق بين ثقة المتحدث ودقة البرهان ودفء القصة.', 'تحليل خطبة تاريخية كبرى.', [
        ['credibility', 'سلطة أخلاقية موثوقة', 'المصداقية التي تجعل المستمع يأمن للناصح', '🏛️', 'Restraint strengthens a speaker’s credibility.', 'الرصانة تقوي مصداقية المتحدث.'],
        ['syllogism', 'قياس منطقي', 'بناء استدلال مترابط من مقدمتين ونتيجة', '📐', 'Check every implicit syllogism for gaps.', 'افحص كل قياس ضمني بحثاً عن ثغرات.'],
        ['poignancy', 'عمق وجداني مؤثر', 'شعور صادق يلامس القلوب دون افتعال مبالغ', '💛', 'True poignancy arises from quiet truth.', 'ينبع التأثير العميق من الصدق الهادئ.'],
        ['panache', 'أناقة وجرأة أسلوبية', 'تألق واثق في الأداء يلفت الانتباه برقي', '✨', 'Handle tough questions with calm panache.', 'تلقَّ الأسئلة الصعبة بأناقة هادئة.'],
      ]],
      ['Antithesis, Chiasmus & Balance', 'الطباق والتقابل التركيبي في البلاغة', 'تشكيل جمل متناظرة تبقى عالقة في الأذهان لسنوات.', 'صياغة جملة ختامية بليغة لخطاب.', [
        ['antithesis', 'مقابلة وطباق معنوي', 'جمع معنيين متقابلين في بنية متوازنة', '⚖️', 'Antithesis clarifies urgent strategic choices.', 'المقابلة توضح الخيارات الاستراتيجية العاجلة.'],
        ['symmetry', 'تناظر وتوازن لفظي', 'تطابق إيقاعي بين شطري الجملة', '🏛️', 'Prose symmetry deepens conceptual contrast.', 'التناظر النثري يعمّق التباين الفكري.'],
        ['aphorism', 'حكمة موجزة بليغة', 'عبارة قصيرة تختزل مبدأ إنسانياً عميقاً', '💎', 'Great teachers distill lessons into aphorisms.', 'يقطّر المعلمون الدروس في حكم موجزة.'],
        ['terse', 'مقتضب محكم', 'إيجاز شديد خالٍ من الترهل والحشو', '✂️', 'A terse verdict settled the committee debate.', 'حسم حكم مقتضب نقاش اللجنة.'],
      ]],
      ['Oratorical Pauses & Silence', 'بلاغة الصمت والوقفة المسرحية', 'كيف يصنع التوقف لثانيتين أثراً أقوى من عشرات الصفات.', 'ضبط سرعة الإلقاء أمام لجان التحكيم.', [
        ['gravitas', 'وقار وهيبة متزنة', 'حضور هادئ يفرض الإنصات دون رفع الصوت', '🎙️', 'Unrushed pacing confers instant gravitas.', 'التمهل في الإيقاع يمنح وقاراً فورياً.'],
        ['inflection', 'تلون النبرة الصوتية', 'تغيير طبقة الصوت لإبراز التحول المعنوي', '🎶', 'Subtle inflection signals ironic understatement.', 'التغير اللطيف في النبرة يوضح التلميح.'],
        ['cadence', 'نسق إلقائي', 'تنظيم الشهيق والوقفات بين الفقرات', '🌬️', 'Conscious cadence keeps rooms attentive.', 'النسق الواعي يبقي القاعات منصتة.'],
        ['extemporize', 'يرتجل بفصاحة', 'التحدث الموزون دون نص مكتوب مسبقاً', '🗣️', 'Seasoned speakers extemporize smoothly from notes.', 'يرتجل المتحدثون المتمرسون بسلاسة من رؤوس أقلام.'],
      ]],
      ['Subtle Irony & Diplomatic Ambiguity', 'التلميح الراقي والغموض الدبلوماسي المدروس', 'فن الإشارة المهذبة وترك باب التفاوض مفتوحاً عند الحاجة.', 'قراءة التصريحات الدبلوماسية بدقة C2.', [
        ['oblique', 'غير مباشر وموارب', 'إشارة لطيفة تتجنب الصدام الفج', '↪️', 'Diplomatic memos favor oblique reminders.', 'تفضل المذكرات الدبلوماسية التذكير غير المباشر.'],
        ['tact', 'حصافة ولباقة نادرة', 'تقدير دقيق لما يقال وما يُترك بصمت', '🕊️', 'Respond with tact when tempers flare.', 'استجب بلباقة عندما تحتد الطباع.'],
        ['equivocal', 'يحتمل تأويلين عمداً', 'صياغة مرنة تمنح الأطراف مساحة للحوار', '🌫️', 'Avoid equivocal wording inside safety manuals.', 'تجنب الصياغة الملتبسة في أدلة السلامة.'],
        ['astute', 'فطين ثاقب النظر', 'سريع الالتقاط للدوافع غير المعلنة', '🦉', 'Astute listeners read silence as clearly as speech.', 'المستمع الفطين يقرأ الصمت كوضوح الكلام.'],
      ]],
      ['Dialectics & Socratic Inquiry', 'الجدل المنطقي والمنهج السقراطي', 'كشف التناقضات الخفية بسلسلة أسئلة هادئة ومتدرجة.', 'إدارة حوار فلسفي دون تعصب للرأي.', [
        ['dialectic', 'حوار جدلي تقصّي', 'فحص فكرتين متقابلتين للوصول لحقيقة أعمق', '⚖️', 'Constructive dialectic refines weak definitions.', 'الحوار الجدلي البناء ينقّي التعريفات الضعيفة.'],
        ['premise', 'مقدمة منطقية', 'افتراض أساسي يُبنى عليه الاستنتاج كله', '🧱', 'Examine every hidden premise patiently.', 'افحص كل مقدمة خفية بصبر.'],
        ['reductio', 'برهان الخلف', 'إثبات فساد فرضية بتتبع نتائجها المستحيلة', '🔍', 'Use gentle questioning to expose shaky premises.', 'استخدم الأسئلة الهادئة لكشف المقدمات الهشة.'],
        ['synthesize', 'يؤلف خلاصة أرقى', 'الدمج بين أطروحتين في رؤية أوسع وأصدق', '🧬', 'Great moderators synthesize divided views cleanly.', 'يؤلف المحاورون المهرة الرؤى المنقسمة بوضوح.'],
      ]],
      ['Polemics vs Scholarly Critique', 'الفرق بين السجال الانفعالي والنقد العلمي الرصين', 'صون الموضوعية واحترام خصمك الفكري.', 'الرد الأكاديمي المهذب على نقد قاسٍ.', [
        ['polemic', 'خطاب سجالي حاد', 'جدل هجومي يسعى للغلبة أكثر من الفهم', '⚔️', 'Scholarly reviews avoid bitter personal polemics.', 'تتجنب المراجعات العلمية السجال الشخصي المر.'],
        ['dispassionate', 'متجرد عن الهوى', 'تحليل هادئ متزن لا يثور عاطفياً', '🧊', 'Write dispassionate evaluations of rival methods.', 'اكتب تقييمات متجردة للمناهج المنافسة.'],
        ['charitable', 'تأويل منصف للخصم', 'فهم حجة الآخر في أقوى صورها قبل الرد عليها', '🤝', 'Apply charitable interpretation before critiquing.', 'طبّق الفهم المنصف قبل توجيه النقد.'],
        ['substantive', 'جوهري صميمي', 'يتناول لب الفكرة لا الهفوات الشكلية', '💎', 'Focus strictly on substantive evidentiary flaws.', 'ركز حصراً على الثغرات الجوهرية في الأدلة.'],
      ]],
      ['Lexical Precision: Synonyms & Shades', 'دقائق المترادفات وفروق الدلالات C2', 'التمييز بين frugal/parsimonious وchildlike/childish وprudent/timid.', 'اختيار اللفظة الواحدة التي لا يسد مسدها غيرها.', [
        ['frugal', 'مقتصد بحكمة', 'حريص على الموارد دون بخل أو تقتير', '🪙', 'Frugal habits preserve capital for education.', 'العادات المقتصدة تحفظ المال للتعليم.'],
        ['parsimonious', 'مقطّر بخيل في البذل', 'شح مفرط يبخل حتى بالضروري والمفيد', '🔒', 'Parsimonious design starves crucial safeguards.', 'التصميم المقتّر يحرم الضمانات الحيوية.'],
        ['prudent', 'حصيف متبصر بالعواقب', 'حذر عاقل يوازن الفرصة والخطر', '🦉', 'Take prudent safeguards before launching trials.', 'اتخذ احتياطات حصيفة قبل إطلاق التجارب.'],
        ['timid', 'متردد هيّاب', 'جبن عن الفعل حتى مع اتضاح المصلحة', '🐚', 'Overly timid revisions blur bold ideas.', 'التعديلات المترددة تطمس الأفكار الجريئة.'],
      ]],
      ['Peroration & Memorable Closings', 'بلاغة الخواتيم وترسيخ الأثر', 'تحويل خلاصة الخطاب إلى دعوة نبيلة تلهم العمل.', 'كتابة فقرة ختامية رفيعة المستوى.', [
        ['peroration', 'خاتمة الخطاب البليغة', 'الجزء الأخير الذي يجمع العاطفة والبرهان بقوة', '🏁', 'End major addresses with a unifying peroration.', 'اختم الخطب الكبرى بخاتمة جامعة.'],
        ['resonant', 'عميق الرنين والأثر', 'عبارة يتردد صداها في ذاكرة السامع طويلاً', '🔔', 'Leave listeners one resonant closing image.', 'اترك للمستمعين صورة ختامية عميقة الأثر.'],
        ['exhort', 'يستنهض برفق ونبل', 'دعوة صادقة للسمو بالعمل والمسؤولية', '📣', 'Mentors exhort graduates to serve communities.', 'يستنهض المرشدون الخريجين لخدمة مجتمعاتهم.'],
        ['enduring', 'باقٍ خالد الأثر', 'رسالة تصمد أمام تغير الظروف والعقود', '🏛️', 'Strive for enduring clarity over passing applause.', 'اسعَ لوضوح باقٍ لا لتصفيق عابر.'],
      ]],
      ['Register Mastery: Archaisms & Modernity', 'مواضع التراث اللفظي والحداثة في الإنجليزية', 'معرفة متى تناسب الألفاظ التراثية السياق ومتى تبدو متكلفة.', 'ضبط الذوق اللغوي الرفيع.', [
        ['archaic', 'لفظ قديم مهجور', 'كلمة كانت شائعة قديماً ونادرة اليوم', '🕰️', 'Skip archaic wording in technical instructions.', 'تجنب الألفاظ المهجورة في التعليمات التقنية.'],
        ['stilted', 'متكلّف متصنّع', 'جملة ثقيلة تبدو آلية غير طبيعية', '🪵', 'Read drafts aloud to catch stilted phrases.', 'اقرأ المسودات جهراً لكشف التكلّف.'],
        ['vernacular', 'لغة الحياة اليومية الأصيلة', 'التعبير الحي المألوف لدى أبناء اللغة الآن', '🗣️', 'Pair formal terms with vivid vernacular sense.', 'اجمع بين الدقة الرسمية وحيوية الاستعمال اليومي.'],
        ['timeless', 'أنيق يتجاوز الزمن', 'نثر بسيط ناصع يبقى مقروءاً بعد قرن', '✨', 'Plain precision achieves timeless elegance.', 'الدقة البسيطة تحقق أناقة تتجاوز الزمن.'],
      ]],
    ],
  },
  {
    prefix: 'c2-epist',
    unitGroupAr: 'نظرية المعرفة والمنهج العلمي C2',
    emoji: '🔭',
    items: [
      ['Epistemology: How Knowledge Stands', 'نظرية المعرفة وكيف تتأسس الحقيقة العلمية', 'التمييز بين البرهان التجريبي والبديهة والتوافق.', 'تقييم أسس المعرفة في المقالات الفلسفية.', [
        ['epistemology', 'نظرية المعرفة', 'دراسة طبيعة المعرفة وحدودها ومصادرها', '🧠', 'Epistemology asks what separates opinion from knowledge.', 'تبحث نظرية المعرفة فيما يفصل الرأي عن العلم.'],
        ['verifiable', 'قابل للتحقق الموضوعي', 'يمكن لأي باحث اختباره والتأكد منه', '✅', 'Ground policy claims in verifiable observations.', 'أسّس مطالب السياسات على ملاحظات قابلة للتحقق.'],
        ['falsifiable', 'قابل للتفنيد والاختبار', 'فرضية يمكن تصور تجربة تثبت خطأها إن كانت خاطئة', '🔬', 'Genuine scientific claims stay testable and falsifiable.', 'تظل الفرضيات العلمية قابلة للاختبار والتفنيد.'],
        ['axiom', 'مسلّمة بديهية أولية', 'نقطة انطلاق أساسية يُبنى عليها نسق منطقي', '📐', 'Check underlying axioms before debating theorems.', 'افحص المسلّمات الأساسية قبل مناقشة النتائج.'],
      ]],
      ['Causality, Counterfactuals & Proof', 'السببية والافتراض المضاد والبرهان', 'كيف نعرف أن التدخل الفعلي هو السبب لا مجرد الصدفة.', 'فهم منطق التقييم السببي.', [
        ['counterfactual', 'افتراض مضاد للواقع', 'ما كان سيحدث لو غاب هذا العامل تحديداً', '🔄', 'Control groups estimate the missing counterfactual.', 'تقدّر المجموعات الضابطة السيناريو المقابل.'],
        ['spurious', 'ارتباط زائف مخادع', 'تزامن ظاهري سببه عامل ثالث خفي', '⚠️', 'Rule out spurious correlations with larger trials.', 'استبعد الارتباطات الزائفة بتجارب أوسع.'],
        ['requisite', 'شرط لازم لا غنى عنه', 'عامل ضروري لوقوع النتيجة المرجوة', '🔑', 'Steady feedback is requisite for rapid skill gain.', 'التغذية المستمرة شرط لازم لاكتساب المهارة.'],
        ['inferential', 'استدلالي', 'وصول إلى حكم عام انطلاقاً من عينة رصدية', '📊', 'Respect limits of inferential leaps from small pools.', 'احترم حدود الاستدلال من العينات الصغيرة.'],
      ]],
      ['Paradigm Shifts & Scientific Revolutions', 'تحولات النماذج العلمية والثورات الفكرية', 'كيف تفسح النظريات القديمة المجال لتفسيرات أشمل.', 'وصف تطور المفاهيم عبر تاريخ العلوم.', [
        ['anomaly', 'شذوذ / استثناء محيّر', 'ظاهرة لا تفسرها القاعدة السائدة فتدفع للتجديد', '🔍', 'Unexplained anomalies spark fresh theoretical inquiry.', 'الشواذ غير المفسرة تشعل البحث النظري الجديد.'],
        ['entrenched', 'متجذر وراسخ بشدة', 'فكرة تقليدية يصعب زحزحتها رغم الأدلة', '🪨', 'Entrenched habits yield slowly to empirical checks.', 'العادات المتجذرة تفسح المجال ببطء للاختبار.'],
        ['supplant', 'يحل محل القديم', 'استبدال إطار متكامل بنموذج أدق وأشمل', '🔄', 'Newer evidence eventually supplanted rigid models.', 'حلّت الأدلة الأحدث محل النماذج الجامدة.'],
        ['convergent', 'أدلة متقاربة من مسارات شتى', 'تلاقي عدة تخصصات مستقلة على نفس الحقيقة', '🧬', 'Convergent findings reinforce clinical confidence.', 'تلاقي النتائج المستقلة يعزز الثقة السريرية.'],
      ]],
      ['Bayesian Updating & Calibrated Belief', 'التحديث الاحتمالي وتدرج القناعات', 'تعديل درجة ثقتك بالتناسب مع قوة الدليل الجديد.', 'التفكير المرن المنضبط أمام المستجدات.', [
        ['calibrate', 'يعاير درجة الثقة', 'مواءمة توقعاتك مع الاحتمال الواقعي الفعلي', '⚖️', 'Calibrate confidence calmly as fresh facts arrive.', 'عاير ثقتك بهدوء مع ورود حقائق جديدة.'],
        ['prior', 'تقدير مسبق أولي', 'احتمال البداية المبني على الخبرة المتاحة', '⏮️', 'Update prior expectations without stubborn pride.', 'حدّث التوقعات المسبقة دون مكابرة.'],
        ['probabilistic', 'احتمالي متدرج', 'رؤية العالم بنسب مرجحة لا أبيض وأسود فقط', '🎲', 'Probabilistic thinking prevents reckless overconfidence.', 'التفكير الاحتمالي يمنع الثقة المفرطة المتهورة.'],
        ['disconfirm', 'يدحض / ينقض التوقع', 'دليل يثبت خطأ الفرضية السابقة فنعدّلها', '🔎', 'Actively look for facts that disconfirm pet ideas.', 'ابحث بنشاط عما يختبر أفكارك المفضلة.'],
      ]],
      ['Reductionism vs Emergent Complexity', 'الاختزالية مقابل خصائص الانبثاق المركبة', 'لماذا لا يكفي فهم الخلية وحدها لتفسير الوعي أو الاقتصاد.', 'الموازنة بين التحليل الجزئي والرؤية الكلية.', [
        ['emergent', 'منبثق من التفاعل الكلي', 'خاصية جديدة تظهر في المجموعة ولا توجد في الفرد وحده', '✨', 'Traffic jams are emergent system behaviors.', 'الاختناقات المرورية سلوك منبثق من تفاعل النظام.'],
        ['reductionist', 'اختزالي تبسيطي', 'حصر ظاهرة مركبة في سبب واحد معزول', '✂️', 'Beware reductionist claims about complex learning.', 'احذر التفسيرات الاختزالية للتعلم المركب.'],
        ['holistic', 'نظرة شمولية متكاملة', 'فهم الأجزاء داخل علاقاتها وتأثيرها المتبادل', '🌍', 'Take a holistic view of sleep, focus, and audio.', 'انظر بشمولية للنوم والتركيز والصوت معاً.'],
        ['interplay', 'تفاعل متبادل معقد', 'تأثير متواصل بين عدة عوامل في آنٍ واحد', '🔗', 'Study the interplay between grammar and fluency.', 'ادرس التفاعل بين القواعد والطلاقة.'],
      ]],
      ['Limits of Quantification & Metrics', 'حدود الأرقام والمقاييس في تقييم الإنسان', 'حين يصبح الرقم هدفاً بحد ذاته يفقد معناه (قانون غودهارت).', 'تصميم مؤشرات لا تفسد جودة التعلم.', [
        ['proxy', 'مؤشر غير مباشر بديل', 'رقم سهل القياس ينوب عن قيمة أعمق يصعب قياسها', '📏', 'Never mistake quiz speed as a proxy for wisdom.', 'لا تخلط سرعة الاختبار بمؤشر الحكمة.'],
        ['quantify', 'يقيس كمياً', 'تحويل الظواهر إلى أرقام ونسب قابلة للمقارنة', '📊', 'Not every human insight is easy to quantify.', 'ليس كل فهم إنساني سهل التكميم.'],
        ['distort', 'يشوّه السلوك', 'توجيه الجهد لرفع الرقم وإهمال الجوهر', '⚠️', 'Narrow targets can distort thoughtful classroom care.', 'الأهداف الضيقة قد تشوّه الرعاية الصفية.'],
        ['qualitative', 'نوعي غني بالسياق', 'تقييم يلتقط الدقة والأسلوب خارج الأرقام الصماء', '📝', 'Pair numbers with qualitative teacher notes.', 'اقرن الأرقام بملاحظات المعلم النوعية.'],
      ]],
      ['Scholarly Ethics & Academic Integrity', 'أخلاقيات البحث والنزاهة العلمية العليا', 'تجنب انتقاء البيانات بعد ظهور النتائج والتوثيق الدقيق.', 'حماية سمعة البحث والعلم.', [
        ['integrity', 'نزاهة راسخة', 'الصدق العلمي حتى عندما تخالف النتائج توقعك', '⚖️', 'Scientific integrity forbids selective omissions.', 'النزاهة العلمية تحظر الحذف الانتقائي.'],
        ['conscientious', 'حيّ الضمير متقن', 'يدقق المراجع والهوامش دون تهاون', '🔍', 'Conscientious scholars verify every primary quote.', 'الباحثون الأُمناء يتحققون من كل اقتباس أصلي.'],
        ['cherrypick', 'ينتقي انتقائياً', 'عرض الأمثلة الموافقة وإخفاء البيانات المعارضة', '🍒', 'Never cherrypick lessons when auditing scores.', 'لا تنتقِ النتائج انتقائياً عند تدقيق الدرجات.'],
        ['accountable', 'مسؤول أمام المجتمع العلمي', 'استعداد كامل لنشر المنهجية ومراجعة الأقران', '🏛️', 'Keep data logs transparent and accountable.', 'أبقِ سجلات البيانات شفافة وخاضعة للمساءلة.'],
      ]],
      ['Interdisciplinary Synthesis & Analogies', 'التكامل بين التخصصات وتخصيب الأفكار', 'كيف تلهم البيولوجيا والهندسة واللسانيات بعضها البعض.', 'كتابة مقال يربط بين مجالين علميين.', [
        ['cross-pollinate', 'يلقّح الأفكار بين العلوم', 'استعارة نموذج ناجح من علم لتطوير علم آخر', '🐝', 'Linguistics and computing cross-pollinate rapidly.', 'تتلاقح اللسانيات والحوسبة بسرعة.'],
        ['isomorphic', 'متشابه البنية والنسق', 'تماثل عميق في الترتيب بين نظامين مختلفين', '🧩', 'Spot isomorphic feedback loops across disciplines.', 'اكتشف تشابه التغذية الراجعة عبر التخصصات.'],
        ['breadth', 'سعة الاطلاع المتنوع', 'إحاطة رحبة بعدة ميادين مع التعمق في تخصص', '🌐', 'Pair deep specialization with generous intellectual breadth.', 'اجمع التخصص الدقيق مع سعة الأفق المعرفي.'],
        ['synthesis', 'تركيب إبداعي جامع', 'إنتاج رؤية ثالثة تتفوق على الانعزال التخصصي', '✨', 'Breakthroughs flourish at interdisciplinary synthesis.', 'تزدهر الابتكارات عند التقاء التخصصات.'],
      ]],
      ['Philosophy of Mind & Artificial Cognition', 'فلسفة الذهن والإدراك البشري مقابل الحوسبة', 'الفرق بين معالجة الرموز الخوارزمية والفهم الواعي الحي.', 'التأمل الفلسفي في اللغة والمعنى والوعي.', [
        ['sentience', 'إحساس ووعي حي', 'القدرة على الشعور والتجربة الداخلية الواعية', '🌱', 'Computation mimics syntax without true sentience.', 'تحاكي الحوسبة النحو دون وعي حي حقيقي.'],
        ['semantics', 'علم المعنى والدلالة', 'ارتباط الرمز بالواقع والتجربة الحية', '📖', 'Real conversation bridges syntax and semantics.', 'يربط الحوار الحقيقي التركيب بالمعنى الحي.'],
        ['cognition', 'إدراك ومعالجة ذهنية', 'عمليات التفكير والتذكر والاستنتاج البشري', '🧠', 'Embodied experience anchors human cognition.', 'التجربة المعيشة تثبّت الإدراك البشري.'],
        ['distinction', 'تمايز جوهري', 'فصل دقيق بين تشابه سطحي واختلاف في الجوهر', '⚖️', 'Preserve the distinction between fluency and wisdom.', 'صُن التمييز بين الطلاقة اللفظية والحكمة.'],
      ]],
      ['Translating Complexity Without Distortion', 'نقل الأفكار المعقدة بسلاسة دون إخلال C2', 'أعلى درجات البلاغة العلمية: الوضوح العميق الذي لا يسطّح الفكرة.', 'كتابة خلاصة بحثية يفهمها المثقف العام والمتخصص.', [
        ['lucidity', 'صفاء ونصاعة فائقة', 'وضوح مذهل يحمل أفكاراً عميقة بسلاسة ماءٍ زلال', '💎', 'Great essays combine rigor with rare lucidity.', 'تجمع المقالات الكبرى الرصانة مع الصفاء النادر.'],
        ['distill', 'يستقطر الجوهر', 'تكثيف مجلدات في صفحات مضيئة دون تشويه', '🧪', 'Distill dense findings without losing precision.', 'استقطر النتائج الكثيفة دون فقدان الدقة.'],
        ['oversimplify', 'يبسّط تبسيطاً مخلاً', 'حذف الشروط اللازمة مما يحوّل الحقيقة إلى خطأ', '⚠️', 'Never oversimplify clinical risks for catchy titles.', 'لا تسطّح المخاطر الطبية لعناوين رنانة.'],
        ['illuminating', 'كاشف ومضيء للفهم', 'تعبير يبدد الحيرة ويجلي العلاقات الخفية', '💡', 'One well-chosen example proves deeply illuminating.', 'مثال واحد محكم الاختيار يكون شديد الإضاءة.'],
      ]],
    ],
  },
  {
    prefix: 'c2-diplomacy',
    unitGroupAr: 'الدبلوماسية والقانون والعدالة الدولية C2',
    emoji: '⚖️',
    items: [
      ['Constitutional Jurisprudence & Interpretation', 'الفقه الدستوري وتفسير النصوص العليا', 'الموازنة بين قصد المشرّع الأصلي وتجدد الوقائع المعاصرة.', 'قراءة وتحليل الحيثيات القضائية العليا.', [
        ['jurisprudence', 'فقه القانون وأصوله', 'فلسفة التشريع ومناهج استنباط الأحكام', '⚖️', 'Comparative jurisprudence balances stability and equity.', 'يوازن الفقه المقارن بين الاستقرار والعدالة.'],
        ['precedent', 'سابقة قضائية مرجعية', 'حكم سابق يسترشد به القضاة في القضايا المماثلة', '📜', 'Landmark rulings establish enduring precedent.', 'الأحكام المفصلية ترسخ سوابق باقية.'],
        ['statute', 'قانون تشريعي مكتوب', 'نص صادر عن السلطة التشريعية يلزم تطبيقه', '📘', 'Interpret every statute alongside constitutional safeguards.', 'فسّر كل قانون في ضوء الضمانات الدستورية.'],
        ['arbitrary', 'تعسفي غير مسبب', 'قرار يفتقر إلى معيار موضوعي أو سند قانوني', '🚫', 'Courts strike down arbitrary administrative penalties.', 'تلغي المحاكم العقوبات الإدارية التعسفية.'],
      ]],
      ['International Treaties & Sovereignty', 'المعاهدات الدولية والسيادة والتعاون', 'تفسير الالتزامات المتبادلة وآليات التنفيذ السلمي.', 'تحرير بند تعاوني في اتفاقية دولية.', [
        ['sovereignty', 'سيادة وطنية', 'استقلال الدولة وسلطتها على شؤونها وأراضيها', '🏛️', 'Treaties balance shared rivers with mutual sovereignty.', 'توازن المعاهدات الأنهار المشتركة مع السيادة المتبادلة.'],
        ['signatory', 'دولة أو جهة موقّعة', 'طرف ارتضى الالتزام بنصوص المعاهدة رسمياً', '🖋️', 'All signatories committed to annual forest audits.', 'التزمت كل الدول الموقعة بمراجعات سنوية للغابات.'],
        ['protocol', 'بروتوكول ملحق', 'اتفاق تفصيلي يوضح آليات تنفيذ معاهدة قائمة', '📑', 'Technical protocols update emission standards regularly.', 'تحدّث البروتوكولات الفنية معايير الانبعاثات بانتظام.'],
        ['reciprocity', 'المعاملة بالمثل', 'منح مزايا أو ضمانات متكافئة بين الطرفين', '🤝', 'Visa waivers rely on steady reciprocity.', 'تعتمد إعفاءات التأشيرات على المعاملة بالمثل.'],
      ]],
      ['Geopolitical Risk & Economic Statecraft', 'المخاطر الجيوسياسية والسياسة الاقتصادية', 'فهم ترابط الممرات البحرية والطاقة والتقنية.', 'قراءة تقارير المخاطر الاستراتيجية بعمق.', [
        ['corridor', 'ممر تجاري استراتيجي', 'خط ملاحي أو بري رئيسي للتبادل العالمي', '🚢', 'Resilient maritime corridors stabilize regional food supply.', 'الممرات البحرية الآمنة تستقر معها إمدادات الغذاء.'],
        ['interdependence', 'ترابط واعتماد متبادل', 'تأثر اقتصادات الدول ببعضها في سلاسل الإنتاج', '🌐', 'Global interdependence rewards calm diplomatic dialogue.', 'الترابط العالمي يكافئ الحوار الدبلوماسي الهادئ.'],
        ['leverage', 'نفوذ تفاوضي استراتيجي', 'قدرة مستمدة من موقع أو مورد أو تحالف', '⚖️', 'Diversified grids strengthen energy independence and leverage.', 'الشبكات المتنوعة تقوي الاستقلال الطاقي.'],
        ['prudent', 'سياسة متعقلة بعيدة النظر', 'إدارة التنافس بتجنب التصعيد غير المحسوب', '🧭', 'Prudent statecraft keeps backchannels calmly open.', 'السياسة الحصيفة تبقي قنوات الحوار مفتوحة.'],
      ]],
      ['Multilateral Institutions & Reform', 'المنظمات متعددة الأطراف وإصلاح الحوكمة', 'تطوير آليات التمثيل والتمويل لتواكب القرن الحالي.', 'مناقشة فعالية الهيئات الدولية.', [
        ['multilateral', 'متعدد الأطراف', 'تعاون منظم بين ثلاث دول أو أكثر لحل قضايا عامة', '🌍', 'Climate recovery demands sustained multilateral effort.', 'يتطلب التعافي المناخي جهداً متعدد الأطراف.'],
        ['mandate', 'تفويض ومهمة رسمية', 'الصلاحية والأهداف المخوّلة لمؤسسة دولية', '📜', 'Renew the agency’s humanitarian relief mandate.', 'جدّد تفويض الوكالة للإغاثة الإنسانية.'],
        ['consensus', 'توافق إجماعي', 'اتفاق واسع يتجاوز الانقسامات الضيقة', '🤝', 'Build regional consensus on clean shipping.', 'ابنِ توافقاً إقليمياً حول الشحن النظيف.'],
        ['legitimacy', 'شرعية ومصداقية تمثيلية', 'قبول واسع نابع من العدالة وفعالية الأداء', '🏛️', 'Fair representation sustains institutional legitimacy.', 'التمثيل العادل يحفظ شرعية المؤسسات.'],
      ]],
      ['Human Rights Law & Due Process', 'القانون الإنساني وضمانات المحاكمة العادلة', 'الالتزام بالإجراءات القانونية السليمة وحماية الأبرياء.', 'شرح مبادئ العدالة الإجرائية بدقة C2.', [
        ['dueprocess', 'إجراءات قانونية عادلة', 'حزمة ضمانات تحمي الفرد من الحكم المتعجل', '⚖️', 'Due process guarantees timely notice and defense.', 'تضمن الإجراءات العادلة الإبلاغ وحق الدفاع.'],
        ['inviolable', 'مصون لا يُنتهك', 'حق أساسي واجب الاحترام في كل الظروف', '🛡️', 'Treat essential privacy rights as inviolable.', 'عامل حقوق الخصوصية الأساسية كمصونة لا تُمس.'],
        ['redress', 'جبر الضرر والإنصاف', 'آلية قضائية تمنح المتضرر حقه كاملاً', '✅', 'Accessible courts guarantee practical legal redress.', 'المحاكم الميسرة تضمن إنصافاً عملياً.'],
        ['proportionality', 'مبدأ التناسب', 'مواءمة أي إجراء مع حجم الحاجة دون شطط', '📏', 'Judges weigh public safety against proportionality.', 'يزن القضاة السلامة العامة بميزان التناسب.'],
      ]],
      ['Conflict Mediation & Peacebuilding', 'الوساطة في النزاعات وبناء السلام المستدام', 'من وقف التوتر العاجل إلى معالجة الجذور التنموية.', 'تحليل شروط نجاح اتفاقيات المصالحة.', [
        ['conciliation', 'مصالحة وتقريب النفوس', 'عملية متأنية تعيد الثقة بعد نزاع طويل', '🕊️', 'Local elders led community conciliation dialogues.', 'قاد الوجهاء المحليون حوارات المصالحة.'],
        ['grievance', 'مظلمة قائمة', 'شكوى حقيقية ناتجة عن ظلم يحتاج معالجة', '📜', 'Durable peace resolves root social grievances.', 'السلام الدائم يعالج المظالم الجذرية.'],
        ['broker', 'يرعى اتفاقاً', 'التوسط النزيه لتوقيع تفاهم مقبول للطرفين', '🤝', 'Neutral mediators helped broker water agreements.', 'ساعد وسطاء محايدون في رعاية اتفاقيات المياه.'],
        ['rehabilitation', 'إعادة تأهيل وإعمار', 'استعادة المدارس والخدمات والحياة الكريمة', '🏗️', 'Prioritize clinic rehabilitation first.', 'ضع إعادة تأهيل العيادات في المقدمة.'],
      ]],
      ['Regulatory Statecraft & Sovereign Wealth', 'صناديق الثروة السيادية والحوكمة الاقتصادية', 'إدارة الموارد الطبيعية لاستدامة أجيال المستقبل.', 'صياغة ميثاق استثمار سيادي مسؤول.', [
        ['endowment', 'ثروة مستدامة للأجيال', 'احتياطي طويل الأجل يحمي الاقتصاد من التقلبات', '🏦', 'Sovereign endowments stabilize public schooling budgets.', 'تثبّت الصناديق السيادية ميزانيات التعليم.'],
        ['diversification', 'تنويع مصادر الدخل', 'تطوير المعرفة والصناعة لتخفيف الاعتماد على مورد واحد', '📈', 'Research hubs accelerate economic diversification.', 'مراكز البحث تسرّع تنويع الاقتصاد.'],
        ['fiduciary', 'ائتماني منضبط', 'استثمار حصيف يحكمه العائد المخفف للمخاطر والشفافية', '🛡️', 'Strict fiduciary charters shield public savings.', 'تحمي المواثيق الائتمانية المدخرات العامة.'],
        ['stewardship', 'رعاية ممتدة عبر العقود', 'تخطيط يحسب حساب أحفاد اليوم لا السنة القادمة فقط', '🌱', 'Think in decades for genuine national stewardship.', 'فكر بعقود لتخطيط وطني أصيل.'],
      ]],
      ['Judicial Reasoning & Rhetoric', 'بلاغة القضاء وكتابة الأحكام المعلّلة', 'التسلسل المنطقي من الوقائع إلى القاعدة ثم الحكم الواضح.', 'تلخيص حيثيات قرار تنظيمي معقد.', [
        ['rationale', 'التعليل المنطقي للحكم', 'السبب القانوني والمنطقي الذي بُني عليه القرار', '🧠', 'Publish the complete legal rationale openly.', 'انشر التعليل القانوني الكامل علناً.'],
        ['dissent', 'رأي مخالف معلّل', 'موقف قانوني رفيع يوضح تحفظ القاضي المخالف', '📝', 'Thoughtful dissents enrich future jurisprudence.', 'الآراء المخالفة العميقة تثري الفقه المستقبلي.'],
        ['uphold', 'يؤيّد ويثبّت', 'إقرار صحة القرار أو الحق أمام الطعن', '✅', 'Appellate benches upheld consumer warranty rules.', 'أيدت دوائر الاستئناف قواعد ضمان المستهلك.'],
        ['overturn', 'ينقض حكماً', 'إلغاء قرار سابق ثبت تعارضه مع النص الأعلى', '🔄', 'Evidence led panels to overturn outdated bans.', 'دعت الأدلة لإلغاء الحظر المتقادم.'],
      ]],
      ['Ethics of Emerging Frontiers', 'أخلاقيات الحدود التقنية والفضاء والبيئة', 'وضع قواعد عادلة للفضاء، البيانات الحيوية، والمحيطات الدولية.', 'المشاركة في لجان الحوكمة المستقبلية.', [
        ['commons', 'مشاع إنساني مشترك', 'موارد طبيعية كالبحار والفضاء لا يمتلكها طرف بمفرده', '🌌', 'Keep orbital lanes clean as shared commons.', 'أبقِ المدارات نظيفة كمشاع إنساني مشترك.'],
        ['precautionary', 'مبدأ الاحتراز الوقائي', 'التروي قبل إطلاق تقنية مجهولة العواقب الواسعة', '🛡️', 'Apply the precautionary principle to deep mining.', 'طبّق مبدأ الاحتراز في التعدين العميق.'],
        ['stewardship', 'وصاية وحماية مسؤولة', 'رعاية منظمة تمنع التلوث والهدر الفوضوي', '🌍', 'Stewardship treaties protect polar ecosystems.', 'معاهدات الرعاية تحمي النظم القطبية.'],
        ['equitable', 'منصف لتوزيع المنافع', 'ضمان مشاركة الدول النامية في ثمار المعرفة', '⚖️', 'Mandate equitable access to climate warnings.', 'الزم بإتاحة منصفة لتحذيرات المناخ.'],
      ]],
      ['C2 Diplomacy Capstone: Crafting Accords', 'تتويج الدبلوماسية: صياغة بيانات التوافق C2', 'تحرير نصوص جامعة تراعي الحساسيات وتحفظ الأهداف العليا.', 'صياغة بيان ختامي لمؤتمر دولي.', [
        ['accord', 'اتفاق تفاهم جامع', 'وثيقة توازن المطالب وتحقق خطوة عملية للأمام', '🕊️', 'Delegates ratified a historic freshwater accord.', 'صادق المندوبون على اتفاق تاريخي للمياه العذبة.'],
        ['nuance', 'صياغة فائقة الحساسية', 'اختيار كل حرف ليطمئن جميع الأطراف المشتركة', '✒️', 'Every comma reflected hours of diplomatic nuance.', 'عكست كل فاصلة ساعات من الصياغة الدقيقة.'],
        ['converge', 'تتلاقى الرؤى', 'اجتماع المسارات المختلفة حول مصلحة عليا واحدة', '🤝', 'Interests eventually converged around clean trade.', 'التقت المصالح حول التجارة النظيفة.'],
        ['statesmanship', 'حِنكة قيادية بعيدة المدى', 'سمو الرؤية التي تضع مستقبل الجميع فوق المكسب العاجل', '🏛️', 'True statesmanship prioritizes peace over applause.', 'الحنكة الأصيلة تقدّم السلام على التصفيق.'],
      ]],
    ],
  },
  {
    prefix: 'c2-culture',
    unitGroupAr: 'تاريخ الفكر والفنون والمعمار C2',
    emoji: '🏛️',
    items: [
      ['Architectural Poetics: Light & Proportion', 'شعرية العمارة: الضوء والنسب والفراغ', 'تحليل التفاعل الروحي والجمالي بين الحجر والضوء الطبيعي.', 'وصف تحفة معمارية بلغة C2 الرفيعة.', [
        ['proportion', 'نسبة هندسية متناغمة', 'علاقة مقاسات توحي بالسكينة والجمال الفطري', '📐', 'Classical arches owe serenity to sacred proportion.', 'الأقواس الكلاسيكية تدين بسكينتها للنسب المتناغمة.'],
        ['chiaroscuro', 'تباين الضوء والظل', 'انتقال درامي لطيف بين النور والعتمة في الفراغ', '🌗', 'Mashrabiya screens craft gentle indoor chiaroscuro.', 'المشربيات تصنع تبايناً لطيفاً بين النور والظل.'],
        ['monolithic', 'صرحي موحّد الكتلة', 'بناء مهيب يبدو منحوتاً من صخرة واحدة', '🗿', 'Balance monolithic stone with warm cedar wood.', 'وازن الحجر المهيب بخشب الأرز الدافئ.'],
        ['ephemeral', 'عابر متبدل مع الساعة', 'انطباع ضوئي يتغير من الفجر إلى الغروب', '☀️', 'Sunlight renders courtyard shadows vibrantly ephemeral.', 'يجعل ضوء الشمس ظلال الفناء متجددة كل ساعة.'],
      ]],
      ['Comparative Philology & Etymology', 'فقه اللغة المقارن وتاريخ الألفاظ', 'رحلة الكلمات العربية والفارسية واللاتينية في الإنجليزية المعاصرة.', 'تتبع جذور المفردات لتثبيتها في الذاكرة.', [
        ['etymology', 'أصل الكلمة وتاريخها', 'علم يتتبع تحول اللفظة عبر القرون واللغات', '📜', 'Knowing etymology illuminates surprising word families.', 'معرفة أصل الكلمة تضيء عائلات مفردات مدهشة.'],
        ['cognate', 'شقيق لغوي مشترك الأصل', 'كلمتان في لغتين تنحدران من جذر تاريخي واحد', '🔗', 'Spot historic Arabic loanwords and cognates.', 'اكتشف الكلمات المستعارة والأصول المشتركة.'],
        ['semantic', 'تحول دلالي عبر العصور', 'تغير معنى كلمة من دلالة حسية إلى معنوية', '🔄', 'Track semantic drift across five centuries.', 'تتبع التحول الدلالي عبر خمسة قرون.'],
        ['lexicon', 'معجم وثروة لفظية', 'رصيد المفردات المتخصص أو اللغوي الكامل', '📚', 'Trade routes enriched Europe’s scientific lexicon.', 'أثرت طرق التجارة المعجم العلمي الأوروبي.'],
      ]],
      ['Historiography: Who Writes Memory', 'فلسفة التأريخ وكيف تُكتب الذاكرة', 'تمحيص المصادر الأولية وأصوات الناس البسطاء في الأرشيف.', 'قراءة التاريخ بعين نقدية رصينة.', [
        ['historiography', 'مناهج كتابة التاريخ', 'دراسة كيف يختار المؤرخون وقائعهم ويفسرونها', '🏛️', 'Historiography compares rival accounts of identical eras.', 'تقارن مناهج التاريخ الروايات المختلفة لنفس العصر.'],
        ['archival', 'أرشيفي موثق', 'مستمد مباشرة من سجلات ومخطوطات العصر الأصلي', '🗄️', 'Archival letters reveal merchant daily anxieties.', 'تكشف رسائل الأرشيف هواجس التجار اليومية.'],
        ['revisionist', 'مراجعة نقدية للسرد السائد', 'إعادة فحص الروايات القديمة بأدلة أثرية جديدة', '🔎', 'Careful archival digging sparks fair revisionist essays.', 'الحفر الأرشيفي الدقيق يثمر مراجعات منصفة.'],
        ['marginalia', 'حواشٍ وهوامش مخطوطة', 'تعليقات القراء القدامى على حواف الكتب', '✍️', 'Tiny marginalia preserve spontaneous reader reactions.', 'تحفظ الهوامش الصغيرة ردود فعل القراء العفوية.'],
      ]],
      ['Classical & Modernist Poetics', 'الشعرية الكلاسيكية والحداثية وتذوق الصور', 'تجاوز الوزن التقليدي إلى إيقاع المعنى والتكثيف الصوري.', 'تحليل قصيدة إنجليزية بأسلوب رفيع.', [
        ['enjambment', 'تضمين شعري متصل', 'امتداد الجملة من بيت إلى التالي دون توقف نحوي', '〰️', 'Gentle enjambment propels verse across line breaks.', 'يدفع التضمين السلس القصيدة عبر فواصل الأبيات.'],
        ['imagism', 'التصويرية المكثفة', 'الاعتماد على صورة حسية صافية بدل الإنشائية', '🖼️', 'Crisp sensory details anchor modernist verse.', 'التفاصيل الحسية الواضحة تثبّت الشعر الحديث.'],
        ['elegiac', 'رثائي شفيف', 'نبرة حزن وقور تستذكر ما مضى بحنين نبيل', '🕊️', 'The memoir carries a gentle elegiac grace.', 'تحمل المذكرات مسحة رثائية شفيفة.'],
        ['visceral', 'عميق يلامس الوجدان', 'أثر فوري قوي يفوق التحليل العقلي البارد', '❤️', 'Live choir music stirs a visceral sense of unity.', 'تحرك الموسيقى الجماعية شعوراً وجدانياً بالوحدة.'],
      ]],
      ['Aesthetics of Calligraphy & Typography', 'جماليات الخط العربي والطباعة الحديثة', 'التناسب بين الحروف، الإيقاع الهندسي، ووضوح الشاشة.', 'الكتابة عن التقاء الفن التقليدي والتصميم الرقمي.', [
        ['calligraphy', 'فن الخط اليدوي', 'تطويع القلم والريشة لإبراز هندسة الحرف وجماله', '✒️', 'Master calligraphy marries discipline with grace.', 'يزاوج الخط الرفيع بين الانضباط والرقة.'],
        ['proportion', 'ميزان الحروف', 'العلاقة الدقيقة بين ارتفاع الحرف وامتداده', '📏', 'Every script relies on balanced internal proportion.', 'يعتمد كل خط على تناسب داخلي متوازن.'],
        ['kerning', 'ضبط المسافات بين الأحرف', 'تناسق الفراغ البصري لراحة القراءة على الشاشة', '🔤', 'Thoughtful kerning elevates crisp bilingual titles.', 'ضبط المسافات يرفع أناقة العناوين ثنائية اللغة.'],
        ['legibility', 'وضوح القراءة الفوري', 'قدرة العين على التقاط الكلمة دون جهد', '👁️', 'Ornate scripts must never sacrifice screen legibility.', 'لا ينبغي للزخرفة أن تضحّي بوضوح الشاشة.'],
      ]],
      ['Global Cinema: Realism & Symbolism', 'السينما العالمية بين الواقعية والرمزية', 'دراسة الصمت والزمن الطويل في السينما الشعرية.', 'تحليل عمل سينمائي دولي بلغة نقدية.', [
        ['neorealism', 'الواقعية الجديدة', 'سينما تصور الحياة اليومية البسيطة بممثلين غير محترفين', '🎥', 'Neorealism found poetry inside ordinary neighborhoods.', 'وجدت الواقعية الجديدة الشعر داخل الأحياء العادية.'],
        ['tableau', 'لوحة مشهدية ثابتة', 'تكوين بصري متأمل يترك الكاميرا تراقب بهدوء', '🖼️', 'Static tableaus invite viewers to inspect details.', 'المشاهد الثابتة تدعو المشاهد لتأمل التفاصيل.'],
        ['juxtaposition', 'مونتاج التضاد', 'تجاور لقطتين متناقضتين يولّد معنى ثالثاً في الذهن', '✂️', 'Clever juxtaposition speaks louder than narration.', 'التقابل الذكي أبلغ من التعليق الصوتي.'],
        ['auteur', 'مخرج مؤلف الرؤية', 'صانع أفلام تبرز بصمته الفكرية عبر كل أعماله', '🎬', 'Patient auteurs resist rushed studio formulas.', 'يقاوم المخرجون المؤلفون القوالب المستعجلة.'],
      ]],
      ['Urban Memory & Cultural Preservation', 'ذاكرة المدن وحماية الحرف والأسواق التراثية', 'الحفاظ على الروح الاجتماعية للحي القديم أثناء التحديث.', 'مناقشة التراث الحي مقابل التحويل السياحي المصطنع.', [
        ['gentrification', 'تحوّل عمراني مزيح للسكان', 'ارتفاع الإيجارات الذي يخرج الأهالي الأصليين بعد التجديد', '🏙️', 'Prevent gentrification from erasing corner bakeries.', 'امنع التحديث من محو المخابز العتيقة.'],
        ['vernacular', 'عمارة محلية أصيلة', 'بناء يستخدم حجارة وطين ومناخ البيئة المحلية', '🏡', 'Protect vernacular courtyards with smart subsidies.', 'احمِ الأفنية التراثية بدعم ذكي.'],
        ['palimpsest', 'طرس / طبقات متراكمة', 'مدينة تحمل آثار عصور متعددة متجاورة في شوارعها', '📜', 'Ancient ports read like architectural palimpsests.', 'تُقرأ الموانئ القديمة كطبقات تاريخية متراكبة.'],
        ['intangible', 'تراث معنوي غير مادي', 'الأغاني والحرف والضيافة التي تُحيا بالممارسة', '🎶', 'Safeguard intangible crafts alongside stone arches.', 'احمِ الحرف المعنوية إلى جانب الأقواس الحجرية.'],
      ]],
      ['Musicology: Harmony, Polyphony & Maqam', 'الموسيقى المقارنة: التعدد الصوتي والمقامات', 'فهم التنوع بين السلم الخماسي والمقامات الشرقية والهارموني.', 'الكتابة بلغة ثقافية عالمية عن الفنون.', [
        ['polyphony', 'تعدد الأصوات المتزامنة', 'نسج عدة ألحان مستقلة تتآلف معاً بجمال', '🎼', 'Renaissance polyphony weaves independent melodic lines.', 'ينسج التعدد الصوتي خطوطاً لحنية متآلفة.'],
        ['improvisation', 'ارتجال موسيقي حي', 'تأليف لحظي فوري منضبط بقواعد المقام أو الإيقاع', '🎷', 'Guided improvisation showcases deep technical mastery.', 'الارتجال المنضبط يُظهر تمكناً تقنياً عميقاً.'],
        ['timbre', 'لون وطابع الصوت', 'السمة المميزة لصوت العود عن الكمان رغم نفس النغمة', '🎻', 'Contrast warm wooden timbre with crisp brass.', 'قارن دفء الخشب الصوتي مع بريق النحاس.'],
        ['resonance', 'رنين وامتداد صوتي', 'ثراء الاهتزاز الذي يملأ القاعة بعذوبة', '🔔', 'Stone domes create lingering vocal resonance.', 'القباب الحجرية تصنع رنيناً صوتياً ممتداً.'],
      ]],
      ['Myth, Folklore & Shared Archetypes', 'الأسطورة والفولكلور والرموز الإنسانية المشتركة', 'لماذا تشبه حكايات السندباد والإلياذة حاجاتنا الحديثة.', 'تأمل وحدة التجربة الإنسانية عبر العصور.', [
        ['allegorical', 'رمزي الدلالة', 'حكاية ظاهرها مغامرة وباطنها حكمة أخلاقية', '🐉', 'Read ancient folktales as allegorical wisdom mirrors.', 'اقرأ الحكايات القديمة كمرايا حكمة رمزية.'],
        ['odyssey', 'ملحمة رحلة ونضج', 'سفر طويل مليء بالاختبارات يعود منه الإنسان أكثر حكمة', '⛵', 'Mastering a second tongue feels like a noble odyssey.', 'إتقان لغة ثانية يشبه رحلة نضج نبيلة.'],
        ['proverbial', 'سائر مسرى الأمثال', 'تعبير حكيم تداوله الناس عبر قرون عديدة', '📜', 'Hospitality became proverbial across desert towns.', 'صار الكرم مضرب المثل عبر مدن الصحراء.'],
        ['enduring', 'عابر للقرون', 'قصص تظل حية لأنها تصف الشجاعة والحنين والوفاء', '🌟', 'Myth survives because human longings stay enduring.', 'تبقى الأسطورة لأن الأشواق الإنسانية خالدة.'],
      ]],
      ['Curating Living Museums & Archives', 'إدارة المتاحف الحية وتجربة الزائر العصرية', 'تحويل القاعات الصامتة إلى مساحات حوار وتعلم للجميع.', 'تخطيط معرض ثقافي ثنائي اللغة.', [
        ['curate', 'ينتقي وينسّق المعرض', 'اختيار الأعمال وترتيبها لتحكي قصة واضحة للزائر', '🖼️', 'Curate exhibitions that invite youth questions.', 'نسّق معارض تدعو لأسئلة الشباب.'],
        ['didactic', 'تعليمي التوجيه', 'بطاقات وشروح توضح سياق الأثر دون إملال', '📖', 'Write concise bilingual didactic wall labels.', 'اكتب بطاقات تعريفية ثنائية اللغة موجزة.'],
        ['provenance', 'سجل ملكية وتوثيق الأثر', 'تاريخ القطعة الموثق الذي يضمن أصالتها ونزاهة عرضها', '🔍', 'Publish transparent artifact provenance publicly.', 'انشر سجل توثيق الآثار بشفافية للجمهور.'],
        ['immersive', 'غامر وتفاعلي', 'تجربة توظف الصوت والإضاءة لإحياء السياق التاريخي', '🎧', 'Audio tours offer quiet immersive storytelling.', 'الجولات الصوتية تقدم سرداً غامراً هادئاً.'],
      ]],
    ],
  },
  {
    prefix: 'c2-frontier',
    unitGroupAr: 'مقالات العلوم المتقدمة والمستقبل C2',
    emoji: '🧬',
    items: [
      ['Complex Adaptive Systems & Resilience', 'الأنظمة المعقدة المتكيفة والمرونة الحضارية', 'كيف تستفيد المدن والنظم البيئية من التنوع واللامركزية.', 'فهم تفكير النظم في أعلى مستوياته.', [
        ['adaptive', 'متكيّف ذاتياً', 'يتعلم النظام من الاضطراب ويعيد تنظيم نفسه', '🔄', 'Diverse forests behave as complex adaptive systems.', 'الغابات المتنوعة تعمل كأنظمة متكيفة معقدة.'],
        ['brittle', 'هشّ ينكسر تحت الصدمة', 'نظام مفرط التحسين بلا احتياطي فينهار فجأة', '🧊', 'Just-in-time logistics turned brittle under storms.', 'الاعتماد الصفري على المخزون بدا هشاً وقت العواصف.'],
        ['decentralized', 'لامركزي موزع', 'قوة موزعة على عقد متعددة تمنع الشلل الكامل', '🕸️', 'Decentralized solar microgrids keep clinics illuminated.', 'الشبكات الشمسية الموزعة تبقي العيادات مضاءة.'],
        ['robust', 'صلب ومتين أمام التقلب', 'يحافظ على وظيفته الأساسية رغم تقلبات البيئة', '🛡️', 'Design robust offline persistence across learners.', 'صمم حفظاً محلياً متيناً لجميع المتعلمين.'],
      ]],
      ['Climate Modeling & Tipping Points', 'النمذجة المناخية ونقاط التحول الحرجة', 'فهم التغذية المرتدة للأنهار الجليدية والغابات الاستوائية.', 'قراءة تقارير الهيئة الحكومية للمناخ بدقة.', [
        ['tipping', 'نقطة انقلاب حرجة', 'عتبة إذا تُجوزت يتسارع التغير ذاتياً دون تراجع سهل', '⚠️', 'Protect wetlands before crossing ecological tipping points.', 'احمِ الأراضي الرطبة قبل عبور نقاط التحول.'],
        ['albedo', 'عاكسية السطح للشمس', 'نسبة الإشعاع الشمسي المنعكس من الجليد أو الأسطح الفاتحة', '☀️', 'Bright snow boosts planetary solar albedo.', 'الثلج الناصع يرفع عاكسية الكوكب للشمس.'],
        ['irreversible', 'غير قابل للعكس سريعاً', 'تغير يستغرق قروناً لإصلاحه إذا وقع', '⏳', 'Prevent irreversible coral loss through early cooling.', 'امنع خسارة الشعاب غير القابلة للعكس مبكراً.'],
        ['trajectory', 'مسار مستقبلي مرصود', 'منحنى الاحترار أو التعافي وفق السياسات الحالية', '📈', 'Clean transport bends global emissions trajectories.', 'النقل النظيف يعدّل مسار الانبعاثات العالمي.'],
      ]],
      ['Precision Medicine & Genomics Horizon', 'الطب الدقيق وآفاق الجينوميات', 'تفصيل العلاج وفق البصمة الوراثية والبيئية للمريض.', 'مناقشة فرص التكلفة والعدالة الصحية.', [
        ['stratify', 'يصنّف الفئات بدقة', 'تقسيم المرضى حسب المؤشرات الحيوية لاختيار الدواء الأنسب', '🧬', 'Biomarkers help stratify clinical trials accurately.', 'المؤشرات الحيوية تساعد على تصنيف التجارب بدقة.'],
        ['predisposition', 'قابلية واستعداد وراثي', 'احتمال مرتفع لا يعني حتمية ويمكن تعديله بنمط الحياة', '⚖️', 'Genetic predisposition informs preventive checkups.', 'الاستعداد الوراثي يوجّه الفحوصات الوقائية.'],
        ['pharmacogenomics', 'علم الأدوية الجيني', 'دراسة اختلاف استجابة الدواء وفق جينات المريض', '💊', 'Pharmacogenomics reduces adverse medication guesses.', 'علم الأدوية الجيني يقلل تخمينات الجرعات.'],
        ['equitable', 'عادل الإتاحة', 'عدم حصر الطب الدقيق على الأثرياء فقط', '🌍', 'Keep genomic screening programs broadly equitable.', 'أبقِ برامج الفحص الجيني عادلة للجميع.'],
      ]],
      ['Quantum Computing Concepts Demystified', 'تبسيط مفاهيم الحوسبة الكمية دون تهويل', 'التمييز بين التراكب الكمي والمشاكل التي ينفع فيها فعلاً.', 'قراءة الأخبار التقنية بعين متخصصة واعية.', [
        ['superposition', 'تراكب حالات كمّية', 'تمثيل احتمالي متزامن قبل لحظة القياس', '⚛️', 'Quantum bits leverage delicate physical superposition.', 'تستفيد البتات الكمية من التراكب الفيزيائي الدقيق.'],
        ['decoherence', 'فقدان التماسك الكمي', 'تشوش الضجيج الحراري على الحالة الكمية الحساسة', '🌫️', 'Extreme cooling suppresses fragile qubit decoherence.', 'التبريد الشديد يكبح فقدان التماسك الكمي.'],
        ['cryptography', 'علم التشفير الآمن', 'تطوير خوارزميات تصمد أمام حواسيب المستقبل', '🔐', 'Banks test post-quantum cryptography protocols now.', 'تختبر البنوك بروتوكولات تشفير ما بعد الكم الآن.'],
        ['niche', 'مجال متخصص محدد', 'مهام رياضية بعينها لا تحل محل الحواسيب العادية في كل شيء', '🎯', 'Quantum chips complement classical CPUs in niche tasks.', 'تكمّل الرقائق الكمية المعالجات التقليدية في مهام محددة.'],
      ]],
      ['Cognitive Ergonomics & Attention Ecology', 'هندسة بيئة الانتباه وحماية العمق البشري', 'تصميم الأدوات الرقمية لتحترم حدود الذاكرة العاملة للإنسان.', 'ابتكار مساحات تعلم خالية من الإرهاق المعرفي.', [
        ['cognitive', 'عبء معرفي على الذاكرة العاملة', 'كمية الجهد الذهني المطلوب في لحظة واحدة', '🧠', 'Clean screens lower unnecessary cognitive load.', 'الشاشات النظيفة تخفض العبء المعرفي غير اللازم.'],
        ['salience', 'بروز بصري موجّه', 'إبراز العنصر الأهم فقط ليتنفس الذهن ويفهم', '✨', 'Use color salience sparingly for key cues.', 'استخدم بروز اللون باقتصاد للإشارات الرئيسية.'],
        ['serene', 'هادئ متزن الإيقاع', 'تجربة مستخدم تشجع التأمل لا الهلع الاستهلاكي', '🌿', 'Serene typography sustains hour-long reading focus.', 'التنسيق الهادئ يديم تركيز القراءة لساعة.'],
        ['ecology', 'منظومة وبيئة الانتباه', 'حماية التركيز مورداً ثميناً محدوداً كالهواء والماء', '🌍', 'Protect classroom attention ecology from noisy alerts.', 'احمِ بيئة الانتباه الصفي من التنبيهات المزعجة.'],
      ]],
      ['Astrobiology & Planetary Habitability', 'البيولوجيا الفلكية وشروط قابلية الكواكب للحياة', 'دراسة الغلاف الجوي للكواكب الخارجية والبحث عن بصمات الماء.', 'صياغة أخبار الاكتشافات الفلكية بأسلوب رصين.', [
        ['habitable', 'صالح لاحتضان الحياة', 'نطاق مداري يسمح بوجود الماء السائل مستقراً', '🪐', 'Telescopes scan rocky worlds inside habitable zones.', 'تمسح التلسكوبات الكواكب الصخرية في النطاق الصالح للحياة.'],
        ['spectroscopy', 'التحليل الطيفي للضوء', 'قراءة مكونات الغلاف الجوي البعيد من أطياف الضوء', '🌈', 'Starlight spectroscopy reveals distant water vapor.', 'يكشف التحليل الطيفي بخار الماء البعيد.'],
        ['extremophile', 'كائن محب للبيئات القاسية', 'بكتيريا تزدهر في حرارة الينابيع أو ملوحة عالية', '🦠', 'Deep-sea extremophiles widen definitions of resilience.', 'كائنات الأعماق توسّع تعريفات الصمود الحيوي.'],
        ['biosignature', 'بصمة حيوية محتملة', 'إشارة كيميائية مدروسة تستدعي فحصاً حذراً دون تسرع', '🔬', 'Verify candidate biosignatures against geological noise.', 'تحقق من البصمات الحيوية أمام الضجيج الجيولوجي.'],
      ]],
      ['Sociotechnical Infrastructure & Trust', 'البنية التحتية الاجتماعية-التقنية والثقة العامة', 'لماذا تفشل أنظمة ممتازة تقنياً إذا تجاهلت عادات الناس ومخاوفهم.', 'تصميم أنظمة تعليم وصحية مقبولة مجتمعياً.', [
        ['sociotechnical', 'اجتماعي-تقني مترابط', 'نظام يمتزج فيه الكود بسلوك البشر والمؤسسات', '🤝', 'Healthcare portals are profoundly sociotechnical challenges.', 'بوابات الصحة تحديات اجتماعية وتقنية عميقة.'],
        ['adoption', 'تبنّي فعلي مستدام', 'اندماج الأداة في روتين الناس بفضل فائدتها وسهولتها', '📈', 'Real trust accelerates voluntary clinic adoption.', 'الثقة الحقيقية تسرّع التبني الطوعي.'],
        ['frictionless', 'سلس بلا تعقيد', 'واجهة تزيل الحواجز دون إخفاء الضمانات اللازمة', '✨', 'Keep daily study frictionless yet accountable.', 'اجعل الدراسة اليومية سلسة وموثوقة.'],
        ['stewardship', 'حوكمة مسؤولة مستمرة', 'رعاية دائمة بعد الإطلاق لضمان بقاء الثقة', '🏛️', 'Long-term software requires patient civic stewardship.', 'البرمجيات طويلة العمر تتطلب رعاية صبورة.'],
      ]],
      ['Economics of Knowledge & Open Access', 'اقتصاديات المعرفة والوصول المفتوح للعلم', 'تحرير الأبحاث الممولة عاماً ليستفيد منها الطلاب في كل قارة.', 'الدفاع الاقتصادي والأخلاقي عن المكتبات المفتوحة.', [
        ['nonrival', 'سلعة غير تنافسية الاستهلاك', 'المعرفة تزيد بمشاركتها ولا تنقص إذا قرأها مليون طالب', '💡', 'Digital lessons act as abundant nonrival goods.', 'تعمل الدروس الرقمية كخيرات معرفية وفيرة.'],
        ['paywall', 'حاجز اشتراك مقيد', 'عائق مالي يحرم طلاب الجامعات الفقيرة من الأبحاث', '🚧', 'Open repositories remove punitive journal paywalls.', 'تزيل المستودعات المفتوحة حواجز الاشتراك المقيدة.'],
        ['commons', 'مشاع علمي عالمي', 'مكتبة رقمية مشتركة تتيح التقدم المتكافئ للجميع', '🌐', 'Build a multilingual open scientific commons.', 'ابنِ مشاعاً علمياً مفتوحاً متعدد اللغات.'],
        ['multiplier', 'أثر مضاعف للتنمية', 'تعليم فرد واحد يرفع دخل ومهارات أسرة كاملة', '🚀', 'Open literacy delivers a high social multiplier.', 'التعليم المفتوح يحقق أثراً مجتمعياً مضاعفاً.'],
      ]],
      ['Future of Work: Craft, Judgment & Purpose', 'مستقبل العمل: الصنعة والحكم الأخلاقي والمعنى', 'ما يظل حكراً على الإنسان الحكيم في عالم الأدوات الذكية.', 'كتابة رؤية ناضجة لمسارك المهني القادم.', [
        ['discernment', 'تمييز وبصيرة حاكمة', 'اختيار الصواب والجمال وسط بحر من الخيارات المولّدة', '🧭', 'Editorial discernment becomes rarer and more valuable.', 'البصيرة التحريرية تصبح أندر وأغلى قيمة.'],
        ['stewardship', 'مسؤولية وأمانة مهنية', 'ضمان جودة المخرجات وتأثيرها الإنساني بنفسك', '🛡️', 'Never outsource ethical stewardship to automated tools.', 'لا توكّل المسؤولية الأخلاقية لأدوات آلية.'],
        ['artisanship', 'إتقان شخصي مبدع', 'لمسة إنسانية دافئة يشعر بها القارئ والمستخدم', '🎨', 'Patients and students still cherish human artisanship.', 'لا يزال المرضى والطلاب يعتزون بالإتقان الإنساني.'],
        ['vocation', 'رسالة وشغف مهني', 'عمل يتوافق مع قيمك ومهاراتك وخدمة الآخرين', '🌟', 'Turn patient teaching into a fulfilling vocation.', 'حوّل التعليم الصبور إلى رسالة مهنية مشبعة.'],
      ]],
      ['Grand Synthesis: Language as World-Building', 'التركيب الأسمى: اللغة وبناء الجسور الإنسانية', 'كيف يفتح إتقان 600 درس باباً لآفاق العلم والأدب والعمل العالمي.', 'استشراف مسيرتك بعد بلوغ مستوى C2.', [
        ['cosmopolitan', 'منفتح الأفق الإنساني', 'متمسك بجذوره ومتفاعل بود واحترام مع العالم', '🌍', 'Bilingual fluency nurtures a generous cosmopolitan mind.', 'الطلاقة ثنائية اللغة تنمّي عقلاً إنسانياً منفتحاً.'],
        ['articulate', 'قادر على البيان الشامل', 'صياغة الأفكار المركبة باللغتين برصانة متساوية', '✒️', 'Articulate complex science clearly in Arabic and English.', 'عبّر عن العلوم المعقدة بوضوح في العربيتين والإنجليزية.'],
        ['culmination', 'ذروة واكتمال مرحلة', 'بلوغ القمة الأولى استعداداً لرحلة تعلم لا تنتهي', '🏔️', 'Finishing C2 marks an inspiring intellectual culmination.', 'إتمام C2 يمثل تتويجاً معرفياً ملهماً.'],
        ['lifelong', 'مدى الحياة', 'تحول التعلم إلى رفقة دائمة لا تنتهي باختبار', '♾️', 'Carry curiosity as a lifelong companion.', 'احمل الفضول رفيقاً مدى الحياة.'],
      ]],
    ],
  },
];

const C2_PART1_SPECS: CompactLessonSpec[] = C2_PART1_GROUPS.flatMap((grp, grpIdx) =>
  grp.items.map((item, idx) => ({
    id: grpIdx === 0 && idx === 0 ? 'rhetoric' : `${grp.prefix}-${String(idx + 1).padStart(2, '0')}`,
    title: item[0],
    titleAr: item[1],
    descriptionAr: item[2],
    objectiveAr: item[3],
    unitGroupAr: grp.unitGroupAr,
    emoji: grp.emoji,
    words: item[4],
  })),
);

export const C2_TOPICS_PART1 = hydrateLevelLessons('C2', C2_PART1_SPECS);
