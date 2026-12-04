import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const C2_PART2_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'c2-stylistics',
    unitGroupAr: 'براعة الأسلوب والنثر الإنجليزي C2',
    emoji: '🪶',
    items: [
      ['Prosody of Persuasive Prose', 'إيقاع النثر البليغ وتوازن الفواصل', 'الجمع بين الجمل الطويلة المتدرجة والجمل الختامية الخاطفة.', 'تنويع الإيقاع الكتابي في المقال الرفيع.', [
        ['prosody', 'علم الإيقاع والنغم اللغوي', 'دراسة التناغم الصوتي وطول الفواصل في النثر والشعر', '🎵', 'Thoughtful prose carries subtle internal prosody.', 'يحمل النثر المتقن إيقاعاً داخلياً لطيفاً.'],
        ['periodic', 'جملة تعليقيه متدرجة', 'جملة تُرجئ الفكرة الحاسمة إلى نهايتها لتعظيم الأثر', '⏳', 'Periodic sentences heighten anticipation smoothly.', 'الجمل المتدرجة ترفع التشويق بسلاسة.'],
        ['punchy', 'موجز خاطف التأثير', 'جملة قصيرة حاسمة تأتي بعد فقرة تحليلية طويلة', '⚡', 'Follow complex builds with one punchy summary.', 'أتبع البناء المركب بخلاصة قصيرة حاسمة.'],
        ['euphony', 'عذوبة الوقع الصوتي', 'انسجام الحروف وتآلفها دون ثقل أو تنافر', '🎶', 'Read revisions aloud to test quiet euphony.', 'اقرأ التنقيحات جهراً لاختبار عذوبة الوقع.'],
      ]],
      ['Subjunctive & Rare Conditional Elegance', 'صيغ الشرط الأدبية والتمني الرفيع', 'استخدام Were it not for وShould that arise وBe it known.', 'توظيف التراكيب الراقية دون تكلف ثقيل.', [
        ['notwithstanding', 'على الرغم من ذلك كله', 'استدراك قانوني أو أدبي رصين للغاية', '⚖️', 'Minor delays notwithstanding, morale soared.', 'رغم التأخيرات الطفيفة، ارتفعت المعنويات عالياً.'],
        ['forego', 'يتخلى طوعاً عن', 'الاستغناء عن مكسب عاجل لصالح قيمة أبقى', '🕊️', 'True mentors gladly forego easy applause.', 'يستغني الموجهون الصادقون عن التصفيق السهل.'],
        ['contingent', 'مرهون بشرط محدد', 'مرتبط بتحقق شرط مسبق واضح', '🔗', 'Final certification remains contingent on fluency.', 'تظل الشهادة النهائية مرهونة بالطلاقة.'],
        ['untenable', 'غير قابل للدفاع عنه', 'موقف ضعيف ينهار أمام الفحص المنطقي الهادئ', '🚧', 'Rigid memorization became pedagogically untenable.', 'أصبح الحفظ الجامد غير مقبول تربوياً.'],
      ]],
      ['Precision in Verbs of Cognition & Inquiry', 'أفعال التفكير والتقصي الدقيقة C2', 'التمييز بين surmise وextrapolate وcorroborate وdispel.', 'وصف العمليات الذهنية بأدق الألفاظ.', [
        ['surmise', 'يحدس استنتاجاً أولياً', 'تكوين ظن مرجح من قرائن جزئية قبل التثبت', '🤔', 'Historians surmise merchants traded spices here.', 'يرجح المؤرخون أن التجار تاجروا بالتوابل هنا.'],
        ['dispel', 'يبدّد الشك أو الوهم', 'إزالة سوء فهم شائع بدليل ساطع واضح', '☀️', 'Practical drills quickly dispel speaking anxiety.', 'التمارين العملية تبدد قلق التحدث سريعاً.'],
        ['postulate', 'يفترض مبدئياً للبحث', 'وضع فرضية منطقية كأساس لبناء استدلال', '📐', 'Economists postulate steady long-run adaptation.', 'يفترض الاقتصاديون تكيفاً طويل الأمد.'],
        ['substantiate', 'يثبت بالبرهان الدامغ', 'تدعيم الادعاء بوثائق وأرقام لا تُرد', '✅', 'Substantiate claims with reproducible studies.', 'ادعم الادعاءات بدراسات قابلة لإعادة الإنتاج.'],
      ]],
      ['Nuanced Register & Irony Detection', 'التقاط السخرية اللطيفة والفكاهة الراقية C2', 'فهم متى يمدح الكاتب وهو ينتقد بلطف أو يعتذر بتهكم مهذب.', 'اجتياز فهم النصوص الصحفية البريطانية والعالمية.', [
        ['wry', 'ساخر بابتسامة هادئة', 'ملاحظة ذكية تكشف طرافة الموقف دون قسوة', '😏', 'She offered a wry remark on meetings.', 'علقت بملاحظة ذكية هادئة على الاجتماعات.'],
        ['deadpan', 'جدي الظاهر طريف الباطن', 'إلقاء الدعابة بملامح ونبرة هادئة تماماً', '😐', 'Deadpan humor requires steady vocal timing.', 'الفكاهة الهادئة تتطلب توقيتاً صوتياً دقيقاً.'],
        ['trenchant', 'لاذع نافذ البصيرة', 'نقد سريع حاد يصيب موضع الخلل بدقة', '⚔️', 'Reviewers praised his trenchant fiscal commentary.', 'أشاد النقاد بتعليقه المالي النافذ.'],
        ['urbane', 'مهذب راقي الأسلوب', 'أنيق التعبير حتى في لحظات النقد الصعب', '🎩', 'Urbane moderators cool heated panel debates.', 'الميسّرون المهذبون يهدئون المناظرات الساخنة.'],
      ]],
      ['Figurative Vitality Without Cliches', 'حيوية التصوير وتجنب القوالب المستهلكة', 'ابتكار صور حسية جديدة بدلاً من تكرار العبارات البالية.', 'تحرير المقال ليبدو طازجاً ومقنعاً.', [
        ['trite', 'مبتذل ومكرر بكثرة', 'عبارة فقدت بريقها من فرط الاستخدام السطحي', '🥱', 'Replace trite slogans with concrete stories.', 'استبدل الشعارات المكررة بقصص ملموسة.'],
        ['vivid', 'حيّ مشرق التفاصيل', 'وصف يبعث المشهد أمام القارئ كأنه يراه', '🎨', 'One vivid detail beats five vague adverbs.', 'تفصيل حي واحد يتفوق على خمسة ظروف غامضة.'],
        ['idiom', 'نكهة تعبيرية أصيلة', 'عبارة راسخة تستعمل في محلها تماماً بلا تكلف', '🌶️', 'Apply idiomatic flair judiciously in essays.', 'استعمل النكهة التعبيرية بحكمة في المقالات.'],
        ['incandescent', 'متوهج الإبداع والصفاء', 'أسلوب شديد اللمعان والوضوح والتأثير', '✨', 'The closing essay delivered incandescent clarity.', 'قدّم المقال الختامي صفاءً فكرياً متوهجاً.'],
      ]],
      ['Syntactic Inversion & Fronting C2', 'تقديم الجار والمجرور والصفات للتشويق الأسلوبي', 'استخدام High above stood وSuch was the impact بسلاسة طبيعية.', 'صياغة أوصاف ومقدمات رفيعة المستوى.', [
        ['foreground', 'يبرز في الصدارة', 'تقديم الفكرة المحورية أول الجملة للفت الانتباه', '📌', 'Foreground reader benefits in opening lines.', 'أبرز فوائد القارئ في السطور الافتتاحية.'],
        ['elliptical', 'مختزل موحٍ', 'حذف كلمة مفهومة لإيقاع سريع رشيق', '✂️', 'Elliptical transitions suit confident storytelling.', 'الانتقالات المختزلة تناسب السرد الواثق.'],
        ['emphatic', 'توكيدي قاطع', 'صيغة تبرز التصميم أو القناعة بقوة', '🔥', 'Such was her resolve that setbacks vanished.', 'هكذا كان عزمها حتى تبددت العقبات.'],
        ['fluid', 'منساب بلا عثرات', 'انتقال رشيق بين الجمل يجعل القراءة متعة', '🌊', 'Reordering clauses yielded fluid rhythm.', 'إعادة ترتيب الجمل أثمرت إيقاعاً منساباً.'],
      ]],
      ['Micro-Editing: Economy of Syllables', 'اقتصاد الألفاظ وحذف الشحم التعبيري', 'تحويل عبارات مطولة مثل due to the fact that إلى because بجرأة.', 'تنقيح التقارير من التضخم اللفظي.', [
        ['concision', 'إيجاز محكم البناء', 'تأدية المعنى الكامل بأصفى وأقصر طريق', '💎', 'Treat editorial concision as respect for readers.', 'اعتبر الإيجاز احتراماً لوقت القارئ.'],
        ['verbose', 'مُسهب ممل الحشو', 'استخدام عشر كلمات حيث تكفي ثلاث بوضوح', '📜', 'Trim verbose preambles down to direct actions.', 'اختصر المقدمات المسهبة لأفعال مباشرة.'],
        ['prune', 'يقلم الزوائد', 'حذف الكلمات المترهلة لتزهر الفكرة الرئيسية', '🌿', 'Prune weak qualifiers prior to publication.', 'قلّم المعدلات الضعيفة قبل النشر.'],
        ['pithy', 'موجز بليغ النكتة', 'جملة قصيرة ممتلئة بالمعنى والتركيز', '🎯', 'Open panels with one pithy thesis.', 'افتتح الندوات بأطروحة موجزة بليغة.'],
      ]],
      ['Metaphysical & Abstract Noun Mastery', 'ضبط الأسماء المجردة في الخطاب الفكري C2', 'التمييز بين ubiquity وambiguity وacquiescence وsagacity.', 'فهم المقالات الفكرية الكبرى دون قاموس.', [
        ['ubiquity', 'انتشار شامل في كل مكان', 'حضور شيء أو أداة في كل تفاصيل الحياة اليومية', '🌐', 'Smartphone ubiquity altered reading attention.', 'غيّر انتشار الهواتف انتباه القراءة.'],
        ['sagacity', 'حصافة وحكمة بعيدة الغور', 'سداد رأي نابع من خبرة وتأمل متزن', '🦉', 'Advisors admired her calm administrative sagacity.', 'أعجب المستشارون بحصفتها الإدارية الهادئة.'],
        ['acquiescence', 'إذعان صامت دون رضا كامل', 'قبول ظاهري بأمر دون اعتراض علني', '😶', 'Quiet acquiescence differs from active consent.', 'الإذعان الصامت يختلف عن الموافقة الواعية.'],
        ['tenacity', 'جلد وإصرار نبيل', 'تمسك ثابت بالهدف عبر الشهور الطويلة', '🏔️', 'Daily tenacity conquers six hundred lessons.', 'الإصرار اليومي ينجز ستمائة درس كاملة.'],
      ]],
      ['Rhetoric of Concession & Synthesis', 'فن الاستدراك والتوفيق في الخلافات الكبرى', 'استخدام Granting that ... yet one must weigh لإغلاق الفجوات.', 'بناء مقالات رأي رصينة تحظى بتقدير الجميع.', [
        ['parity', 'تكافؤ وتساوٍ في الوزن', 'منح الحجتين اعتباراً عادلاً عند المقارنة', '⚖️', 'Give opposing data parity during committee audits.', 'امنح البيانات المقابلة تكافؤاً أثناء المراجعة.'],
        ['temper', 'يُلطّف ويكبح الغلو', 'موازنة الحماس بالتروي والواقعية العلمية', '🧊', 'Temper ambitious launch dates with QA checks.', 'وازن الحماس بفحوصات الجودة الواقعية.'],
        ['reconcile', 'يؤالف بين النقيضين', 'صياغة حل يتسع لمطلبين يبدوان متنافرين', '🕊️', 'Reconcile speed and depth through modular design.', 'وفّق بين السرعة والعمق بالتصميم المعياري.'],
        ['nuanced', 'دقيق التفصيل متزن', 'بعيد عن التعميمات الفجة والانفعال العابر', '✨', 'Nuanced editorials endure beyond weekly news cycles.', 'المقالات المتزنة تبقى بعد ضجيج الأسبوع.'],
      ]],
      ['The Living Sentence: Mastery of Voice C2', 'الجملة الحية وتكامل الفكر والبيان C2', 'كيف تتنفس الجملة الطويلة وتتوقف وتُفهم من أول قراءة.', 'كتابة صفحة إنجليزية ذات طابع أصيل رفيع.', [
        ['lucid', 'ناصع البيان صافي الفكرة', 'وضوح يشعّ دون أن يفقد عمقه الفكري', '💎', 'Keep arguments lucid even on thorny subjects.', 'أبقِ الحجج ناصعة حتى في المسائل الشائكة.'],
        ['resonant', 'عميق الصدى والتأثير', 'أسلوب يحاور العقل والوجدان معاً بإخلاص', '🔔', 'Resonant phrasing turns prose into memory.', 'الصياغة العميقة تحول النثر لذكرى باقية.'],
        ['orchestrate', 'ينسّق بتناغم كامل', 'إدارة عناصر النص والفقرات كسمفونية متوازنة', '🎼', 'Orchestrate pace, pause, and evidence seamlessly.', 'نسّق الإيقاع والوقفة والدليل بانسيابية.'],
        ['signature', 'بصمة أسلوبية فريدة', 'طابع واضح يعرف القارئ به أسلوبك الهادئ الرصين', '✒️', 'Patience builds a clear signature voice.', 'الصبر يبني بصمة أسلوب واضحة.'],
      ]],
    ],
  },
  {
    prefix: 'c2-philology',
    unitGroupAr: 'الترجمة العليا والدلالة الدقيقة C2',
    emoji: '🌐',
    items: [
      ['Equivalence Beyond Dictionary Lookup', 'التكافؤ الوظيفي والثقافي خارج القاموس', 'متى يخطئ المترجم إذا التزم بالمعنى المعجمي الحرفي.', 'الترجمة الراقية بين العربية والإنجليزية.', [
        ['pragmatics', 'التداولية ومقاصد الخطاب', 'فهم ما يقصده المتكلم في الموقف لا اللفظ وحده', '💬', 'Master pragmatics to catch polite refusals.', 'أتقن التداولية لالتقاط الرفض المهذب.'],
        ['connotation', 'ظل المعنى وإيحاؤه', 'الشحنة الشعورية الإيجابية أو السلبية المرافقة للكلمة', '🎨', 'Inspect positive and negative connotations carefully.', 'افحص الإيحاءات الإيجابية والسلبية بعناية.'],
        ['collocate', 'يتآلف لفظياً باطراد', 'كلمات تجاور بعضها طبيعياً عند الناطقين باللغة', '🔗', 'Strong decisions collocate with clear adjectives.', 'القرارات القوية تتآلف مع صفات محددة.'],
        ['transcreate', 'يعيد الإبداع بتصرف أمين', 'نقل أثر إعلان أو قصيدة بروح الهدف الجمالية', '✨', 'Transcreate playful slogans rather than translating literally.', 'أعد صياغة الشعارات إبداعياً بدل الحرفية.'],
      ]],
      ['Register Shifts in Simultaneous Interpretation', 'موازنة الأسلوب في الترجمة الفورية والشفهية', 'اختصار الحشو مع الحفاظ على التوكيد والمقصد المباشر.', 'التدريب على التلخيص الفوري الأمين.', [
        ['verbatim', 'حرفياً كلمة بكلمة', 'نقل دقيق لكل لفظ يقال دون تصرف، يلزم في المحاكم', '⚖️', 'Record sworn testimony strictly verbatim.', 'سجّل الشهادة المحلّفة حرفياً تماماً.'],
        ['gist', 'زبدة الكلام وجوهره', 'الالتقاط الفوري للمعنى المركزي أثناء السرعة', '🎯', 'Grasp the core gist before rendering clauses.', 'التقط جوهر المعنى قبل صياغة الجمل.'],
        ['cadence', 'تزامن الإيقاع مع المتحدث', 'الحفاظ على هدوء التنفس وسلاسة التدفق الصوتي', '🎙️', 'Steady breathing preserves interpreter cadence.', 'التنفس الهادئ يحفظ إيقاع المترجم.'],
        ['fidelity', 'وفاء تام للمتكلم', 'نقل التردد أو التوكيد دون زيادة من عندك', '🛡️', 'Never soften a speaker’s deliberate emphasis.', 'لا تخفف توكيداً تعمّده المتحدث.'],
      ]],
      ['Polysemy & Disambiguation in Context', 'تعدد المعاني وفك الالتباس السياقي', 'كيف تتبدل ترجمة كلمات مثل sanction وcleave وoversight.', 'تجنب الفخاخ الدلالية في النصوص القانونية والطبية.', [
        ['polysemy', 'تعدد الدلالات للفظ واحد', 'امتلاك الكلمة عدة معانٍ مرتبطة تاريخياً أو مجازياً', '🌳', 'Context resolves lexical polysemy instantaneously.', 'السياق يحل تعدد المعاني في لحظة.'],
        ['disambiguate', 'يزيل اللبس والاحتمال', 'تحديد المعنى الوحيد المقصود عبر القرائن', '🔎', 'Add concise modifiers to disambiguate pronouns.', 'أضف محددات موجزة لإزالة لبس الضمائر.'],
        ['sanction', 'إذن رسمي أو عقوبة (ضدّان)', 'لفظ يحتمل الموافقة أو المنع حسب السياق الدقيق', '⚖️', 'Check whether policies sanction or penalize delays.', 'تحقق مما إذا كانت السياسة تجيز أم تعاقب.'],
        ['oversight', 'رقابة إشرافية أو سهو غير مقصود', 'كلمة ذات معنيين متباينين يحسمهما التركيب', '👁️', 'Distinguish editorial oversight from accidental omission.', 'ميّز بين الرقابة التحريرية والسهو العابر.'],
      ]],
      ['Arabic-English Structural Transformations', 'التحويلات البنيوية بين العربية والإنجليزية', 'الجملة الاسمية والفعلية، المفعول المطلق، والتقديم في الترجمة.', 'جعل الترجمة العربية طبيعية رشيقة والإنجليزية محكمة.', [
        ['syntax', 'نظام تركيب الجملة', 'ترتيب الفاعل والفعل والفضلات في كل لغة', '📐', 'Reshape sentence syntax instead of mirroring order.', 'أعد تشكيل التركيب بدل محاكاة الترتيب الآلي.'],
        ['idiomatic', 'أصيل السبك العربي أو الإنجليزي', 'تعبير لا يشم القارئ فيه رائحة الترجمة الآلية', '✨', 'Idiomatic Arabic turns English passives active.', 'العربية الأصيلة تحول المجهول لمبني للمعلوم غالباً.'],
        ['cohesive', 'مترابط الإحالات', 'استخدام الروابط التي تقتضيها كل لغة بطبيعتها', '🔗', 'Cohesive prose bridges Arabic and English rhythms.', 'النثر المترابط يجسر بين إيقاعي العربيتين والإنجليزية.'],
        ['nominal', 'تركيب اسمي', 'التحويل الذكي بين الفعل والمصدر حسب السياق', '📝', 'Balance verbal energy with nominal dignity.', 'وازن بين حيوية الفعل ووقار المصدر.'],
      ]],
      ['Technical & Medical Terminology Localization', 'تعريب وتوطين المصطلحات العلمية والطبية', 'توحيد المصطلح في الكتيبات والواجهات وإشعارات المرضى.', 'إعداد مسرد مصطلحات موحد للمشاريع الكبرى.', [
        ['glossary', 'مسرد مصطلحات موحد', 'قائمة مرجعية تمنع تضارب الترجمات داخل المشروع', '📖', 'Maintain a shared team glossary from day one.', 'حافظ على مسرد فريق مشترك منذ اليوم الأول.'],
        ['localize', 'يوطّن التجربة ثقافياً', 'تكييف التواريخ والأمثلة والاتجاه RTL بانسجام كامل', '🌍', 'Localize RTL layouts carefully without mirror errors.', 'وطّن تخطيط RTL بعناية دون أخطاء عكس.'],
        ['unambiguous', 'واضح لا يحتمل الخطأ', 'مطلب حياة وسلامة في الإرشادات الصحية والدوائية', '🩺', 'Keep dosage labels strictly unambiguous.', 'اجعل ملصقات الجرعات واضحة تماماً بلا لبس.'],
        ['consistency', 'ثبات المصطلح عبر الواجهة', 'تسمية الزر أو الميزة بنفس الكلمة في كل شاشة', '✅', 'Terminology consistency builds learner comfort.', 'ثبات المصطلح يبني راحة المتعلم.'],
      ]],
      ['Legal Contract Translation Pitfalls', 'مزالق ترجمة العقود والاتفاقيات الدولية', 'الفروق الحساسة بين indemnify وwarranty وrepresentation.', 'مراجعة مسودة عقد مزدوج اللغة بدقة.', [
        ['representation', 'إقرار تعاقدي بواقع قائم', 'تصريح رسمي بصحة معلومة وقت التوقيع', '📜', 'Verify factual representations before sealing deals.', 'تحقق من الإقرارات الواقعية قبل الختم.'],
        ['severability', 'استقلالية بطلان البنود', 'بقاء العقد سارياً إذا أبطل القانون بنداً واحداً فقط', '✂️', 'Severability clauses shield remaining valid terms.', 'تحمي بنود الاستقلالية بقية الشروط السارية.'],
        ['counterpart', 'نسخة متطابقة للعقد', 'إحدى النسخ الموقعة باللغتين بنفس القوة القانونية', '📑', 'Both Arabic and English counterparts carry equal weight.', 'النسختان العربية والإنجليزية لهما نفس الحجية.'],
        ['force', 'قوة قاهرة / نفاذ قانوني', 'حدث طارئ خارج السيطرة أو سريان الاتفاق فعلاً', '⚖️', 'Clarify when agreements formally enter into force.', 'وضّح متى تدخل الاتفاقيات حيز النفاذ.'],
      ]],
      ['Subtitling, Dubbing & Timing Constraints', 'الترجمة المرئية وضبط الإيقاع وزمن القراءة', 'تكثيف الحوار السريع في سطرين يسهل التقاطهما في ثانيتين.', 'ترجمة مقاطع تعليمية ووثائقية بدقة.', [
        ['condense', 'يكثف الجملة دون إخلال', 'اختصار الحشو ليتسع في سطر الترجمة المرئية', '⏱️', 'Condense spoken fillers cleanly for two-line subtitles.', 'كثف الزوائد الشفهية بوضوح لسطرين فقط.'],
        ['sync', 'تزامن دقيق مع الصوت', 'ظهور واختفاء الترجمة مع بداية الكلام ونهايته', '🎬', 'Tightly sync captions with speaker pauses.', 'زامن الترجمة بدقة مع وقفات المتحدث.'],
        ['readability', 'سرعة وسهولة القراءة البصرية', 'الحد الأقصى للأحرف في الثانية دون إرهاق العين', '👀', 'Protect viewer readability during brisk dialogue.', 'احمِ راحة القراءة أثناء الحوار السريع.'],
        ['register', 'مطابقة نبرة المتكلم', 'الحفاظ على دفء الدعابة أو جدية التحذير في النص', '🎭', 'Keep emotional tone intact inside short captions.', 'احفظ النبرة الشعورية داخل الترجمات القصيرة.'],
      ]],
      ['Semantic Drift & False Friends Across Languages', 'الألفاظ الخادعة وتغير الدلالات بين اللغات', 'كلمات متشابهة شكلاً ومختلفة معنىً مثل actual وsympathetic.', 'تجنب أخطاء الترجمة الشائعة لدى المتقدمين.', [
        ['drift', 'انزياح دلالي تاريخي', 'ابتعاد معنى كلمة حديثة عن أصلها القديم أو شقيقتها', '🌊', 'Trace semantic drift to avoid false assumptions.', 'تتبع الانزياح الدلالي لتجنب الظنون الخاطئة.'],
        ['nuance', 'فارق السياق الدقيق', 'اختلاف توظيف الصفة حسب الاسم الموصوف', '🔍', 'Note how sympathetic differs from friendly.', 'لاحظ فرق sympathetic عن مجرد الود.'],
        ['precision', 'تسمية الأشياء بمسمياتها', 'اختيار اللفظ المحدد الذي لا يخدع القارئ', '🎯', 'Demand lexical precision in academic abstracts.', 'اطلب الدقة اللفظية في الملخصات الأكاديمية.'],
        ['verify', 'التثبت المرجعي', 'العودة لمدونات اللغة الحية عند الشك في متلازمة', '📚', 'Check real corpora whenever collocations feel unsure.', 'راجع مدونات اللغة الحية عند الشك.'],
      ]],
      ['Corpus Linguistics & Usage Evidence', 'لسانيات المدونات والتحقق من الاستعمال الحي', 'التمييز بين القاعدة المدرسية الجامدة والاستعمال الرفيع الفعلي.', 'استخدام شواهد الاستعمال لصقل كتابتك.', [
        ['corpus', 'مدونة لغوية رقمية ضخمة', 'مجموعة نصوص حقيقية تحلل تكرار التراكيب واستعمالها', '🗄️', 'Consult a balanced corpus to check preposition shifts.', 'استشر مدونة لغوية للتحقق من حروف الجر.'],
        ['attestation', 'شاهد استعمال موثق', 'ورود التعبير في مصادر رصينة عبر السنوات', '📜', 'Verify rare idioms against modern attestations.', 'تحقق من التعبيرات النادرة بشواهد حديثة.'],
        ['frequency', 'شيوع وتواتر الاستخدام', 'تمييز الكلمات الأساسية الأعلى أولوية للمتعلمين', '📊', 'Prioritize high-frequency bridges before rare synonyms.', 'قدّم الروابط عالية الشيوع قبل المترادفات النادرة.'],
        ['authentic', 'استعمال طبيعي أصيل', 'لغة حية يتبادلها المتعلمون والأكاديميون الآن', '🌱', 'Ground lessons in authentic contemporary usage.', 'أسّس الدروس على الاستعمال المعاصر الأصيل.'],
      ]],
      ['Bilingual Lexicography & Definition Craft', 'صناعة المعاجم وصياغة التعريفات الجامعة المانعة', 'تعريف الكلمة المعقدة بمفردات أبسط منها بوضوح تام.', 'كتابة بطاقات تعريف تعليمية عالية الجودة.', [
        ['lexicography', 'علم صناعة المعاجم', 'فن جمع المفردات وشرحها وتأصيلها بدقة متناهية', '📘', 'Thoughtful lexicography defines hard words simply.', 'صناعة المعاجم الواعية تشرح الصعب ببساطة.'],
        ['circularity', 'تعريف دائري مفرغ', 'شرح الكلمة بنفسها أو بمشتقها دون إضافة معنى', '🔄', 'Eliminate circularity from student word definitions.', 'أزل التعريف الدائري من شروح مفردات الطلاب.'],
        ['exemplify', 'يوضّح بمثال نموذجي', 'صياغة جملة قصيرة تبرز المعنى والاستخدام معاً', '💡', 'Exemplify every word inside one memorable sentence.', 'مثّل لكل كلمة داخل جملة واحدة لا تُنسى.'],
        ['lucidity', 'بيان ميسّر رفيع', 'تحقيق الفهم الفوري للمتعلم العربي دون غموض', '✨', 'Bilingual definitions thrive on crystal lucidity.', 'تزدهر التعريفات ثنائية اللغة بالصفاء التام.'],
      ]],
    ],
  },
  {
    prefix: 'c2-governance',
    unitGroupAr: 'القيادة الفكرية والحوكمة الاستراتيجية C2',
    emoji: '🧭',
    items: [
      ['Institutional Design & Incentives', 'تصميم المؤسسات وهندسة الحوافز', 'كيف تصنع القواعد والمكافآت سلوكاً إيجابياً أم انحرافاً صامتاً.', 'تحليل أنظمة التحفيز التعليمي والمهني.', [
        ['incentive', 'حافز بنيوي', 'عائد يوجّه قرارات الأفراد تلقائياً نحو هدف ما', '🎯', 'Align platform incentives with real mastery, not clicks.', 'وائم حوافز المنصة مع الإتقان الحقيقي لا النقرات.'],
        ['perverse', 'أثر تحفيزي عكسي', 'قاعدة تكافئ نتيجة شكلية فتضر بالهدف الأصلي', '⚠️', 'Guard against perverse incentives in quick testing.', 'احمِ من الحوافز العكسية في الاختبارات السريعة.'],
        ['stewardship', 'أمانة مؤسسية ممتدة', 'بناء أنظمة تبقى صالحة ونزيهة بعد تغير القيادات', '🏛️', 'Good bylaws institutionalize honest stewardship.', 'تُرسّخ اللوائح الجيدة الأمانة المؤسسية.'],
        ['alignment', 'تطابق المصلحة والقيمة', 'توافق مصلحة المتعلم والمؤسسة والمجتمع معاً', '🤝', 'Healthy alignment sustains trust for decades.', 'التطابق الصحي يديم الثقة لعقود.'],
      ]],
      ['Long-Termism & Intergenerational Justice', 'التفكير طويل المدى والعدالة بين الأجيال', 'تخصيص استثمارات في التربة والمياه والتعليم للأجيال القادمة.', 'تقديم خطة مستدامة لثلاثين عاماً.', [
        ['intergenerational', 'عابر للأجيال', 'عدالة توازن حقوق الحاضر وحقوق من لم يولدوا بعد', '🌱', 'Forest care is an intergenerational commitment.', 'رعاية الغابات التزام عابر للأجيال.'],
        ['discounting', 'استخفاف بالمستقبل البعيد', 'تفضيل راحة آنية صغيرة على خسارة كبرى لاحقاً', '⏳', 'Avoid excessive discounting of long-term health.', 'تجنب التهوين المفرط من الصحة بعيدة المدى.'],
        ['endowment', 'رصيد حي مستدام', 'بنية تعليمية وبيئية تتجدد وتُورّث مزدهرة', '🏛️', 'Leave richer civic endowments than you inherited.', 'اترك أرصدة مدنية أغنى مما ورثت.'],
        ['foresight', 'بصيرة استشرافية', 'قراءة الاتجاهات الصامتة قبل أن تصير أزمات عاجلة', '🔭', 'Strategic foresight spares cities hasty repairs.', 'البصيرة الاستشرافية تجنب المدن الإصلاحات المرتبكة.'],
      ]],
      ['Civic Pluralism & Constitutional Toleration', 'التعددية المدنية والتعايش الدستوري', 'حماية الكرامة والمشاركة العادلة مع تعدد الخلفيات.', 'تحرير ميثاق حوار مجتمعي جامع.', [
        ['pluralism', 'تعددية متكافئة محترمة', 'تعايش وتعاون مثمر بين تنوعات الثقافة والرأي', '🌍', 'Civic pluralism turns diversity into shared strength.', 'التعددية المدنية تحول التنوع لقوة مشتركة.'],
        ['reciprocity', 'تكافؤ الحق والواجب', 'احترام حقوق الآخرين كما تحب أن تُحترم حقوقك', '🤝', 'Peaceful neighborhoods rest on civic reciprocity.', 'تستند الأحياء المسالمة على التكافؤ المدني.'],
        ['forbearance', 'تسامح وحلم مدني', 'ضبط النفس عن استغلال كل صلاحية شكلية للإضرار بالخصم', '🕊️', 'Democratic norms rely on quiet institutional forbearance.', 'تعتمد الأعراف المدنية على الحلم وضبط النفس.'],
        ['deliberation', 'تداول ومشاورة متأنية', 'حوار عام يستمع لكل المتأثرين قبل الحسم', '💬', 'Patient deliberation yields wiser municipal budgets.', 'المشاورة المتأنية تثمر ميزانيات بلدية أحكم.'],
      ]],
      ['Crisis Leadership: Fog, Speed & Truth', 'القيادة وقت الأزمات: الضباب، السرعة، والصدق', 'اتخاذ قرارات مصيرية بمعلومات ناقصة مع تصحيحها علناً عند الخطأ.', 'إدارة اتصالات الأزمة بثبات أخلاقي.', [
        ['fog', 'ضبابية المعطيات الأولية', 'نقص الحقائق الواضحة في الساعات الأولى من أي طارئ', '🌫️', 'Acknowledge early fog while organizing rapid checks.', 'اعترف بضبابية البداية مع تنظيم الفحص السريع.'],
        ['triage', 'فرز الأولويات الحرجة', 'معالجة الأخطر والأعجل أولاً وفق معايير واضحة', '🚑', 'Apply calm triage when multiple alerts fire.', 'طبّق فرزاً هادئاً للأولويات عند تعدد التنبيهات.'],
        ['candor', 'صراحة شجاعة صادقة', 'إعلان ما نعرفه وما لا نعرفه دون مواربة مطمئنة كاذبة', '🎙️', 'Crisis candor builds far deeper trust than spin.', 'الصراحة وقت الأزمة تبني ثقة أعمق من التجميل.'],
        ['postmortem', 'استخلاص العبر بشفافية', 'مراجعة شاملة تمنع تكرار الفشل لاحقاً', '🔎', 'Close every incident with an honest postmortem.', 'اختتم كل حادث بمراجعة دروس صادقة.'],
      ]],
      ['Global Philanthropy & Development Ethics', 'فلسفة العمل الإنساني وأخلاقيات التنمية', 'التمكين المحلي واستدامة البرامج بدلاً من التبعية المؤقتة.', 'تقييم أثر منحة تنموية دولية.', [
        ['empower', 'يُمكّن الشريك المحلي', 'دعم قدرات المعلمين والمهندسين في المنطقة نفسها', '🌱', 'Sustainable aid empowers local educators directly.', 'الدعم المستدام يمكّن المعلمين المحليين مباشرة.'],
        ['patronage', 'وصاية أبوية متعالية', 'إملاء الحلول من الخارج دون الإنصات لأهل البلد', '🚫', 'Replace distant patronage with equal local partnerships.', 'استبدل الوصاية الفوقية بشراكات محلية متكافئة.'],
        ['continuity', 'استمرارية بعد انتهاء المنحة', 'قدرة المدرسة والمركز على مواصلة العمل ذاتياً', '🔄', 'Design every pilot for long-run local continuity.', 'صمم كل تجربة لاستمرارية محلية ذاتية.'],
        ['dignity', 'صون كرامة المستفيد', 'مساعدة تحترم الخصوصية والاستقلال الإنساني', '💛', 'Deliver support quietly, preserving full human dignity.', 'قدّم الدعم برفق يحفظ كامل الكرامة.'],
      ]],
      ['Negotiating Across Irreconcilable Values', 'إدارة التفاوض عند تعارض القيم الجوهرية', 'إيجاد مساحات تعاون عملي (مثل المياه والصحة) رغم الخلاف الفكري.', 'صياغة اتفاق عملي مرحلي ذكي.', [
        ['modus', 'صيغة تعايش عملي', 'اتفاق مرحلي ينظم العمل اليومي رغم بقاء الخلاف النظري', '🤝', 'Agree on clean water as a practical modus vivendi.', 'اتفقوا على المياه النظيفة كصيغة تعايش عملي.'],
        ['intractable', 'عويص ومستعصٍ ظاهرُه', 'نزاع طويل استنفد الحلول التقليدية المتعجلة', '🏔️', 'Stepwise confidence eases seemingly intractable deadlocks.', 'الثقة المتدرجة تخفف الجمود الذي يبدو مستعصياً.'],
        ['deescalate', 'يخفض التوتر تدريجياً', 'خطوات متبادلة تهدئ الاحتقان وتفتح الحوار', '🕊️', 'Verified gestures help deescalate border friction.', 'الإشارات الموثقة تساعد على خفض التوتر.'],
        ['bridging', 'بناء القناطر المشتركة', 'التركيز على مصالح الطفل والبيئة التي يقرها الجميع', '🌉', 'Pediatric care offers natural bridging priorities.', 'رعاية الأطفال توفر أولويات جامعة طبيعية.'],
      ]],
      ['Public Intellectual Responsibility', 'مسؤولية المثقف والخبير في النقاش العام', 'تقديم الدقة والأمل العملي بعيداً عن التشاؤم الكسول أو الدعاية.', 'كتابة مقال رأي مسؤول رفيع المستوى.', [
        ['steward', 'أمين على الكلمة العامة', 'الالتزام بالتحقق والإنصاف عند مخاطبة الجمهور', '✒️', 'Public scholars act as careful stewards of truth.', 'يعمل المثقفون كأمناء متأنين على الحقيقة.'],
        ['sensationalism', 'إثارة سطحية مفتعلة', 'تضخيم الخوف أو الخلاف لجذب المشاهدات السريعة', '📣', 'Reject cheap sensationalism for sober evidence.', 'ارفض الإثارة الرخيصة لصالح الأدلة الرصينة.'],
        ['nuance', 'حراسة الفروق الدقيقة', 'تذكير القارئ بالتفاصيل المهمة وسط الشعارات البسيطة', '🔍', 'Defend thoughtful nuance against loud slogans.', 'دافع عن الدقة المتأملة أمام الشعارات الصاخبة.'],
        ['constructive', 'بنّاء يقترح بدائل', 'لا يكتفي بالنقد بل يضع مسار إصلاح قابلاً للتطبيق', '🛠️', 'Pair sharp critique with constructive local steps.', 'اقرن النقد الحاد بخطوات محلية بناءة.'],
      ]],
      ['Urban Commons & Shared Civic Life', 'المشاع الحضري والحياة المدنية المشتركة', 'الساحات والحدائق والمكتبات التي يلتقي فيها الجميع دون حواجز طبقية.', 'الدفاع عن المساحات العامة المجانية في المدن.', [
        ['commons', 'مساحات عامة مشتركة', 'مرافق مفتوحة يرتادها الغني والفقير بكرامة متساوية', '🌳', 'Shaded plazas thrive as vibrant urban commons.', 'تزدهر الساحات المظللة كمشاع حضري حيوي.'],
        ['serendipity', 'لقاء وتعلّم عفوي جميل', 'فرص إيجابية تولد عندما يلتقي مختلف الجيران مصادفة', '✨', 'Libraries spark intellectual serendipity every afternoon.', 'المكتبات تشعل لقاءات معرفية عفوية كل عصر.'],
        ['accessible', 'متاح بلا رسوم إقصائية', 'انفتاح المساحة للأطفال وكبار السن والمشي الآمن', '♿', 'Keep coastal promenades cleanly accessible to all.', 'أبقِ الممرات الساحلية متاحة بنظافة للجميع.'],
        ['belonging', 'انتماء مشترك للمدينة', 'شعور السكان أن الحي بيتهم الأكبر الذي يرعونه', '🏡', 'Public gardens cultivate shared civic belonging.', 'تزرع الحدائق العامة انتماءً مدنياً مشتركاً.'],
      ]],
      ['Memory Institutions & Cultural Restitution', 'حفظ التراث العالمي واستعادة الذاكرة الثقافية', 'الرقمنة التشاركية للمخطوطات وتبادل المعرفة باحترام.', 'تحرير اتفاقية تعاون ثقافي بين المتاحف.', [
        ['restitution', 'رد الحقوق والمقتنيات الثقافية', 'إعادة المخطوطات والآثار أو بناء شراكات حفظ منصفة', '🏛️', 'Museums embrace respectful cultural restitution talks.', 'تحتضن المتاحف حوارات رد التراث باحترام.'],
        ['digitize', 'يرقمن لإتاحة عالمية', 'تصوير المخطوطات عالية الدقة لتتاح للباحثين في أوطانهم', '📸', 'Digitize fragile folios in shared public portals.', 'رقمن المخطوطات الهشة في بوابات عامة مشتركة.'],
        ['custodianship', 'رعاية وأمانة مشتركة', 'الاهتمام المشترك بصون الموروث الإنساني النادر', '🛡️', 'Joint custodianship unites conservation labs worldwide.', 'تجمع الرعاية المشتركة مختبرات الترميم عالمياً.'],
        ['living', 'تراث حي متصل بالحاضر', 'ربط الشباب اليوم بحرف وعلوم أجدادهم', '🌱', 'Keep archival wisdom connected to living classrooms.', 'أبقِ حكمة الأرشيف متصلة بالفصول الحية.'],
      ]],
      ['Moral Courage & Dissent in Organizations', 'الشجاعة الأخلاقية والاعتراض البنّاء داخل المؤسسات', 'قول الحقيقة للقيادة بأدب وثبات لحماية المستخدم والمؤسسة.', 'كتابة مذكرة تحذير مهنية شجاعة.', [
        ['courage', 'شجاعة أدبية هادئة', 'إبداء التحفظ الموثق رغم ضغط الإجماع الشكلي', '🦁', 'Quiet moral courage prevents costly groupthink.', 'الشجاعة الأدبية الهادئة تمنع انسياق الجماعة المكلف.'],
        ['groupthink', 'انسياق جماعي غير ناقد', 'موافقة الجميع صمتاً تجنباً لإزعاج القائد', '🐑', 'Invite structured dissent to shatter blind groupthink.', 'ادعُ لاعتراض منظم لكسر الانسياق الأعمى.'],
        ['integrity', 'استقامة تحفظ المؤسسة', 'حماية الثقة العامة على حساب الراحة اللحظية', '⚖️', 'Long-term brand safety depends on employee integrity.', 'تعتمد سلامة المؤسسة على نزاهة موظفيها.'],
        ['heed', 'يصغي ويعير اهتماماً', 'استقبال القيادة للتحذير الجاد وتصحيح المسار بشكر', '👂', 'Wise directors heed early engineering warnings.', 'يصغي المديرون الحكماء لتحذيرات الهندسة المبكرة.'],
      ]],
    ],
  },
  {
    prefix: 'c2-letters',
    unitGroupAr: 'الأدب العالمي وفن المقال الرفيع C2',
    emoji: '📚',
    items: [
      ['Micro-Tension in Modern Literary Fiction', 'التوتر الخفي الدقيق في الرواية الحديثة', 'كيف يعبّر التفصيل الصامت أو الحوار العادي عن صراع عميق.', 'قراءة المشهد الروائي بحساسية C2.', [
        ['subtext', 'دلالة مبطنة خلف الكلام', 'المعنى الحقيقي الذي يتجنب الشخصان قوله صراحة', '💭', 'Rich subtext vibrates beneath polite tea conversations.', 'يتردد المعنى الخفي تحت حوار الشاي المهذب.'],
        ['restraint', 'اقتصاد عاطفي آسر', 'عدم البوح المباشر بكل شعور بل ترك أثره يظهر في الفعل', '⚖️', 'Narrative restraint doubles emotional resonance.', 'الاقتصاد السردي يضاعف الصدى العاطفي.'],
        ['resonance', 'ارتداد شعوري متأخر', 'مشهد عادي تتجلى أهميته في الفصول الأخيرة', '🔔', 'Small early gestures earn deep closing resonance.', 'الإيماءات الصغيرة المبكرة تنال صدى ختامياً عميقاً.'],
        ['pacing', 'تحكّم دقيق في زمن السرد', 'إطالة اللحظة المهمة واختصار شهور عابرة في سطر', '⏱️', 'Masterful pacing expands seconds of realization.', 'الإيقاع البارع يمدّد ثواني الإدراك.'],
      ]],
      ['Biography, Memoir & Fallible Memory', 'السيرة والمذكرات وهشاشة الذاكرة البشرية', 'كيف يوثق الكاتب ما يذكره بصدق دون ادعاء كمال التذكر.', 'كتابة فصل مذكرات متوازن وأمين.', [
        ['fallible', 'معرض للسهو والخطأ', 'الاعتراف الإنساني بأن الذاكرة قد تغيّر التفاصيل', '🕰️', 'Memoirists admit fallible recall with refreshing honesty.', 'يعترف كتاب المذكرات بهشاشة التذكر بصدق مريح.'],
        ['candor', 'مكاشفة متزنة شجاعة', 'الصدق مع القارئ حول الإخفاقات كما النجاحات', '💬', 'Quiet candor distinguishes memorable biographies.', 'الصدق الهادئ يميز السير الذاتية الخالدة.'],
        ['retrospect', 'نظرة استعادية ناضجة', 'فهم معاني أحداث الشباب بعد مرور عقود', '🔙', 'In retrospect, tough years forged deepest friendships.', 'عند التأمل، صاغت السنوات الصعبة أعمق الصداقات.'],
        ['distill', 'يستقطر الحكمة من التجربة', 'تحويل ذكريات خاصة إلى تأمل إنساني جامع', '💎', 'Great memoirs distill years into enduring clarity.', 'تستقطر المذكرات الكبرى السنوات في صفاء باقٍ.'],
      ]],
      ['Travel Writing Beyond Postcards', 'أدب الرحلات العميق بعيداً عن الكليشيهات السياحية', 'الإنصات لحديث أهل البلد وتفاصيل المهن والطعام اليومي.', 'كتابة مقال رحلات أدبي نابض بالحياة.', [
        ['sojourn', 'إقامة متأنية في مكان', 'بقاء طويل نسبياً يتيح فهم إيقاع الحياة المحلية', '🏡', 'A month-long sojourn revealed neighborhood rhythms.', 'إقامة شهر كامل كشفت إيقاع الحي اليومي.'],
        ['observant', 'ثاقب الملاحظة صبور', 'يرى الجمال في حوار الخباز والمكتبي والقطار الصباحي', '👀', 'Observant travelers notice details guidebooks miss.', 'الرحالة اليقظون يلتقطون ما تغفله الأدلة.'],
        ['sense', 'روح المكان وطابعه الحي', 'نقل الرائحة والصوت والمناخ بكلمات محددة', '🌿', 'Specific nouns evoke genuine sense of place.', 'الأسماء المحددة تستحضر روح المكان الحقيقية.'],
        ['humility', 'تواضع الضيف المحترم', 'مقاربة الثقافات بتعلم وفضول لا بأحكام جاهزة', '🙏', 'Approach unfamiliar streets with attentive humility.', 'ادخل الشوارع الجديدة بتواضع منصت.'],
      ]],
      ['Dramatic Dialogue & Compression', 'الحوار المسرحي والتكثيف الدرامي', 'كتابة سطرين يكشفان التاريخ الكامل للعلاقة بين شخصيتين.', 'صياغة مشهد مسرحي متقن بالإنجليزية.', [
        ['compression', 'تكثيف درامي مشحون', 'تركيز الصراع والزمن في دقائق معدودة على الخشبة', '🎭', 'Stage dialogue thrives on rhythmic compression.', 'يزدهر الحوار المسرحي بالتكثيف الإيقاعي.'],
        ['beat', 'وقفة تحول درامي', 'لحظة صمت يتغير فيها اتجاه المشهد والشعور', '⏸️', 'A single pause beat shifts room tension.', 'وقفة واحدة تغير توتر القاعة بأكملها.'],
        ['foil', 'شخصية مرآة مقابلة', 'شخصية تبرز صفات البطل بالتباين السلوكي', '⚖️', 'Careful foils illuminate the lead’s quiet growth.', 'الشخصيات المقابلة تبرز نمو البطل الهادئ.'],
        ['cadence', 'وقع النطق على الخشبة', 'كلمات قصيرة واضحة المخارج تصل لآخر الصفوف', '🎙️', 'Test every monologue aloud for dramatic cadence.', 'اختبر كل مونولوج جهراً لاختبار إيقاعه.'],
      ]],
      ['Letters & Epistolary Elegance', 'فن الرسائل الأدبية وبلاغة المراسلات', 'الحفاظ على الحميمية والوضوح والجمال في الرسائل الطويلة.', 'كتابة رسالة شكر وتقدير رفيعة المستوى.', [
        ['epistolary', 'رسائلي / في قالب رسائل', 'أدب أو سرد يُبنى عبر الرسائل المتبادلة الصادقة', '✉️', 'Epistolary archives preserve intimate intellectual exchanges.', 'تحفظ أرشيفات الرسائل حوارات فكرية دافئة.'],
        ['solicitous', 'مهتم برفق ومودة', 'سؤال صادق يراعي حال المخاطب ومشاعره', '💛', 'Open personal notes with solicitous warmth.', 'افتتح رسائلك الشخصية باهتمام دافئ.'],
        ['gratitude', 'عرفان مصوغ بأناقة', 'شكر يذكر الأثر المحدد لا عبارات جوفاء عامة', '🙏', 'Specific gratitude honors a teacher’s patience.', 'الامتنان المحدد يكرم صبر المعلم.'],
        ['felicitous', 'موفق العبارة بديع الاختيار', 'لفظ جاء في أليق وأجمل موضع ممكن له', '✨', 'One felicitous phrase warms a long letter.', 'عبارة واحدة موفقة تدفئ رسالة طويلة.'],
      ]],
      ['Philosophical Nature Writing', 'أدب الطبيعة والتأمل البيئي الرفيع', 'دمج الدقة العلمية النباتية مع الدهشة الروحية الهادئة.', 'وصف موسم أو حديقة بمستوى C2.', [
        ['phenology', 'توقيت الظواهر الموسمية', 'رصد مواعيد الإزهار والهجرة والأمطار بدقة محبة', '🌸', 'Careful phenology diaries track spring arrivals.', 'يوميات المواسم الدقيقة ترصد قدوم الربيع.'],
        ['wonder', 'دهشة متجددة أمام الكون', 'إحساس طازج بالجمال رغم تكرار المشاهدة اليومية', '🌌', 'Scientific naming need not dull quiet wonder.', 'التسمية العلمية لا تطفئ الدهشة الهادئة.'],
        ['interwoven', 'متشابك كالنسيج الواحد', 'وعي عميق باعتماد الجذر والطير والغيمة على بعضهم', '🕸️', 'Nature essays reveal how lives stay interwoven.', 'تكشف مقالات الطبيعة كيف تتشابك الكائنات.'],
        ['stewardship', 'عهد حماية ومحبة للأرض', 'جمال يؤدي للرعاية لا لمجرد التغني العابر', '🌿', 'True appreciation deepens into gentle land stewardship.', 'التقدير الحقيقي ينضج إلى رعاية لطيفة للأرض.'],
      ]],
      ['Art Criticism: Describing the Ineffable', 'نقد الفنون التشكيلية ووصف ما يعجز عنه القول', 'تحويل التجربة اللونية والخطية إلى لغة نقدية مضيئة.', 'كتابة بطاقة نقدية للوحة أو منحوتة.', [
        ['ineffable', 'يفوق الوصف المباشر', 'شعور روحي أو جمالي أعمق من القوالب اللفظية المعتادة', '✨', 'Art critics circle the ineffable with precise analogies.', 'يقترب النقاد مما يفوق الوصف بتشبيهات دقيقة.'],
        ['composition', 'تكوين وتوزيع العناصر', 'انسجام الخطوط والكتل والفراغ داخل إطار اللوحة', '🖼️', 'Asymmetric composition injects dynamic energy.', 'التكوين غير المتناظر يبث طاقة حركية.'],
        ['luminosity', 'إشراق وشفافية لونية', 'انطباع ضوء داخلي يشعّ من طبقات اللون', '☀️', 'Thin glazing creates subtle oil luminosity.', 'الشفافية الدقيقة تصنع إشراقاً لونياً لطيفاً.'],
        ['evocation', 'استحضار واستدعاء وجداني', 'إيقاظ معنى أو ذاكرة في نفس الرائي بصمت', '💭', 'Minimal brush strokes achieve poignant evocation.', 'ضربات الفرشاة القليلة تحقق استحضاراً عميقاً.'],
      ]],
      ['Humor, Wit & Civilized Satire C2', 'الظَّرف وسرعة البديهة والفكاهة المتحضرة', 'استخدام التورية الخفيفة والتصغير اللبق لإذابة الجليد.', 'إضافة لمسة خفيفة ذكية في العروض الرسمية.', [
        ['wit', 'ذكاء لغوي سريع البديهة', 'ربط ذكي غير متوقع بين فكرتين يثير ابتسامة الإعجاب', '💡', 'Gentle wit keeps long lectures lively.', 'سرعة البديهة اللطيفة تبقي المحاضرات حية.'],
        ['levity', 'خفة روح متزنة', 'جرعة مرح مدروسة تخفف التوتر دون إخلال بالجدية', '🎈', 'Brief levity relaxes nervous conference audiences.', 'خفة الروح الموجزة تريح جمهور المؤتمرات المتوتر.'],
        ['repartee', 'مطارحة حوارية لبقة', 'رد سريع ذكي يحمل وداً وتقديراً للمحاور', '💬', 'Playful repartee shows true command of timing.', 'الردود اللطيفة السريعة تظهر تمكناً من التوقيت.'],
        ['selfdeprecating', 'مزاح متواضع حول الذات', 'ابتسامة على أخطائك البسيطة تكسب محبة الحضور', '😊', 'Light selfdeprecating humor warms formal stages.', 'المزاح المتواضع حول الذات يدفئ المنصات الرسمية.'],
      ]],
      ['Anthologies, Canon & Rediscovered Voices', 'المدونات الأدبية وإحياء الأصوات المنسية', 'اكتشاف شاعرات وكاتبات ومؤلفين من خارج المركزية التقليدية.', 'قراءة الأدب العالمي بأفق رحب ومنصف.', [
        ['anthology', 'مختارات أدبية جامعة', 'كتاب يجمع روائع منتقاة من عدة كتاب وعصور', '📚', 'Curate bilingual anthologies for senior learners.', 'أعد مختارات ثنائية اللغة للمتعلمين المتقدمين.'],
        ['canon', 'مدونة الأعمال الكلاسيكية المعتمدة', 'قائمة الكتب المؤثرة التي تُدرّس وتُناقش باستمرار', '🏛️', 'Broaden the canon with global translated classics.', 'وسّع المدونة بروائع عالمية مترجمة.'],
        ['recover', 'يستعيد صوتاً منسياً', 'إعادة نشر وتحقيق عمل مهم غاب عن الطباعة عقوداً', '🔎', 'Scholars recover vital nineteenth-century travelogues.', 'يستعيد الباحثون رحلات مهمة منسية.'],
        ['enduring', 'قيمة تتحدى النسيان', 'أعمال تعود للتألق لأن صدقها الفني لم يَبْلَ', '🌟', 'Truthful storytelling outlasts fleeting literary fashions.', 'السرد الصادق يعيش أطول من الصيحات العابرة.'],
      ]],
      ['Writing With Authority & Generosity', 'الكتابة بالسلطة المعرفية والكرم التعليمي', 'دعوة القارئ كشريك مفكر لا كمتلقٍ عاجز.', 'صياغة أسلوب كتابة يجعلك مرجعاً محبوباً.', [
        ['generosity', 'سخاء معرفي تجاه القارئ', 'توضيح الأمثلة والمراجع بسلاسة ترفع فهم الآخرين', '💛', 'Great writing treats readers with intellectual generosity.', 'الكتابة الراقية تعامل القارئ بسخاء معرفي.'],
        ['authority', 'مرجعية نابعة من الإتقان', 'ثقة هادئة سببها البحث العميق والتجربة الصادقة', '🎓', 'Quiet authority avoids loud exaggeration altogether.', 'المرجعية الهادئة تتجنب المبالغة الصاخبة تماماً.'],
        ['inviting', 'أسلوب مرحّب مفتوح', 'صياغة تقرّب المعاني العميقة لكل مجتهد', '🚪', 'Keep scholarly essays rigorous yet inviting.', 'أبقِ المقالات العلمية رصينة ومرحّبة.'],
        ['clarity', 'أعلى مراتب الإحسان البياني', 'أن يفهمك المتعلم في الدقيقة الأولى ثم يتعمق ساعة', '💎', 'Clarity is the highest courtesy a writer offers.', 'الوضوح أسمى لباقة يقدمها الكاتب.'],
      ]],
    ],
  },
  {
    prefix: 'c2-mastery',
    unitGroupAr: 'التمكّن التام والمناظرة الختامية C2',
    emoji: '🏆',
    items: [
      ['Structuring Championship Debates', 'بناء خطط المناظرات التنافسية العليا', 'توزيع الأدوار، تفنيد الأصول، وتحصين الخطاب أمام الأسئلة.', 'إدارة مناظرة كاملة بالإنجليزية بطلاقة C2.', [
        ['rebuttal', 'تفنيد متكامل منظم', 'الرد المباشر على ركائز الخصم لا أطراف كلامه', '⚖️', 'Deliver focused rebuttals in three crisp minutes.', 'قدّم تفنيداً مركزاً في ثلاث دقائق.'],
        ['burden', 'عبء الإثبات المنطقي', 'الالتزام بالبرهنة على ما تدّعيه لا الاكتفاء بالنفي', '🛡️', 'Acknowledge your logical burden of proof early.', 'أقرّ بعبء الإثبات المنطقي مبكراً.'],
        ['clash', 'نقطة الاشتباك الجوهرية', 'تحديد الموضع الحقيقي الذي تختلف فيه الرؤيتان', '⚡', 'Synthesize main points of clash for judges.', 'لخّص نقاط الاشتباك الجوهرية للجنة التحكيم.'],
        ['crystallize', 'يُبلور خلاصة النقاش', 'تجميع خيوط المناظرة في قرار أخير واضح', '💎', 'Crystallize why your core impact prevails.', 'بلور لماذا يرجّح أثر طرحك في النهاية.'],
      ]],
      ['Handling Hostile or Loaded Questions', 'التعامل الذكي مع الأسئلة الملغومة والحادة', 'إعادة تأطير الافتراض الكامن والرد بهدوء وقار.', 'اجتياز المقابلات الإعلامية الصعبة بسلام.', [
        ['presupposition', 'افتراض مسبق خفي في السؤال', 'فكرة مضمرة يمررها السائل وكأنها حقيقة مسلمة', '⚠️', 'Correct false presuppositions politely before answering.', 'صحح الافتراضات الخاطئة بلطف قبل الإجابة.'],
        ['reframe', 'يعيد تأطير السؤال', 'نقل النقاش للأساس الصحيح الأوسع دون تهرب', '🖼️', 'Reframe narrow traps around shared public safety.', 'أعد تأطير الفخاخ حول السلامة المشتركة.'],
        ['unflappable', 'ثابت الأعصاب لا يُستفز', 'هدوء نادر يمتص حدة الهجوم دون انفعال', '🧘', 'Remain unflappable under rapid follow-up presses.', 'ابقَ ثابت الأعصاب تحت ضغط المتابعات السريعة.'],
        ['pivot', 'انتقال رشيق للأهم', 'ربط سؤال فرعي بالنقطة الاستراتيجية الجوهرية', '↪️', 'Answer honestly, then pivot back to solutions.', 'أجب بصدق ثم انتقل لبيان الحلول.'],
      ]],
      ['Rapid Synthesis of Unseen Briefings', 'الاستيعاب والتلخيص السريع للملفات الجديدة', 'استخلاص التوصية والمخاطر من تقرير طويل في دقائق.', 'الاستعداد للاجتماعات العليا غير المعلنة مسبقاً.', [
        ['triage', 'فرز سريع للمعلومات', 'تمييز الأرقام الحاسمة من الملاحق الثانوية فوراً', '📊', 'Triage thirty-page memos efficiently in ten minutes.', 'افرز مذكرة من ثلاثين صفحة بكفاءة في عشر دقائق.'],
        ['salient', 'نقاط بارزة حاسمة', 'الخلاصات الثلاث التي تغيّر قرار الاجتماع اليوم', '📌', 'Extract the three most salient policy risks.', 'استخرج أبرز ثلاثة مخاطر سياساتية.'],
        ['synthesize', 'دمج سريع محكم', 'صياغة توصية متوازنة من معطيات متفرقة', '🧬', 'Synthesize raw tables into clear oral takeaways.', 'ادمج الجداول في خلاصة شفهية واضحة.'],
        ['decisive', 'توصية عملية حاسمة', 'طرح خيار محدد مع ذكر سببه وكلفة البدائل', '🎯', 'End briefings with one decisive recommendation.', 'اختم الإحاطة بتوصية واحدة حاسمة.'],
      ]],
      ['Cross-Disciplinary Translation: Tech to Boardroom', 'ترجمة التفاصيل التقنية لقرارات الإدارة العليا', 'توضيح المخاطر السيبرانية والمالية دون إغراق في الرموز.', 'بناء جسر لغة بين المهندسين والمديرين.', [
        ['translate', 'يترجم بلغة القرار', 'تحويل زمن الاستجابة إلى أثر على رضا المتعلمين', '🌉', 'Translate latency metrics into clear retention impact.', 'حوّل مقاييس الاستجابة لأثر على بقاء المتعلمين.'],
        ['exposition', 'عرض وشرح منظّم', 'تدرج سلس ينقل غير المختص لفهم المعادلة', '📖', 'Clear exposition respects every colleague’s time.', 'الشرح المنظم يحترم وقت كل زميل.'],
        ['tradeoff', 'موازنة الكلفة والسرعة', 'توضيح ما يتطلبه كل خيار تقني بصدق', '⚖️', 'Present architectural tradeoffs without scary jargon.', 'اعرض المقايضات المعمارية دون مصطلحات مربكة.'],
        ['confidence', 'ثقة متبادلة بين الفرق', 'تواصل شفاف يمنع التوتر بين الأقسام', '🤝', 'Shared plain English builds deep cross-team trust.', 'الإنجليزية الواضحة تبني ثقة عميقة بين الفرق.'],
      ]],
      ['Phonetics, Accent Clarity & Rhythm Fine-Tuning', 'صقل النطق والإيقاع والتنغيم الطبيعي C2', 'ضبط نبرة الكلمات المركبة، الربط الصوتي بين الكلمات، والتوكيد الدلالي.', 'رفع وضوح نطقك في كل البيئات الدولية.', [
        ['prosody', 'تنغيم وإيقاع الجملة', 'تلوين الصوت الطبيعي الذي يكشف السؤال والتعجب والحسم', '🎙️', 'Natural prosody clarifies meaning across long clauses.', 'التنغيم الطبيعي يوضح المعنى في الجمل الطويلة.'],
        ['articulation', 'وضوح مخارج الحروف', 'نطق متزن وسلس يسهل فهمه لكل المستمعين عالمياً', '🗣️', 'Crisp articulation wins international clarity over speed.', 'وضوح النطق يغلب السرعة في المحافل الدولية.'],
        ['stress', 'نبر المقطع الصحيح', 'تمييز الاسم من الفعل بتغيير موضع الضغط الصوتي', '🔊', 'Check syllable stress on record and present.', 'انتبه لموضع النبر في الكلمات مزدوجة النطق.'],
        ['elision', 'وصل وإدغام طبيعي', 'انسياب الأصوات المتجاورة دون تقطيع آلي متكلف', '🌊', 'Listen closely to notice gentle natural elision.', 'استمع بدقة لملاحظة الوصل الصوتي اللطيف.'],
      ]],
      ['Editorial Review of Bilingual Curricula', 'المراجعة التحريرية العليا للمناهج ثنائية اللغة', 'ضمان الاتساق، التدرج الأوروبي، وصحة السياق التربوي.', 'تدقيق وحدة تعليمية كاملة بمعايير C2.', [
        ['coherence', 'ترابط المنهج الكلي', 'تدرج منطقي من A1 حتى C2 بلا قفزات مربكة', '🧩', 'Verify pedagogical coherence across six levels.', 'تحقق من الترابط التربوي عبر ستة مستويات.'],
        ['pedagogical', 'تربوي تعليمي السمت', 'اختيار المثال والتمرين الذي يعلّم لا الذي يستعرض', '🎓', 'Keep every drill pedagogically purposeful.', 'أبقِ كل تمرين ذا غاية تعليمية واضحة.'],
        ['audit', 'مراجعة جودة شاملة', 'فحص النصوص والصوتيات والترجمات بحثاً عن أي شائبة', '🔎', 'Run rigorous audits across all six hundred topics.', 'أجرِ مراجعة صارمة عبر جميع المواضيع الستمائة.'],
        ['standard', 'معيار ذهبي للجودة', 'التزام ثابت لا يتنازل عن الدقة والوضوح والاحترام', '🏆', 'Uphold a golden clarity standard everywhere.', 'حافظ على معيار الوضوح الذهبي في كل درس.'],
      ]],
      ['Spontaneous Keynote & Moderation Craft', 'فن إدارة الندوات والكلمات الافتتاحية العفوية', 'الربط بين المتحدثين، تلخيص أسئلة القاعة، وحفظ الوقت بلباقة.', 'قيادة جلسة حوارية عالمية بنجاح.', [
        ['moderate', 'يدير الجلسة بحصافة', 'موازنة أوقات الضيوف وتشجيع الحوار الحقيقي لا الترويج', '🎙️', 'Skillful hosts moderate panels with generous grace.', 'يدير المضيفون الندوات برحابة صدر ولطف.'],
        ['segue', 'انتقال رشيق بين المحاور', 'ربط كلمة ضيف بسؤال للضيف التالي بطبيعية', '🔗', 'Use smooth segues linking economics to schooling.', 'استخدم انتقالات سلسة تربط الاقتصاد بالتعليم.'],
        ['summarize', 'تكثيف أسئلة الجمهور', 'اختصار سؤال طويل من القاعة إلى جوهره في جملة', '✂️', 'Summarize rambling floor questions courteously.', 'لخّص أسئلة الجمهور المطولة بلباقة.'],
        ['keynote', 'كلمة رئيسية جامعة', 'خطاب افتتاحي يحدد نغمة المؤتمر وغايته النبيلة', '🏛️', 'Deliver a unifying keynote celebrating lifelong learning.', 'ألقِ كلمة افتتاحية جامعة تحتفي بالتعلم المستمر.'],
      ]],
      ['Independent Mastery: Teaching Others in English', 'ذروة التعلم: تدريس وتوجيه الآخرين بالإنجليزية', 'تحويل خبرتك الطويلة إلى شروح واضحة تلهم المبتدئين.', 'شرح قاعدة معقدة لمبتدئ ببساطة.', [
        ['demystify', 'يزيل الغموض ويبسّط', 'تذليل المفاهيم المخيفة لتصبح مألوفة ومحببة', '💡', 'Great mentors demystify complex English phrasing.', 'يزيل الموجهون غموض التراكيب الإنجليزية المعقدة.'],
        ['scaffold', 'يبني سلم التدرج الداعم', 'تقديم دعم مرحلي يُرفع تدريجياً مع ثقة المتعلم', '🪜', 'Scaffold hard drills calmly step by step.', 'ابنِ التمارين الصعبة بتدرج هادئ خطوة بخطوة.'],
        ['patience', 'سعة صدر المعلم الحكيم', 'الاحتفاء بالمحاولة وتصحيح الخطأ دون إحباط', '🌱', 'Teach with patient warmth remembering day one.', 'علّم بدفء صبور متذكراً يومك الأول.'],
        ['pass', 'ينقل الشعلة والخبرة', 'استمرار سلسلة العلم حين يصبح المتعلم معلماً', '🔥', 'Pass fluency forward to new learners worldwide.', 'انقل الطلاقة لمتعلمين جدد حول العالم.'],
      ]],
      ['Sustaining C2 Fluency Across Decades', 'صيانة الإتقان التام C2 وتغذية الذوق مدى الحياة', 'القراءة الواسعة، المراجعة المتباعدة، والاستماع لمصادر متنوعة.', 'بناء نظام حياة ثقافي باللغتين.', [
        ['immerse', 'يعيش في رحاب اللغة', 'قراءة الأدب والعلوم والاستماع للوثائقيات بعفوية', '🌊', 'Immerse naturally in essays, theater, and podcasts.', 'انغمس بطبيعية في المقالات والمسرح والبودكاست.'],
        ['sharpen', 'يشحذ البصيرة واللفظ', 'تدوين العبارات الجميلة ومراجعتها دورياً في SRS', '✒️', 'Sharpen active recall weekly on subtle idioms.', 'اشحذ الاسترجاع النشط أسبوعياً للتعبيرات الدقيقة.'],
        ['curate', 'ينتقي مصادره بعناية', 'تفضيل الجودة الرصينة على الضجيج الرقمي العابر', '📚', 'Curate thoughtful voices across journals and radio.', 'انتقِ أصواتاً رصينة عبر الدوريات والإذاعة.'],
        ['horizon', 'أفق مفتوح لا ينغلق', 'إدراك أن اللغة بحر يتجدد معنا في كل مرحلة عمرية', '🌅', 'Maintain fresh curiosity beyond every milestone.', 'حافظ على فضول متجدد بعد كل محطة.'],
      ]],
      ['600-Lesson Completion: The Polyglot Mindset', 'تتويج 600 درس: عقلية المتقن متعدد اللغات C2', 'الاحتفاء بالرحلة الكاملة من منزل A1 إلى بلاغة C2 وتطبيقها في خدمة المعرفة.', 'استثمار إتقانك في الإبداع والبحث والتواصل الإنساني.', [
        ['triumph', 'إنجاز مشرّف متكامل', 'قطف ثمرة مئات الساعات من المثابرة المنظمة', '🏆', 'Six hundred completed lessons mark a quiet triumph.', 'ستمائة درس مكتمل تمثل إنجازاً هادئاً مشرّفاً.'],
        ['fluent', 'متمكن طليق اللسان والقلم', 'تعبير طبيعي واثق في القراءة والكتابة والاستماع والحديث', '🎙️', 'Stand proud as a fluent bilingual communicator.', 'قف فخوراً كمتواصل طليق ثنائي اللغة.'],
        ['bridge', 'صانع جسور بين الثقافات', 'نقل حكمة العرب والعالم ذهاباً وإياباً بصدق وإبداع', '🌉', 'Serve as an honest cultural bridge worldwide.', 'كن جسراً ثقافياً صادقاً حول العالم.'],
        ['continuum', 'مسيرة مستمرة متصلة', 'تحول العلم إلى أسلوب حياة متجدد لا ينقطع', '♾️', 'Celebrate fluency as an ever-unfolding continuum.', 'احتفِ بالطلاقة كمسيرة متجددة باستمرار.'],
      ]],
    ],
  },
];

const C2_PART2_SPECS: CompactLessonSpec[] = C2_PART2_GROUPS.flatMap((grp) =>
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

export const C2_TOPICS_PART2 = hydrateLevelLessons('C2', C2_PART2_SPECS);
