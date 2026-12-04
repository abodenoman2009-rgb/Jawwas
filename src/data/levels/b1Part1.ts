import { hydrateLevelLessons, type CompactLessonSpec } from './lessonSchema';

type CompactEntry = [
  string,
  string,
  string,
  string,
  Array<[string, string, string, string, string, string, string?]>,
];

const B1_PART1_GROUPS: Array<{
  prefix: string;
  unitGroupAr: string;
  emoji: string;
  items: CompactEntry[];
}> = [
  {
    prefix: 'b1-work',
    unitGroupAr: 'العمل والدراسة',
    emoji: '💼',
    items: [
      ['Work & Schedules', 'إدارة العمل والمواعيد', 'تنظيم الاجتماعات والمواعيد النهائية بوضوح.', 'التحدث عن مهامك الأسبوعية في العمل.', [
        ['meeting', 'اجتماع', 'لقاء لمناقشة خطة العمل', '🗓️', 'The meeting starts in ten minutes.', 'يبدأ الاجتماع خلال عشر دقائق.', '/ˈmiːtɪŋ/'],
        ['schedule', 'جدول زمني', 'ترتيب المواعيد والمهام اليومية', '📋', 'Review the weekly team schedule.', 'راجع الجدول الأسبوعي للفريق.', '/ˈskedʒuːl/'],
        ['deadline', 'الموعد النهائي', 'آخر وقت لتسليم المشروع', '⏳', 'We met every project deadline.', 'التزمنا بكل موعد نهائي للمشروع.', '/ˈdedlaɪn/'],
        ['colleague', 'زميل عمل', 'شخص يشاركك العمل في المؤسسة', '🤝', 'Collaborate with your colleague.', 'تعاون مع زميلك في العمل.', '/ˈkɑːliːɡ/'],
      ]],
      ['Job Interviews Prep', 'التحضير لمقابلات العمل', 'تقديم مهاراتك وخبراتك السابقة بثقة.', 'الإجابة عن أسئلة المقابلة الشائعة.', [
        ['resume', 'السيرة الذاتية', 'ملخص الخبرات والتعليم للعمل', '📄', 'Update your resume before applying.', 'حدّث سيرتك الذاتية قبل التقديم.'],
        ['strength', 'نقطة قوة', 'مهارة مميزة تتقنها وتفيد العمل', '💪', 'Problem solving is my main strength.', 'حل المشكلات هو نقطة قوتي الأساسية.'],
        ['candidate', 'مرشح للوظيفة', 'متقدم يخضع للتقييم والاختيار', '🧑‍💼', 'Each candidate answered three questions.', 'أجاب كل مرشح عن ثلاثة أسئلة.'],
        ['qualify', 'يتأهل', 'استيفاء شروط الوظيفة المطلوبة', '🎓', 'Her experience helps her qualify.', 'خبرتها تساعدها على التأهل.'],
      ]],
      ['Teamwork & Roles', 'العمل الجماعي وتوزيع الأدوار', 'التنسيق بين أعضاء الفريق لتنفيذ هدف مشترك.', 'وصف مسؤوليتك داخل الفريق.', [
        ['collaborate', 'يتعاون', 'العمل المشترك لتحقيق نتيجة أفضل', '🤝', 'Departments collaborate on new launches.', 'تتعاون الأقسام في الإطلاقات الجديدة.'],
        ['assign', 'يُكلّف بمهمة', 'تحديد مسؤولية معينة لشخص', '📌', 'The lead will assign daily roles.', 'سيوزع القائد الأدوار اليومية.'],
        ['coordinate', 'ينسّق', 'تنظيم العمل بين عدة أشخاص', '🔗', 'Let us coordinate our presentation slides.', 'لننسّق شرائح العرض التقديمي.'],
        ['contribute', 'يساهم', 'تقديم إضافة مفيدة للمجموعة', '🌟', 'Everyone can contribute useful ideas.', 'يمكن للجميع المساهمة بأفكار مفيدة.'],
      ]],
      ['Remote Work & Calls', 'العمل عن بُعد والاجتماعات الرقمية', 'إدارة المكالمات المرئية وتحديد المهام من المنزل.', 'التواصل الاحترافي عبر الإنترنت.', [
        ['remote', 'عن بُعد', 'العمل خارج مقر الشركة عبر الشبكة', '💻', 'Remote work saves commuting hours.', 'العمل عن بُعد يوفر ساعات التنقل.'],
        ['microphone', 'ميكروفون', 'جهاز نقل الصوت في المكالمة', '🎙️', 'Mute your microphone while listening.', 'اكتم الميكروفون أثناء الاستماع.'],
        ['agenda', 'جدول أعمال', 'قائمة النقاط التي سيناقشها الاجتماع', '📝', 'Send the meeting agenda early.', 'أرسل جدول أعمال الاجتماع مبكراً.'],
        ['summary', 'ملخص الاجتماع', 'خلاصة القرارات والخطوات التالية', '📑', 'Share a short summary afterward.', 'شارك ملخصاً قصيراً بعد ذلك.'],
      ]],
      ['Time Management', 'إدارة الوقت وتحديد الأولويات', 'التغلب على المشتتات وتقسيم المشاريع.', 'وضع خطة عمل واقعية.', [
        ['focus', 'تركيز', 'توجيه الانتباه لمهمة واحدة', '🎯', 'Deep focus finishes hard tasks faster.', 'التركيز العميق ينهي المهام الصعبة أسرع.'],
        ['distraction', 'مشتت انتباه', 'شيء يقطع تركيزك أثناء العمل', '📵', 'Silence notifications to avoid distraction.', 'اكتم الإشعارات لتجنب التشتت.'],
        ['estimate', 'يقدّر الوقت', 'حساب المدة المتوقعة لإنجاز عمل', '⏱️', 'Estimate two hours for revision.', 'قدّر ساعتين للمراجعة.'],
        ['milestone', 'مرحلة رئيسية', 'محطة إنجاز مهمة في المشروع', '🚩', 'Celebrate reaching every major milestone.', 'احتفل ببلوغ كل مرحلة رئيسية.'],
      ]],
      ['Career Growth & Training', 'التطور المهني والتدريب المستمر', 'اكتساب مهارات جديدة وطلب التوجيه.', 'التعبير عن طموحك المهني.', [
        ['mentor', 'مرشد مهني', 'شخص ذو خبرة يوجهك نحو التطور', '🧭', 'A good mentor shares honest feedback.', 'المرشد الجيد يشارك ملاحظات صادقة.'],
        ['workshop', 'ورشة عمل', 'جلسة تطبيقية لتعلم مهارة عملية', '🛠️', 'Join Friday’s communication workshop.', 'انضم إلى ورشة التواصل يوم الجمعة.'],
        ['promote', 'يرقّي وظيفياً', 'منح منصب أعلى ومسؤولية أكبر', '📈', 'Hard work helps teams promote talent.', 'العمل الجاد يدفع لترقية الكفاءات.'],
        ['ambition', 'طموح', 'رغبة قوية في التقدم والنجاح', '🚀', 'Clear ambition guides your career.', 'الطموح الواضح يوجه مسارك المهني.'],
      ]],
      ['University Life & Research', 'الحياة الجامعية والبحث', 'إعداد البحوث وتنظيم المحاضرات.', 'وصف مشروع جامعي أو مقرر دراسي.', [
        ['lecture', 'محاضرة', 'درس أكاديمي يقدمه أستاذ جامعي', '🎓', 'Take concise notes during the lecture.', 'دوّن ملاحظات موجزة أثناء المحاضرة.'],
        ['assignment', 'تكليف دراسي', 'مهمة بحثية أو كتابية بموعد تسليم', '📚', 'Submit the assignment before midnight.', 'سلّم التكليف قبل منتصف الليل.'],
        ['research', 'بحث علمي', 'دراسة منظمة للوصول إلى نتائج موثوقة', '🔬', 'Reliable sources strengthen your research.', 'المصادر الموثوقة تقوي بحثك.'],
        ['grade', 'درجة / تقدير', 'تقييم مستوى الأداء في المادة', '📝', 'Steady review improves every grade.', 'المراجعة المنتظمة تحسن كل درجة.'],
      ]],
      ['Office Tools & Reports', 'التقارير والأدوات المكتبية', 'إعداد الجداول والعروض والوثائق الرسمية.', 'تنظيم ملفات المشروع ومشاركتها.', [
        ['spreadsheet', 'جدول بيانات', 'ملف لحساب الأرقام وتنظيم القوائم', '📊', 'Track expenses in a spreadsheet.', 'تتبع المصروفات في جدول بيانات.'],
        ['draft', 'مسودة أولية', 'نسخة مبدئية قابلة للتعديل والتطوير', '✍️', 'Write a rough draft first.', 'اكتب مسودة أولية أولاً.'],
        ['revise', 'ينقّح / يراجع', 'تحسين النص وتصحيح الأخطاء', '🔍', 'Revise the report before sending.', 'نقّح التقرير قبل إرساله.'],
        ['approve', 'يعتمد / يوافق', 'إعطاء الموافقة الرسمية على الخطة', '✅', 'Management must approve the budget.', 'يجب أن تعتمد الإدارة الميزانية.'],
      ]],
      ['Customer Support Basics', 'خدمة العملاء وحل استفساراتهم', 'الاستماع لشكوى العميل وتقديم حل عملي.', 'التحدث بهدوء واحترافية مع العملاء.', [
        ['inquiry', 'استفسار', 'سؤال يطلبه العميل عن خدمة', '❓', 'Answer every customer inquiry quickly.', 'أجب عن كل استفسار بسرعة.'],
        ['resolve', 'يحل مشكلة', 'إيجاد حل نهائي يرضي الطرفين', '🛠️', 'We resolved the shipping issue.', 'حللنا مشكلة الشحن.'],
        ['courtesy', 'لباقة واحترام', 'التعامل بأسلوب مهذب دائماً', '🤝', 'Treat callers with steady courtesy.', 'عامل المتصلين بلباقة دائمة.'],
        ['satisfied', 'راضٍ', 'سعيد بالخدمة أو الحل المقدم', '😊', 'Ensure clients feel completely satisfied.', 'تأكد من رضا العملاء التام.'],
      ]],
      ['Freelancing & Contracts', 'العمل الحر والاتفاقيات', 'تحديد نطاق العمل والدفعات وموعد التسليم.', 'مناقشة شروط مشروع مستقل.', [
        ['client', 'عميل', 'شخص أو شركة تطلب خدمتك', '💼', 'Send clear updates to your client.', 'أرسل تحديثات واضحة لعميلك.'],
        ['invoice', 'فاتورة مالية', 'مستند يوضح قيمة الخدمة المستحقة', '🧾', 'Issue the invoice after completion.', 'أصدر الفاتورة بعد الإنجاز.'],
        ['agreement', 'اتفاقية', 'تفاهم مكتوب حول الحقوق والواجبات', '📑', 'Sign a written project agreement.', 'وقّع اتفاقية مشروع مكتوبة.'],
        ['deliverable', 'مخرج مطلوب', 'العمل النهائي المتفق على تسليمه', '📦', 'List every project deliverable clearly.', 'حدد كل مخرج مطلوب بوضوح.'],
      ]],
    ],
  },
  {
    prefix: 'b1-travel',
    unitGroupAr: 'السفر المستقل',
    emoji: '🧭',
    items: [
      ['Independent Itinerary', 'تخطيط برنامج السفر المستقل', 'ترتيب المواصلات والمعالم والميزانية بنفسك.', 'بناء جدول رحلة مرن لثلاثة أيام.', [
        ['itinerary', 'جدول الرحلة', 'خطة الأوقات والوجهات اليومية', '🗺️', 'Check the printed travel itinerary.', 'راجع جدول الرحلة المطبوع.'],
        ['destination', 'وجهة السفر', 'المدينة أو البلد الذي تقصده', '📍', 'Kyoto is our next destination.', 'كيوتو هي وجهتنا القادمة.'],
        ['explore', 'يستكشف', 'التجول لاكتشاف أماكن جديدة', '🧭', 'Explore old neighborhoods on foot.', 'استكشف الأحياء القديمة سيراً.'],
        ['flexible', 'مرن', 'قابل للتعديل عند تغير الظروف', '🔄', 'Keep your afternoon plan flexible.', 'اجعل خطة الظهيرة مرنة.'],
      ]],
      ['Border & Transit Connections', 'الرحلات المترابطة والترانزيت', 'التحويل بين القطارات والرحلات الدولية.', 'التعامل مع تبديل المحطات بسهولة.', [
        ['connection', 'رحلة ربط', 'انتقال من وسيلة نقل لأخرى', '✈️', 'Do not miss your flight connection.', 'لا تفوّت رحلة الربط الخاصة بك.'],
        ['terminal', 'صالة المطار', 'مبنى مخصص لمجموعة من الرحلات', '🛫', 'Take the shuttle to Terminal Two.', 'اركب الحافلة إلى الصالة الثانية.'],
        ['layover', 'توقف مؤقت', 'انتظار بين رحلتين في مطار وسيط', '⏳', 'We had a three-hour layover.', 'كان لدينا توقف لمدة ثلاث ساعات.'],
        ['customs', 'نقطة الجمارك', 'إجراءات التصريح بالبضائع', '🛂', 'Declare items at customs honestly.', 'صرّح بالأغراض في الجمارك بأمانة.'],
      ]],
      ['Booking Accommodations', 'مقارنة خيارات الإقامة', 'اختيار الفندق أو الشقة الفندقية حسب التقييم والموقع.', 'السؤال عن المرافق قبل الحجز.', [
        ['accommodation', 'سكن وإقامة', 'مكان تقيم فيه خلال السفر', '🏨', 'Book accommodation near public transit.', 'احجز إقامة قرب المواصلات العامة.'],
        ['amenities', 'مرافق وخدمات', 'مزايا مثل الواي فاي والإفطار', '📶', 'Check room amenities before paying.', 'تحقق من مرافق الغرفة قبل الدفع.'],
        ['hostel', 'نُزُل اقتصادي', 'إقامة مشتركة بميزانية منخفضة', '🛏️', 'Travelers meet at friendly hostels.', 'يلتقي المسافرون في النُّزُل الودودة.'],
        ['refundable', 'قابل للاسترداد', 'حجز يمكن إلغاؤه واستعادة المال', '💳', 'Choose a refundable hotel rate.', 'اختر سعر فندق قابلاً للاسترداد.'],
      ]],
      ['Cultural Etiquette Abroad', 'آداب السفر واحترام الثقافات', 'التعرف على العادات المحلية والتصرف باحترام.', 'التكيف بلطف مع تقاليد البلد المضيف.', [
        ['culture', 'ثقافة', 'عادات وفنون وتقاليد مجتمع ما', '🌍', 'Respect local culture everywhere.', 'احترم الثقافة المحلية في كل مكان.'],
        ['custom', 'عُرف وتقليد', 'سلوك اجتماعي متبع في بلد معين', '🙏', 'Learn greeting customs before arriving.', 'تعلّم أعراف التحية قبل الوصول.'],
        ['gesture', 'إشارة جسدية', 'حركة باليد أو الرأس لها معنى', '👋', 'Check what hand gestures mean.', 'تحقق من معنى إشارات اليد.'],
        ['polite', 'مراعاة الذوق', 'الحرص على عدم إزعاج الآخرين', '😊', 'Lower your voice in quiet places.', 'اخفض صوتك في الأماكن الهادئة.'],
      ]],
      ['Handling Travel Emergencies', 'طوارئ السفر وفقدان الوثائق', 'التصرف الهادئ عند ضياع الجواز أو الحقيبة.', 'طلب المساعدة الرسمية والسفارة.', [
        ['embassy', 'سفارة', 'التمثيل الرسمي لبلدك في الخارج', '🏛️', 'Contact your embassy if passports vanish.', 'تواصل مع سفارتك إذا فُقد الجواز.'],
        ['replace', 'يستبدل / يستخرج بديلاً', 'إصدار وثيقة جديدة مكان المفقودة', '📄', 'Apply to replace a lost card.', 'تقدّم لاستبدال البطاقة المفقودة.'],
        ['claim', 'مطالبة تأمين', 'طلب تعويض رسمي عن ضرر أو ضياع', '🧾', 'File a baggage claim immediately.', 'قدّم مطالبة أمتعة فوراً.'],
        ['assist', 'يساعد رسمياً', 'تقديم دعم عاجل في موقف صعب', '🆘', 'Staff will assist stranded travelers.', 'سيساعد الموظفون المسافرين العالقين.'],
      ]],
      ['Eco-Tourism & Nature Travel', 'السياحة البيئية وحماية الطبيعة', 'زيارة المحميات مع الحفاظ على نظافتها.', 'اختيار أنشطة تحترم البيئة.', [
        ['reserve', 'محمية طبيعية', 'منطقة محمية للحياة البرية', '🦌', 'Stay on paths inside the reserve.', 'التزم بالمسارات داخل المحمية.'],
        ['wildlife', 'حياة برية', 'الحيوانات والطيور في بيئتها الطبيعية', '🦅', 'Observe wildlife from a distance.', 'راقب الحياة البرية عن بُعد.'],
        ['preserve', 'يصون / يحفظ', 'حماية الأماكن الطبيعية من التلف', '🌱', 'Preserve clean beaches for everyone.', 'حافظ على الشواطئ النظيفة للجميع.'],
        ['footprint', 'أثر بيئي', 'التأثير الناتج عن استهلاك الموارد', '👣', 'Reduce your travel carbon footprint.', 'قلل أثرك الكربوني أثناء السفر.'],
      ]],
      ['Navigating Airports Alone', 'الانتقال داخل المطارات الكبرى', 'قراءة اللوحات الإلكترونية والتنقل بالقطار الداخلي.', 'متابعة تحديثات البوابات بثقة.', [
        ['departure', 'المغادرة', 'قسم إقلاع الرحلات', '🛫', 'Proceed to the departure lounge.', 'توجه إلى صالة المغادرة.'],
        ['security', 'التفتيش الأمني', 'فحص الحقائب قبل الدخول للبوابات', '🛃', 'Remove laptops at security check.', 'أخرج الحواسيب عند التفتيش الأمني.'],
        ['announcement', 'إعلان صوتي', 'تنبيه للركاب عبر مكبرات الصوت', '📢', 'Listen to gate change announcements.', 'انتبه لإعلانات تغيير البوابة.'],
        ['currency', 'عملة أجنبية', 'النقود المستخدمة في بلد الوجهة', '💱', 'Exchange small currency before landing.', 'بدّل عملة بسيطة قبل الهبوط.'],
      ]],
      ['Local Markets & Bargaining', 'الأسواق الشعبية والتفاوض على السعر', 'السؤال عن الحرف اليدوية والاتفاق على سعر عادل.', 'التسوق بأسلوب لطيف في الأسواق التقليدية.', [
        ['craft', 'حرفة يدوية', 'منتج مصنوع بمهارة اليد', '🏺', 'This wooden bowl is a local craft.', 'هذا الوعاء الخشبي حرفة محلية.'],
        ['bargain', 'يتفاوض على السعر', 'مناقشة السعر بلطف للوصول لرقم مناسب', '🤝', 'Tourists often bargain at bazaars.', 'يتفاوض السياح غالباً في الأسواق.'],
        ['authentic', 'أصلي / تراثي', 'حقيقي غير مقلد', '✨', 'Buy authentic spices from local farms.', 'اشترِ توابل أصلية من المزارع المحلية.'],
        ['reasonable', 'معقول / مناسب', 'سعر عادل مقبول للطرفين', '⚖️', 'That sounds like a reasonable offer.', 'يبدو ذلك عرضاً معقولاً.'],
      ]],
      ['Boat & Ferry Travel', 'السفر البحري والعبارات', 'ركوب السفن والاطلاع على قواعد السلامة.', 'وصف رحلة بحرية قصيرة.', [
        ['ferry', 'عبّارة بحرية', 'سفينة تنقل الركاب والسيارات', '⛴️', 'Take the morning ferry across.', 'اركب العبّارة الصباحية للضفة الأخرى.'],
        ['harbor', 'ميناء', 'مكان ترسو فيه السفن والقوارب', '⚓', 'Boats anchor safely in the harbor.', 'ترسو القوارب بأمان في الميناء.'],
        ['deck', 'سطح السفينة', 'المساحة المفتوحة أعلى السفينة', '🌊', 'Watch seagulls from the top deck.', 'شاهد النوارس من السطح العلوي.'],
        ['lifejacket', 'سترة نجاة', 'سترة طافية للسلامة البحرية', '🦺', 'Know where lifejackets are stored.', 'اعرف مكان حفظ سترات النجاة.'],
      ]],
      ['Writing a Travel Blog', 'تدوين يوميات السفر', 'تلخيص تجربتك ومشاركة نصائح للمسافرين.', 'كتابة فقرة وصفية جذابة عن رحلة.', [
        ['recommend', 'يوصي بـ', 'ترشيح مكان أو مطعم للآخرين', '👍', 'I highly recommend that coastal cafe.', 'أوصي بشدة بذلك المقهى الساحلي.'],
        ['highlight', 'أبرز لحظة', 'أجمل ما حدث خلال الرحلة', '🌟', 'Visiting the valley was the highlight.', 'كانت زيارة الوادي أبرز لحظة.'],
        ['memorable', 'لا يُنسى', 'يترك أثراً جميلاً في الذاكرة', '📸', 'We shared a memorable sunset.', 'تشاركنا غروب شمس لا يُنسى.'],
        ['tip', 'نصيحة عملية', 'معلومة مختصرة تفيد المسافر', '💡', 'Share packing tips with readers.', 'شارك نصائح تجهيز الحقائب مع القراء.'],
      ]],
    ],
  },
  {
    prefix: 'b1-opinion',
    unitGroupAr: 'الرأي والنقاش',
    emoji: '💭',
    items: [
      ['Expressing Clear Opinions', 'التعبير عن الرأي الشخصي', 'استخدام عبارات مثل In my view وI believe.', 'طرح رأيك بهدوء مع ذكر سبب.', [
        ['believe', 'يعتقد / يؤمن', 'تبني رأي أو قناعة شخصية', '💭', 'I believe daily practice works best.', 'أعتقد أن الممارسة اليومية هي الأنجح.'],
        ['perspective', 'وجهة نظر', 'زاوية رؤية الشخص للموضوع', '👁️', 'Consider another perspective calmly.', 'تأمل وجهة نظر أخرى بهدوء.'],
        ['convinced', 'مقتنع', 'لديه قناعة واضحة بعد تفكير', '✅', 'She seemed convinced by the facts.', 'بدت مقتنعة بالحقائق.'],
        ['valid', 'منطقي ومعتبر', 'رأي يستند إلى سبب سليم', '⚖️', 'You raised a very valid point.', 'طرحت نقطة وجيهة جداً.'],
      ]],
      ['Cause & Effect Links', 'التعبير عن الأسباب والنتائج', 'ربط السبب بالنتيجة بـ due to وas a result.', 'تحليل سبب مشكلة ونتيجتها.', [
        ['cause', 'سبب / يسبب', 'ما يؤدي إلى حدوث أمر آخر', '🔗', 'Lack of sleep causes low focus.', 'قلة النوم تسبب ضعف التركيز.'],
        ['result', 'نتيجة', 'الأثر المترتب على فعل معين', '📊', 'As a result, scores improved steadily.', 'ونتيجة لذلك تحسنت الدرجات باستمرار.'],
        ['impact', 'تأثير', 'الأثر الملموس على شخص أو وضع', '🌊', 'Clean parks have a positive impact.', 'للمتنزهات النظيفة أثر إيجابي.'],
        ['lead', 'يؤدي إلى', 'التسبب تدريجياً في نتيجة', '➡️', 'Small habits lead to big changes.', 'العادات الصغيرة تؤدي لتغيرات كبيرة.'],
      ]],
      ['Weighing Pros & Cons', 'موازنة الإيجابيات والسلبيات', 'المقارنة العادلة قبل اتخاذ قرار مهم.', 'عرض المزايا والعيوب في نقاش.', [
        ['advantage', 'ميزة إيجابية', 'نقطة قوة وفائدة', '➕', 'Flexible hours are a huge advantage.', 'الساعات المرنة ميزة كبيرة.'],
        ['drawback', 'عيب / سلبية', 'جانب غير مريح أو تحدٍ', '➖', 'High rent is one drawback.', 'ارتفاع الإيجار أحد العيوب.'],
        ['compare', 'يقارن', 'فحص أوجه الشبه والاختلاف', '⚖️', 'Compare both options carefully.', 'قارن بين الخيارين بعناية.'],
        ['outweigh', 'يفوق أهمية', 'تغلب جانب على الآخر في الميزان', '🏆', 'Long-term benefits outweigh short costs.', 'الفوائد طويلة المدى تفوق التكاليف القصيرة.'],
      ]],
      ['Making Polite Counterarguments', 'الاختلاف في الرأي باحترام', 'استخدام I see your point, however.', 'الاعتراض دون إغلاق الحوار.', [
        ['however', 'مع ذلك', 'أداة استدراك لتقديم رأي مقابل', '🔄', 'The plan looks fast; however, it costs more.', 'تبدو الخطة سريعة؛ ومع ذلك تكلفتها أعلى.'],
        ['respectfully', 'باحترام', 'بأسلوب مهذب يقدّر الطرف الآخر', '🤝', 'I respectfully disagree on this point.', 'أختلف معك باحترام في هذه النقطة.'],
        ['acknowledge', 'يعترف بـ / يقرّ', 'الإقرار بصحة جزء من كلام الآخر', '👍', 'I acknowledge the effort behind this.', 'أقدّر الجهد المبذول خلف هذا.'],
        ['compromise', 'حل وسط', 'اتفاق يرضي الطرفين بتنازل متبادل', '⚖️', 'Both teams reached a fair compromise.', 'توصل الفريقان لحل وسط عادل.'],
      ]],
      ['Supporting Ideas with Examples', 'دعم الأفكار بالأمثلة', 'توضيح كلامك بمثال واقعي أو إحصائية.', 'استخدام For instance وSuch as.', [
        ['example', 'مثال توضيحي', 'حالة واقعية تشرح الفكرة العامة', '💡', 'Give one clear everyday example.', 'أعطِ مثالاً يومياً واضحاً.'],
        ['evidence', 'دليل', 'حقيقة أو معلومة تثبت صحة القول', '🔎', 'Support claims with real evidence.', 'ادعم الأقوال بأدلة حقيقية.'],
        ['illustrate', 'يوضّح بالمثال', 'رسم صورة أوضح للمستمع', '🖼️', 'Charts illustrate progress immediately.', 'توضح الرسوم التقدم فوراً.'],
        ['relevant', 'ذي صلة', 'مرتبط مباشرة بالموضوع المطروح', '🎯', 'Keep comments relevant to the topic.', 'أبقِ التعليقات مرتبطة بالموضوع.'],
      ]],
      ['Personal Experiences & Lessons', 'وصف التجارب الشخصية', 'الحكي عن تحدٍ مررت به وما تعلمته.', 'ربط الحدث الماضي بأثره اليوم.', [
        ['challenge', 'تحدٍ', 'موقف صعب يختبر قدراتك', '🏔️', 'Moving abroad was a real challenge.', 'كان الانتقال للخارج تحدياً حقيقياً.'],
        ['overcome', 'يتغلب على', 'تجاوز عقبة والنجاح رغم الصعوبة', '💪', 'Patience helped us overcome fear.', 'ساعدنا الصبر على تجاوز الخوف.'],
        ['discover', 'يكتشف', 'إدراك مهارة أو حقيقة جديدة', '🔍', 'You discover strengths under pressure.', 'تكتشف نقاط قوتك تحت الضغط.'],
        ['valuable', 'قيّم جداً', 'ذو فائدة كبيرة وتأثير طويل', '💎', 'Feedback provides valuable guidance.', 'توفر الملاحظات توجيهاً قيماً.'],
      ]],
      ['Conditionals 1: Real Future', 'الشرط الحقيقي في المستقبل', 'الربط بين شرط ممكن ونتيجته بـ If + will.', 'توقع نتائج قراراتك الحالية.', [
        ['condition', 'شرط', 'أمر يلزم تحققه لحدوث نتيجة', '📜', 'Meet every condition before signing.', 'استوفِ كل شرط قبل التوقيع.'],
        ['unless', 'ما لم / إذا لم', 'تعني if not في الجملة الشرطية', '⚠️', 'You will miss it unless you leave now.', 'ستفوته ما لم تغادر الآن.'],
        ['prepare', 'يستعد', 'التجهيز المسبق لحدث قادم', '🎒', 'If we prepare well, we will pass.', 'إذا استعددنا جيداً، سننجح.'],
        ['guarantee', 'يضمن', 'تأكيد حدوث نتيجة غالباً', '🛡️', 'Practice cannot guarantee perfection, yet it helps.', 'الممارسة لا تضمن الكمال لكنها تفيد كثيراً.'],
      ]],
      ['Conditionals 2: Hypotheticals', 'الشرط التخيلي والافتراضات', 'تخيل مواقف غير حالية باستخدام If + would.', 'التعبير عما كنت ستفعله في موقف ما.', [
        ['imagine', 'يتخيل', 'تصور سيناريو في الذهن', '💭', 'Imagine what you would build first.', 'تخيل ما كنت ستبنيه أولاً.'],
        ['scenario', 'سيناريو / افتراض', 'توقع متسلسل لموقف محتمل', '🎬', 'Plan for the best-case scenario.', 'خطط لأفضل سيناريو ممكن.'],
        ['unlikely', 'غير مرجح', 'احتمال حدوثه ضعيف', '🎲', 'Rain seems unlikely this week.', 'المطر غير مرجح هذا الأسبوع.'],
        ['suppose', 'يفترض', 'افتراض حالة مؤقتة للنقاش', '🤔', 'Suppose you had an extra hour.', 'افترض أن لديك ساعة إضافية.'],
      ]],
      ['Solving Everyday Problems', 'حل المشكلات واتخاذ القرار', 'تحديد المشكلة واقتراح بدائل عملية.', 'مناقشة حل خطوة بخطوة.', [
        ['issue', 'مشكلة / مسألة', 'عائق يحتاج حلاً ومعالجة', '⚠️', 'Identify the main issue first.', 'حدد المشكلة الرئيسية أولاً.'],
        ['solution', 'حل', 'طريقة معالجة المشكلة بنجاح', '💡', 'Every technical issue has a solution.', 'لكل مشكلة تقنية حل.'],
        ['prevent', 'يمنع', 'الحيلولة دون تكرار الخطأ', '🛡️', 'Backups prevent sudden data loss.', 'النسخ الاحتياطية تمنع فقدان البيانات.'],
        ['effective', 'فعّال', 'يحقق النتيجة المطلوبة بكفاءة', '🎯', 'Spaced review is an effective method.', 'المراجعة المتباعدة طريقة فعالة.'],
      ]],
      ['Summarizing Discussions', 'تلخيص الحوارات والنقاشات', 'إعادة صياغة ما اتفق عليه الجميع باختصار.', 'ختم اجتماع أو نقاش بخلاصة واضحة.', [
        ['conclude', 'يختتم / يستنتج', 'إنهاء الحديث بخلاصة منطقية', '🏁', 'To conclude, practice beats memorizing.', 'في الختام، الممارسة تتفوق على الحفظ.'],
        ['consensus', 'توافق الآراء', 'اتفاق الأغلبية على قرار', '🤝', 'The group reached general consensus.', 'وصلت المجموعة لتوافق عام.'],
        ['keypoint', 'نقطة محورية', 'الفكرة الأهم في الحديث', '🔑', 'Repeat the keypoint for clarity.', 'أعد النقطة المحورية للوضوح.'],
        ['actionable', 'قابل للتنفيذ', 'خطة عملية بخطوات واضحة', '✅', 'Leave meetings with actionable steps.', 'اخرج من الاجتماعات بخطوات عملية.'],
      ]],
    ],
  },
  {
    prefix: 'b1-life',
    unitGroupAr: 'المجتمع والإعلام',
    emoji: '📰',
    items: [
      ['General News & Headlines', 'فهم الأخبار العامة', 'متابعة التقارير الاقتصادية والعلمية المبسطة.', 'تلخيص خبر مهم بلغة واضحة.', [
        ['report', 'تقرير إخباري', 'عرض منظم لأحداث ومعلومات', '📰', 'Read the morning economic report.', 'اقرأ التقرير الاقتصادي الصباحي.'],
        ['source', 'مصدر الخبر', 'الجهة التي نُقلت عنها المعلومة', '🔎', 'Verify the news source first.', 'تحقق من مصدر الخبر أولاً.'],
        ['announce', 'يعلن', 'نشر خبر رسمي للجمهور', '📢', 'Officials will announce new rules.', 'سيعلن المسؤولون قواعد جديدة.'],
        ['public', 'عام / الجمهور', 'مجموع المواطنين والناس', '👥', 'Public transport saves urban energy.', 'النقل العام يوفر طاقة المدن.'],
      ]],
      ['Social Media & Digital Etiquette', 'التواصل الرقمي وآدابه', 'التعليق باحترام والتحقق قبل إعادة النشر.', 'مناقشة فوائد ومخاطر الشبكات.', [
        ['post', 'منشور رقمي', 'محتوى مكتوب أو مصور على منصة', '📱', 'Think carefully before publishing a post.', 'فكر جيداً قبل نشر أي منشور.'],
        ['comment', 'تعليق', 'رأي مكتوب أسفل خبر أو فيديو', '💬', 'Write constructive comments online.', 'اكتب تعليقات بنّاءة عبر الإنترنت.'],
        ['verify', 'يتحقق من صحة', 'التأكد من صدق المعلومة قبل نشرها', '✅', 'Verify claims before sharing widely.', 'تحقق من الأخبار قبل مشاركتها.'],
        ['balance', 'توازن', 'اعتدال بين الوقت الرقمي والواقعي', '⚖️', 'Keep a healthy screen balance.', 'حافظ على توازن صحي مع الشاشات.'],
      ]],
      ['Writing Formal & Informal Letters', 'كتابة الرسائل الرسمية والودية', 'الفرق بين رسالة الصديق ورسالة الشركة.', 'اختيار الأسلوب المناسب للمستلم.', [
        ['recipient', 'المستلِم', 'الشخص الموجّهة إليه الرسالة', '✉️', 'Address the recipient politely.', 'خاطب المستلِم بأسلوب مهذب.'],
        ['sincerely', 'مع خالص التقدير', 'خاتمة رسمية للرسائل المهمة', '🖋️', 'Close formal letters with sincerely.', 'اختم الرسائل الرسمية بعبارة رسمية.'],
        ['request', 'طلب رسمي', 'رسالة تطلب خدمة أو معلومة', '📋', 'Submit a written transfer request.', 'قدّم طلباً مكتوباً للتحويل.'],
        ['tone', 'نبرة الكتابة', 'أسلوب التعبير الرسمي أو الودي', '🎭', 'Match your tone to your audience.', 'طابق نبرتك مع جمهورك.'],
      ]],
      ['Narrating Past Stories (Sequence)', 'سرد القصص وتتابع الأحداث', 'استخدام الروابط القصصية مثل أولاً وفجأة وفي النهاية.', 'كتابة قصة قصيرة مترابطة.', [
        ['eventually', 'في نهاية المطاف', 'بعد وقت وانتظار طويل', '🏁', 'Eventually, we found the hidden path.', 'في النهاية وجدنا المسار الخفي.'],
        ['meanwhile', 'في غضون ذلك', 'أثناء وقوع حدث آخر بالتوازي', '🔄', 'Meanwhile, our friends called a taxi.', 'في غضون ذلك استدعى أصدقاؤنا تاكسي.'],
        ['unexpected', 'غير متوقع', 'حدث مفاجئ لم يكن في الحسبان', '😮', 'An unexpected storm delayed departure.', 'أخّرت عاصفة غير متوقعة المغادرة.'],
        ['memorable', 'محفور بالذاكرة', 'حدث مؤثر يبقى طويلاً في البال', '🌟', 'That kindness made the day memorable.', 'ذلك اللطف جعل اليوم لا يُنسى.'],
      ]],
      ['Relationships & Friendship', 'العلاقات الاجتماعية والصداقة', 'بناء الثقة والإنصات وتقديم الدعم.', 'الحديث عن صفات الصداقة الحقيقية.', [
        ['trust', 'ثقة', 'اطمئنان متبادل وصدق في التعامل', '🤝', 'Strong friendships rely on trust.', 'تعتمد الصداقات القوية على الثقة.'],
        ['loyal', 'وفيّ / مخلص', 'يقف بجانب أصدقائه في الشدائد', '💛', 'Loyal friends stay supportive always.', 'الأصدقاء الأوفياء يدعمونك دائماً.'],
        ['empathy', 'تعاطف وتفهم', 'الشعور بمشاعر الآخرين وتقديرها', '❤️', 'Listen with genuine empathy.', 'استمع بتعاطف حقيقي.'],
        ['bond', 'رابطة إنسانية', 'صلة قريبة تجمع الأهل والأصدقاء', '🔗', 'Shared memories deepen every bond.', 'الذكريات المشتركة تعمّق كل رابطة.'],
      ]],
      ['Community Initiatives', 'المبادرات المجتمعية والخيرية', 'تنظيم حملة تشجير أو تنظيف حي.', 'توزيع المهام في مبادرة محلية.', [
        ['initiative', 'مبادرة', 'فكرة وعمل تطوعي يبدأه أفراد', '🌱', 'Start a neighborhood reading initiative.', 'ابدأ مبادرة قراءة في الحي.'],
        ['organize', 'ينظم', 'ترتيب المواعيد والأشخاص والموارد', '📋', 'Students organize the book drive.', 'ينظم الطلاب حملة جمع الكتب.'],
        ['impact', 'أثر مجتمعي', 'فائدة ملموسة يشعر بها الجميع', '🌟', 'Small actions create lasting impact.', 'الأفعال الصغيرة تصنع أثراً دائماً.'],
        ['participate', 'يشارك', 'الانضمام الفعلي في النشاط', '🙋', 'Invite families to participate.', 'ادعُ العائلات للمشاركة.'],
      ]],
      ['Urban Planning & Green Cities', 'المدن الخضراء والتخطيط الحضري', 'أهمية الحدائق ومسارات المشاة والنقل النظيف.', 'مناقشة تحسين جودة الحياة في المدن.', [
        ['pedestrian', 'المشاة', 'الأشخاص السائرون على الأقدام', '🚶', 'Wide sidewalks protect every pedestrian.', 'الأرصفة الواسعة تحمي كل ماشٍ.'],
        ['sustainable', 'مستدام', 'يحافظ على الموارد للأجيال القادمة', '♻️', 'Invest in sustainable city transport.', 'استثمر في النقل الحضري المستدام.'],
        ['greenery', 'مساحات خضراء', 'الأشجار والحدائق داخل المدينة', '🌳', 'Urban greenery cools hot streets.', 'المساحات الخضراء تبرّد الشوارع الحارة.'],
        ['access', 'سهولة الوصول', 'توفر الخدمة للجميع دون عوائق', '♿', 'Ensure safe access for elderly citizens.', 'اضمن سهولة الوصول لكبار السن.'],
      ]],
      ['Science & Everyday Discovery', 'العلوم والتجارب اليومية', 'تبسيط الملاحظة والفرضية والتجربة.', 'وصف اكتشاف علمي بلغة مفهومة.', [
        ['observe', 'يلاحظ', 'مراقبة الظاهرة بدقة وانتباه', '🔭', 'Scientists observe patterns carefully.', 'يراقب العلماء الأنماط بعناية.'],
        ['theory', 'نظرية علمية', 'تفسير مدعوم بالملاحظات والتجارب', '📐', 'Test the theory with clear data.', 'اختبر النظرية ببيانات واضحة.'],
        ['experiment', 'تجربة عملية', 'اختبار عملي للتحقق من فكرة', '🧪', 'Repeat the experiment for accuracy.', 'أعد التجربة لضمان الدقة.'],
        ['invent', 'يخترع', 'ابتكار جهاز أو طريقة لم توجد سابقاً', '💡', 'Engineers invent cleaner batteries.', 'يخترع المهندسون بطاريات أنظف.'],
      ]],
      ['Consumer Rights & Smart Buying', 'حقوق المستهلك والشراء الذكي', 'قراءة الشروط والمقارنة قبل الشراء.', 'حماية نفسك من العروض المضللة.', [
        ['compare', 'يقارن الأسعار', 'مراجعة الجودة والسعر في أكثر من متجر', '🏷️', 'Compare warranties before purchasing.', 'قارن الضمانات قبل الشراء.'],
        ['authentic', 'أصلي مضمون', 'منتج حقيقي من الشركة المصنعة', '✅', 'Check barcodes for authentic goods.', 'افحص الرموز للسلع الأصلية.'],
        ['policy', 'سياسة المتجر', 'قواعد الإرجاع والاستبدال المكتوبة', '📜', 'Read the store return policy.', 'اقرأ سياسة الإرجاع في المتجر.'],
        ['wise', 'حكيم / رشيد', 'قرار مدروس يجنبك الندم', '🧠', 'Wise buyers avoid impulse spending.', 'المشتري الحكيم يتجنب الإنفاق العشوائي.'],
      ]],
      ['Personal Finance & Budgeting', 'الميزانية الشخصية والادخار', 'تقسيم الدخل بين الأساسيات والطوارئ.', 'وضع خطة ادخار شهرية بسيطة.', [
        ['income', 'دخل مالي', 'المال الذي تكسبه من العمل', '💵', 'Plan expenses around monthly income.', 'خطط للمصروفات وفق الدخل الشهري.'],
        ['expense', 'نفقة / مصروف', 'المبلغ الذي تنفقه على الاحتياجات', '🧾', 'Track every small daily expense.', 'تتبع كل مصروف يومي صغير.'],
        ['savings', 'مدخرات', 'المال المحفوظ للمستقبل أو الطوارئ', '🏦', 'Build an emergency savings fund.', 'ابنِ صندوق مدخرات للطوارئ.'],
        ['afford', 'يتحمل تكلفته', 'القدرة المالية على شراء شيء', '💳', 'Wait until you can afford it.', 'انتظر حتى تستطيع تحمل تكلفته.'],
      ]],
    ],
  },
  {
    prefix: 'b1-gram',
    unitGroupAr: 'قواعد المستوى المتوسط',
    emoji: '📐',
    items: [
      ['Present Perfect vs Past', 'المضارع التام مقابل الماضي البسيط', 'الفرق بين تجربة غير محددة الزمن وحدث بزمن محدد.', 'اختيار الزمن المناسب في الحوار.', [
        ['recently', 'مؤخراً', 'في الفترة القريبة الماضية', '🕒', 'I have recently started running.', 'بدأت الجري مؤخراً.'],
        ['experience', 'خبرة سابقة', 'معرفة مكتسبة عبر السنوات', '📘', 'She has worked here for years.', 'عملت هنا لسنوات.'],
        ['specific', 'محدد', 'مرتبط بتاريخ أو ساعة معينة', '📅', 'Use past simple for specific dates.', 'استخدم الماضي البسيط للتواريخ المحددة.'],
        ['completed', 'مكتمل', 'انتهى أثره أو نتيجته الآن', '✅', 'We have completed five modules.', 'أكملنا خمس وحدات.'],
      ]],
      ['Passive Voice Basics', 'المبني للمجهول في الوصف والأخبار', 'التركيز على الحدث أو النتيجة بدلاً من الفاعل.', 'وصف صناعة المنتجات والأخبار.', [
        ['produce', 'ينتج', 'صنع وتجهيز السلع أو المحاصيل', '🏭', 'Olive oil is produced locally.', 'يُنتج زيت الزيتون محلياً.'],
        ['build', 'يشيد / يبني', 'إقامة مبنى أو مشروع', '🏗️', 'The bridge was built in 1995.', 'بُني الجسر عام ١٩٩٥.'],
        ['deliver', 'يُسلّم', 'توصيل الطرد للمستلم', '📦', 'Orders are delivered within hours.', 'تُسلّم الطلبات خلال ساعات.'],
        ['invent', 'يخترع', 'ابتكار أداة جديدة غير مسبوقة', '💡', 'Paper was invented centuries ago.', 'اخترع الورق منذ قرون.'],
      ]],
      ['Relative Clauses (Who, Which, That)', 'جمل الوصل والتعريف', 'ربط الاسم بوصف إضافي في جملة واحدة.', 'توضيح من أو ماذا تقصد بدقة.', [
        ['relative', 'موصول / مرتبط', 'يربط جملتين توضح إحداهما الأخرى', '🔗', 'The book that you lent me helps.', 'الكتاب الذي أعرتني إياه مفيد.'],
        ['describe', 'يعرّف / يصف', 'تقديم تفاصيل تميز الاسم', '📝', 'Use who for people clearly.', 'استخدم who للأشخاص بوضوح.'],
        ['object', 'شيء غير عاقل', 'غرض يشار إليه بـ which أو that', '📦', 'The tool which saves time is simple.', 'الأداة التي توفر الوقت بسيطة.'],
        ['location', 'موقع', 'مكان يشار إليه بـ where', '📍', 'That is the cafe where we met.', 'ذلك هو المقهى حيث التقينا.'],
      ]],
      ['Reported Speech Basics', 'نقل الكلام غير المباشر', 'نقل ما قاله شخص آخر لصديقك.', 'تحويل الجمل المنقولة بـ said that وtold me.', [
        ['mention', 'أشار إلى', 'نقل معلومة قالها شخص سابقاً', '💬', 'He mentioned that trains ran late.', 'أشار إلى أن القطارات تأخرت.'],
        ['inform', 'يُبلغ', 'توصيل خبر أو قرار لشخص', '📢', 'She informed us about the change.', 'أبلغتنا عن التغيير.'],
        ['promise', 'يعد', 'التزام بقول أو فعل في المستقبل', '🤝', 'They promised to reply soon.', 'وعدوا بالرد قريباً.'],
        ['explain', 'يشرح', 'توضيح سبب أو كيفية أمر', '💡', 'The guide explained the route clearly.', 'شرح المرشد المسار بوضوح.'],
      ]],
      ['Modal Verbs of Deduction', 'الاستنتاج المنطقي بـ Must وCan’t', 'تخمين سبب منطقي بناءً على دليل تراه.', 'استخدام must be وmight be وcan’t be.', [
        ['certain', 'متأكد منطقياً', 'استنتاج قوي بدليل واضح', '✅', 'Lights are on; someone must be home.', 'الأنوار مضاءة؛ لا بد أن أحدهم في البيت.'],
        ['impossible', 'مستحيل منطقياً', 'استبعاد احتمال لوجود دليل عكسي', '🚫', 'It cannot be closed at noon.', 'لا يمكن أن يكون مغلقاً ظهراً.'],
        ['clue', 'دليل / قرينة', 'إشارة تساعد على الاستنتاج', '🔎', 'Every clue points to success.', 'كل دليل يشير إلى النجاح.'],
        ['assume', 'يفترض', 'توقع شيء قبل التأكد التام', '🤔', 'Do not assume without checking.', 'لا تفترض دون التحقق.'],
      ]],
      ['Used To & Past Habits', 'عادات الماضي التي تغيرت', 'وصف ما اعتدت فعله سابقاً ولم تعد تفعله.', 'الحديث عن تغير عاداتك مع العمر.', [
        ['accustomed', 'معتاد على', 'متألف مع عادة أو نظام', '🔁', 'I am accustomed to early mornings.', 'أنا معتاد على الصباح الباكر.'],
        ['rarely', 'نادراً', 'في مرات قليلة جداً', '📉', 'We rarely watch TV now.', 'نادراً ما نشاهد التلفاز الآن.'],
        ['shift', 'تحول / تغير', 'انتقال من عادة قديمة لأخرى جديدة', '🔄', 'People shifted toward digital reading.', 'تحول الناس نحو القراءة الرقمية.'],
        ['nostalgia', 'حنين للماضي', 'شعور دافئ تجاه ذكريات قديمة', '🕰️', 'Old songs bring gentle nostalgia.', 'الأغاني القديمة تجلب حنيناً لطيفاً.'],
      ]],
      ['Phrasal Verbs in Daily Life', 'أفعال مركبة عملية في الحياة', 'استخدام look after وput up with وget along.', 'فهم الأفعال المركبة الشائعة في المحادثة.', [
        ['getalong', 'ينسجم مع', 'علاقة ودية ومريحة مع الآخرين', '🤝', 'Team members get along well.', 'أعضاء الفريق ينسجمون جيداً.'],
        ['lookafter', 'يعتني بـ', 'رعاية شخص أو نبات أو حيوان', '🪴', 'Look after your younger brother.', 'اعتنِ بأخيك الأصغر.'],
        ['figureout', 'يكتشف الحل', 'فهم مسألة بعد تفكير', '💡', 'We will figure out the error.', 'سنكتشف سبب الخطأ.'],
        ['carryon', 'يواصل', 'الاستمرار في العمل دون توقف', '🏃', 'Carry on with your great effort.', 'واصل جهدك الرائع.'],
      ]],
      ['Gerunds vs Infinitives', 'المصدر بعد الأفعال', 'متى نستخدم to do ومتى نستخدم doing.', 'استخدام enjoy doing وdecide to do.', [
        ['enjoy', 'يستمتع بـ', 'يتبعه فعل ينتهي بـ ing', '😊', 'I enjoy practicing new vocabulary.', 'أستمتع بالتدرب على مفردات جديدة.'],
        ['manage', 'ينجح في إنجاز', 'يتبعه المصدر مع to', '🏁', 'She managed to finish on time.', 'نجحت في الإنهاء في الموعد.'],
        ['avoid', 'يتجنب', 'يتبعه فعل ينتهي بـ ing', '🚫', 'Avoid rushing through reading.', 'تجنب الاستعجال أثناء القراءة.'],
        ['intend', 'ينوي', 'يخطط لفعل شيء قريباً', '🎯', 'We intend to review every unit.', 'ننوي مراجعة كل وحدة.'],
      ]],
      ['Quantifiers & Determiners', 'تحديد الكميات بدقة', 'الفرق بين each وevery وboth وneither.', 'صياغة جمل دقيقة عن المجموعات.', [
        ['both', 'كلاهما', 'الاثنان معاً', '✌️', 'Both answers sound natural.', 'كلتا الإجابتين تبدوان طبيعيتين.'],
        ['neither', 'لا هذا ولا ذاك', 'نفي الخيارين معاً', '🚫', 'Neither option fits our schedule.', 'لا يناسب أي من الخيارين جدولنا.'],
        ['each', 'كل واحد على حدة', 'التركيز على كل فرد بمفرده', '☝️', 'Check each word carefully.', 'افحص كل كلمة بعناية.'],
        ['majority', 'الأغلبية', 'أكثر من نصف المجموعة', '📊', 'The majority voted for Friday.', 'صوّتت الأغلبية ليوم الجمعة.'],
      ]],
      ['Emphasis & Intensifiers', 'كلمات التأكيد وتقوية المعنى', 'استخدام quite وextremely وabsolutely بدقة.', 'إبراز أهمية فكرتك في الكلام.', [
        ['extremely', 'للغاية / جداً', 'درجة عالية جداً من الصفة', '🔥', 'Clear communication is extremely helpful.', 'التواصل الواضح مفيد للغاية.'],
        ['fairly', 'إلى حد ما', 'درجة متوسطة مقبولة', '⚖️', 'The quiz felt fairly easy.', 'بدا الاختبار سهلاً إلى حد ما.'],
        ['truly', 'حقاً / بصدق', 'تأكيد صدق الشعور أو الفكرة', '💛', 'We are truly grateful today.', 'نحن ممتنون بصدق اليوم.'],
        ['remarkable', 'لافت / مميز', 'يستحق الإعجاب والانتباه', '🌟', 'That was remarkable improvement.', 'كان ذلك تحسناً لافتاً.'],
      ]],
    ],
  },
];

export const B1_PART1_SPECS: CompactLessonSpec[] = B1_PART1_GROUPS.flatMap((grp) =>
  grp.items.map((item, idx) => ({
    id: grp.prefix === 'b1-work' && idx === 0 ? 'work' : `${grp.prefix}-${String(idx + 1).padStart(2, '0')}`,
    title: item[0],
    titleAr: item[1],
    descriptionAr: item[2],
    objectiveAr: item[3],
    unitGroupAr: grp.unitGroupAr,
    emoji: grp.emoji,
    words: item[4],
  })),
);

export const B1_TOPICS_PART1 = hydrateLevelLessons('B1', B1_PART1_SPECS);
