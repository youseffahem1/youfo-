import type {
  LearningStyleId,
  LearningStyleMeta,
  Lecture,
  LivePreviewSnippet,
  OnboardingQuestion,
} from "./types";

export const LEARNING_STYLES: Record<LearningStyleId, LearningStyleMeta> = {
  visual: {
    id: "visual",
    label: { en: "Visual Architect", ar: "المهندس البصري" },
    shortLabel: { en: "Visual", ar: "بصري" },
    tagline: {
      en: "Spatial models, diagrams, and mental graphs first.",
      ar: "النماذج المكانية والمخططات والعلاقات البصرية أولاً.",
    },
    description: {
      en: "You grasp complex systems fastest when you can see the architecture, hierarchy, and causal arrows before reading prose.",
      ar: "تستوعب الأنظمة المعقدة بسرعة فائقة عندما ترى الهيكل الكلي، والتدرج، وأسهم العلاقات قبل قراءة التفاصيل النصية.",
    },
    strengths: [
      { en: "Systems & pattern recognition", ar: "إدراك الأنظمة والأنماط بسرعة" },
      { en: "Strong spatial memory", ar: "ذاكرة مكانية وبصرية عالية" },
      { en: "Connects distant ideas effortlessly", ar: "ربط الأفكار المتباعدة بسهولة" },
    ],
    recommendedFormat: {
      en: "Interactive Concept Maps + Annotated Smart Notes",
      ar: "خرائط مفاهيم تفاعلية + ملاحظات ذكية مهيكلة",
    },
    accentHex: "#6366F1",
    accentToHex: "#8B5CF6",
  },
  applied: {
    id: "applied",
    label: { en: "Applied Builder", ar: "الباني العملي" },
    shortLabel: { en: "Applied / Practical", ar: "تطبيقي / عملي" },
    tagline: {
      en: "Learn by dissecting real cases, trade-offs, and outcomes.",
      ar: "التعلّم عبر تفكيك الحالات الواقعية والمقايضات والنتائج.",
    },
    description: {
      en: "Abstract definitions stick only once you see what breaks in production, how engineers solve it, and what metric moves.",
      ar: "التعريفات المجردة تثبت في ذهنك حين ترى كيف تتصرف في الواقع، وكيف تُحل المشكلة، وما الأثر القابل للقياس.",
    },
    strengths: [
      { en: "Rapid transfer to real work", ar: "نقل المعرفة سريعاً للتطبيق العملي" },
      { en: "Sharp analytical trade-off sense", ar: "حس تحليلي دقيق للمقايضات والقرارات" },
      { en: "Retains rules through edge cases", ar: "تذكر القواعد عبر الحالات الحرجة" },
    ],
    recommendedFormat: {
      en: "Real-World Scenarios + Instant-Feedback Drills",
      ar: "سيناريوهات واقعية + تمارين بتغذية راجعة فورية",
    },
    accentHex: "#10B981",
    accentToHex: "#06B6D4",
  },
  story: {
    id: "story",
    label: { en: "Narrative Thinker", ar: "المفكر القصصي" },
    shortLabel: { en: "Audio / Story", ar: "سمعي / قصصي" },
    tagline: {
      en: "Analogies, intuition, and memorable mental stories.",
      ar: "التشبيهات، الحدس العميق، والقصص الذهنية الراسخة.",
    },
    description: {
      en: "You remember ideas effortlessly when framed as a human journey with tension, intuition, and a crisp conversational takeaway.",
      ar: "تحفظ الأفكار بسهولة مدهشة حين تُروى كقصة منطقية متماسكة فيها تساؤل وحل وتشبيه قريب من الحياة اليومية.",
    },
    strengths: [
      { en: "Effortless long-term intuition", ar: "بناء حدس عميق يدوم طويلاً" },
      { en: "Explains hard topics simply", ar: "قدرة عالية على تبسيط الأفكار المعقدة" },
      { en: "Strong verbal & audio recall", ar: "استرجاع لفظي وسمعي متميز" },
    ],
    recommendedFormat: {
      en: "Intuition-First Explanations + 3D Recall Cards",
      ar: "شروحات حدسية قصصية + بطاقات استرجاع نشط",
    },
    accentHex: "#F59E0B",
    accentToHex: "#EC4899",
  },
  structured: {
    id: "structured",
    label: { en: "Structured Strategist", ar: "الاستراتيجي المنظم" },
    shortLabel: { en: "Structured Summary", ar: "ملخص منظم" },
    tagline: {
      en: "Crisp hierarchies, formulas, and zero-fluff checklists.",
      ar: "تسلسل منطقي دقيق، معادلات واضحة، وخلاصات بلا حشو.",
    },
    description: {
      en: "You perform best with clean outlines, numbered logic, explicit definitions, and high-signal summaries built for rapid review.",
      ar: "تحقق أفضل أداء مع الهياكل الواضحة، والنقاط المرقمة، والتعريفات الصريحة، والملخصات عالية الكثافة للمراجعة السريعة.",
    },
    strengths: [
      { en: "Precision under exam pressure", ar: "دقة عالية تحت ضغط الاختبارات" },
      { en: "Fast synthesis of dense material", ar: "تلخيص سريع للمحتوى الأكاديمي الكثيف" },
      { en: "Zero tolerance for ambiguity", ar: "وضوح صارم وخالٍ من الغموض" },
    ],
    recommendedFormat: {
      en: "Structured Smart Notes + Exportable PDF Sheets",
      ar: "ملاحظات ذكية مهيكلة + أوراق PDF جاهزة للطباعة",
    },
    accentHex: "#8B5CF6",
    accentToHex: "#3B82F6",
  },
};

export const STYLE_ORDER: LearningStyleId[] = [
  "visual",
  "applied",
  "story",
  "structured",
];

export const LIVE_PREVIEW_SNIPPET: LivePreviewSnippet = {
  topic: {
    en: "Gradient Descent & Learning Rate",
    ar: "الانحدار التدريجي ومعدل التعلّم",
  },
  source: {
    en: "CS229 • Lecture 04 (PDF, 32 pages)",
    ar: "CS229 • المحاضرة 04 (PDF، 32 صفحة)",
  },
  styles: {
    visual: {
      headline: {
        en: "Picture a smooth valley in 3D space",
        ar: "تخيل وادياً منحنياً في الفضاء ثلاثي الأبعاد",
      },
      body: {
        en: "Your model sits high on the loss ridge. The negative gradient points straight downhill, and the learning rate (α) sets the length of each stride toward the lowest basin.",
        ar: "يقف النموذج أعلى منحدر الخطأ. يشير التدرج السالب مباشرة نحو القاع، بينما يحدد معدل التعلّم (α) طول كل خطوة نحو أقل نقطة خسارة.",
      },
      calloutLabel: { en: "Spatial Rule", ar: "القاعدة البصرية" },
      calloutValue: {
        en: "Slope steepness × α = next arrow length",
        ar: "شدة الانحدار × α = طول الخطوة القادمة",
      },
      points: [
        { en: "Steep slope → long corrective leap", ar: "منحدر حاد ← قفزة تصحيحية طويلة" },
        { en: "Flat basin → tiny precision steps", ar: "قاع منبسط ← خطوات دقيقة وصغيرة" },
        { en: "Too large α → overshoots opposite wall", ar: "α كبير جداً ← يتجاوز القاع للضفة المقابلة" },
      ],
    },
    applied: {
      headline: {
        en: "Tuning an e-commerce pricing optimizer",
        ar: "ضبط خوارزمية تسعير لمتجر إلكتروني",
      },
      body: {
        en: "You update prices nightly to minimize lost margin. Start with α = 0.01: if revenue swings wildly between days, cut α by 50%. If it barely moves after 10 epochs, double α.",
        ar: "تحدّث الأسعار ليلياً لتقليل خسارة الهامش. ابدأ بـ α = 0.01: إذا تذبذبت الإيرادات بعنف، خفّض α إلى النصف. وإذا لم تتحرك خلال 10 دورات، ضاعف α.",
      },
      calloutLabel: { en: "Production Playbook", ar: "إجراء عملي" },
      calloutValue: {
        en: "Warmup → Cosine Decay → Early Stop",
        ar: "إحماء تدريجي ← خفض موجه ← إيقاف مبكر",
      },
      points: [
        { en: "Watch loss curve spike = lower α now", ar: "ارتفاع مفاجئ في الخطأ = خفّض α فوراً" },
        { en: "Flat plateau early = check scaling", ar: "ثبات مبكر = راجع تطبيع البيانات" },
        { en: "Always validate on unseen cohort", ar: "اختبر دائماً على بيانات لم يرها النموذج" },
      ],
    },
    story: {
      headline: {
        en: "Finding camp in thick mountain fog",
        ar: "الوصول إلى المخيم وسط ضباب الجبل",
      },
      body: {
        en: "Imagine walking down a foggy mountain at dusk with no map. You feel the ground under your boots, step toward whichever direction slopes down, and take shorter steps once the air feels flat.",
        ar: "تخيل أنك تنزل جبلاً يكسوه الضباب بلا خريطة. تتحسس الأرض بقدميك، وتخطو نحو الجهة الأكثر انحداراً، ثم تصغّر خطواتك حين تشعر بأن الأرض بدأت تستوي.",
      },
      calloutLabel: { en: "Mental Anchor", ar: "المثبت الذهني" },
      calloutValue: {
        en: "Feel the slope, never run blind in fog",
        ar: "تحسس الميل ولا تركض أبداً وسط الضباب",
      },
      points: [
        { en: "Fog = unknown full loss landscape", ar: "الضباب = جهلنا بشكل دالة الخطأ الكاملة" },
        { en: "Boot tilt = local gradient direction", ar: "ميل القدم = اتجاه التدرج المحلي" },
        { en: "Stride size = learning rate α", ar: "طول الخطوة = معدل التعلّم α" },
      ],
    },
    structured: {
      headline: {
        en: "θ ← θ − α · ∇L(θ)  [Core Update Rule]",
        ar: "θ ← θ − α · ∇L(θ)  [قاعدة التحديث الأساسية]",
      },
      body: {
        en: "Iterative first-order optimization that subtracts the scaled gradient of loss L(θ) with respect to parameters θ until ||∇L(θ)|| falls below tolerance ε.",
        ar: "خوارزمية تحسين تكرارية من الدرجة الأولى تطرح تدرج دالة الخسارة المضروب في α من المعاملات θ حتى ينخفض معيار التدرج دون الحد ε.",
      },
      calloutLabel: { en: "Exam Formula", ar: "معادلة الامتحان" },
      calloutValue: {
        en: "Stable for convex L when 0 < α < 2/λ_max",
        ar: "مستقرة للدوال المحدبة عند 0 < α < 2/λ_max",
      },
      points: [
        { en: "1. Initialize θ randomly or via Xavier", ar: "1. تهيئة θ عشوائياً أو بطريقة Xavier" },
        { en: "2. Compute gradient g = ∇L(θ) on batch", ar: "2. حساب التدرج g = ∇L(θ) للدفعة" },
        { en: "3. Update θ := θ − α·g until converged", ar: "3. تحديث θ := θ − α·g حتى التقارب" },
      ],
    },
  },
};

export const ONBOARDING_QUESTIONS: OnboardingQuestion[] = [
  {
    id: "q1",
    eyebrow: { en: "Scenario 01 • First Exposure", ar: "السيناريو 01 • اللقاء الأول" },
    prompt: {
      en: "You open a dense 40-page chapter on a topic you have never seen. What helps you unlock it in the first 3 minutes?",
      ar: "فتحت فصلاً كثيفاً من 40 صفحة في موضوع جديد تماماً. ما الذي يفتحه أمامك خلال أول 3 دقائق؟",
    },
    options: [
      {
        id: "q1-a",
        style: "visual",
        label: { en: "A single clean diagram showing all parts", ar: "مخطط واحد نظيف يربط جميع الأجزاء" },
        hint: { en: "I need to see the map before the streets.", ar: "أحتاج رؤية الخريطة قبل الشوارع." },
      },
      {
        id: "q1-b",
        style: "applied",
        label: { en: "A real problem this concept actually solved", ar: "مشكلة حقيقية قام هذا المفهوم بحلها" },
        hint: { en: "Show me why anyone built it first.", ar: "أرني لماذا ابتكره الناس أصلاً." },
      },
      {
        id: "q1-c",
        style: "story",
        label: { en: "A memorable everyday analogy", ar: "تشبيه ذكي قريب من الحياة اليومية" },
        hint: { en: "Connect it to something I already feel.", ar: "اربطه بشيء أعرفه وأشعر به." },
      },
      {
        id: "q1-d",
        style: "structured",
        label: { en: "A sharp 5-bullet executive outline", ar: "ملخص تنفيذي حاد من 5 نقاط" },
        hint: { en: "Give me the skeleton, zero fluff.", ar: "أعطني الهيكل الأساسي بلا حشو." },
      },
    ],
  },
  {
    id: "q2",
    eyebrow: { en: "Scenario 02 • Explaining to a Friend", ar: "السيناريو 02 • الشرح لصديق" },
    prompt: {
      en: "A friend asks you to explain an algorithm in two minutes at a coffee shop. What do you naturally reach for?",
      ar: "طلب منك صديق شرح خوارزمية في دقيقتين أثناء شرب القهوة. ما أول أداة تستخدمها تلقائياً؟",
    },
    options: [
      {
        id: "q2-a",
        style: "visual",
        label: { en: "Grab a napkin and sketch boxes & arrows", ar: "أرسم مربعات وأسهماً على المنديل" },
        hint: { en: "Thinking happens with shapes.", ar: "تفكيري يحدث عبر الأشكال." },
      },
      {
        id: "q2-b",
        style: "story",
        label: { en: "Tell a quick story about how it behaves", ar: "أروي قصة سريعة تصف كيف تتصرف" },
        hint: { en: "Characters make logic unforgettable.", ar: "القصص تجعل المنطق لا يُنسى." },
      },
      {
        id: "q2-c",
        style: "applied",
        label: { en: "Walk through a concrete app they already use", ar: "أضرب مثالاً بتطبيق يستخدمونه يومياً" },
        hint: { en: "Uber, Spotify, or Netflix makes it click.", ar: "الأمثلة الواقعية تُثبت الفكرة فوراً." },
      },
      {
        id: "q2-d",
        style: "structured",
        label: { en: "List input → rule → output in order", ar: "أذكر المدخل ← القاعدة ← المخرج بالترتيب" },
        hint: { en: "Clean logic beats clever metaphors.", ar: "المنطق الصافي أقوى من الاستعارات." },
      },
    ],
  },
  {
    id: "q3",
    eyebrow: { en: "Scenario 03 • Exam Pressure", ar: "السيناريو 03 • قبل الاختبار" },
    prompt: {
      en: "It is 9 PM the night before an important exam. Which study sheet gives you instant calm and confidence?",
      ar: "الساعة 9 مساءً قبل امتحان حاسم غداً. أي ورقة مراجعة تمنحك هدوءاً وثقة فورية؟",
    },
    options: [
      {
        id: "q3-a",
        style: "structured",
        label: { en: "One crisp table of formulas & definitions", ar: "جدول واحد دقيق للمعادلات والتعريفات" },
        hint: { en: "High density, easy to scan fast.", ar: "كثافة عالية وسهولة في المسح البصري." },
      },
      {
        id: "q3-b",
        style: "visual",
        label: { en: "A color-coded concept map on one page", ar: "خريطة مفاهيم ملونة في صفحة واحدة" },
        hint: { en: "I recall where each node sits.", ar: "أتذكر مكان كل عقدة على الصفحة." },
      },
      {
        id: "q3-c",
        style: "applied",
        label: { en: "Worked past problems with trap warnings", ar: "مسائل محلولة مع تحذيرات من الفخاخ" },
        hint: { en: "Doing beats rereading every time.", ar: "الحل الفعلي يتفوق دائماً على القراءة." },
      },
      {
        id: "q3-d",
        style: "story",
        label: { en: "Audio recap summarizing why each rule exists", ar: "ملخص صوتي يشرح سبب وجود كل قاعدة" },
        hint: { en: "Hearing the thread keeps me sharp.", ar: "سماع التسلسل يحفظ تركيزي." },
      },
    ],
  },
  {
    id: "q4",
    eyebrow: { en: "Scenario 04 • Getting Stuck", ar: "السيناريو 04 • عند التعثر" },
    prompt: {
      en: "You hit a concept that makes zero sense after two reads. What is your fastest way unstuck?",
      ar: "توقفت عند مفهوم لم يتضح بعد قراءتين. ما أسرع طريقة لتجاوز العقبة؟",
    },
    options: [
      {
        id: "q4-a",
        style: "applied",
        label: { en: "Test a tiny example with real numbers", ar: "أجرب مثالاً صغيراً بأرقام حقيقية" },
        hint: { en: "Watch the gears actually turn.", ar: "مشاهدة التروس وهي تدور توضح كل شيء." },
      },
      {
        id: "q4-b",
        style: "story",
        label: { en: "Reframe it as a simpler metaphor", ar: "أعيد صياغته بتشبيه أبسط بكثير" },
        hint: { en: "Strip jargon until intuition appears.", ar: "أزيل المصطلحات حتى يظهر المعنى." },
      },
      {
        id: "q4-c",
        style: "visual",
        label: { en: "Trace the flow from root cause to effect", ar: "أتتبع المسار من السبب الجذري للأثر" },
        hint: { en: "Broken links jump out visually.", ar: "الروابط المفقودة تظهر فوراً بصرياً." },
      },
      {
        id: "q4-d",
        style: "structured",
        label: { en: "Break it into atomic sub-definitions", ar: "أقسمه إلى تعريفات فرعية متناهية الصغر" },
        hint: { en: "Solve one step strictly before the next.", ar: "إتقان خطوة واحدة قبل الانتقال للتالية." },
      },
    ],
  },
  {
    id: "q5",
    eyebrow: { en: "Scenario 05 • Long-Term Memory", ar: "السيناريو 05 • الذاكرة طويلة المدى" },
    prompt: {
      en: "Six months after a great course, what do you still remember vividly?",
      ar: "بعد ستة أشهر من دورة مميزة، ما الشيء الذي يظل حاضراً بوضوح في ذاكرتك؟",
    },
    options: [
      {
        id: "q5-a",
        style: "story",
        label: { en: "The surprising story the professor told", ar: "القصة المدهشة التي رواها الأستاذ" },
        hint: { en: "Emotion anchors memory permanently.", ar: "المشاعر والقصص تثبت الذاكرة." },
      },
      {
        id: "q5-b",
        style: "applied",
        label: { en: "The project or case study I built", ar: "المشروع أو الحالة التي طبقتها بنفسي" },
        hint: { en: "Hands remember what eyes forget.", ar: "ما تعمله يدك لا تنساه ذاكرتك." },
      },
      {
        id: "q5-c",
        style: "visual",
        label: { en: "The mental snapshot of the core slide", ar: "اللقطة البصرية للشريحة المحورية" },
        hint: { en: "Layout stays etched in my mind.", ar: "التصميم البصري يظل محفوراً في ذهني." },
      },
      {
        id: "q5-d",
        style: "structured",
        label: { en: "The three-rule mental checklist", ar: "قائمة القواعد الثلاث التي أرجع لها" },
        hint: { en: "Compact frameworks age best.", ar: "الأطر المختصرة هي الأبقى." },
      },
    ],
  },
  {
    id: "q6",
    eyebrow: { en: "Scenario 06 • Ideal Study Tool", ar: "السيناريو 06 • أداتك المثالية" },
    prompt: {
      en: "If NoorAI could automatically generate just one tab for every lecture you upload, which one wins?",
      ar: "لو كانت «نور» تولّد تبويباً واحداً فقط تلقائياً لكل محاضرة ترفعها، أي تبويب تختار؟",
    },
    options: [
      {
        id: "q6-a",
        style: "visual",
        label: { en: "Interactive Concept Map", ar: "خريطة مفاهيم تفاعلية" },
        hint: { en: "See the entire architecture at a glance.", ar: "رؤية البنية الكاملة في نظرة واحدة." },
      },
      {
        id: "q6-b",
        style: "applied",
        label: { en: "Applied Scenarios & Case Studies", ar: "سيناريوهات ودراسات حالة تطبيقية" },
        hint: { en: "Turn theory into instinct fast.", ar: "تحويل النظرية إلى خبرة عملية سريعاً." },
      },
      {
        id: "q6-c",
        style: "story",
        label: { en: "Intuitive Narrative & Recall Cards", ar: "شرح قصصي حدسي + بطاقات استرجاع" },
        hint: { en: "Flow state reading + quick recall.", ar: "قراءة سلسة مع تثبيت سريع." },
      },
      {
        id: "q6-d",
        style: "structured",
        label: { en: "Structured Smart Notes + PDF", ar: "ملاحظات ذكية منظمة + تصدير PDF" },
        hint: { en: "Clean precision built to review anywhere.", ar: "دقة عالية قابلة للمراجعة في أي مكان." },
      },
    ],
  },
];

export const INITIAL_LECTURES: Lecture[] = [
  {
    id: "lec-neural-opt",
    title: {
      en: "Neural Network Optimization & Attention",
      ar: "تحسين الشبكات العصبية وآلية الانتباه",
    },
    subtitle: {
      en: "Gradient flow, AdamW, residual paths, and scaled dot-product attention",
      ar: "تدفق التدرج، وخوارزمية AdamW، والروابط المتبقية، وآلية الانتباه",
    },
    subject: { en: "Machine Learning", ar: "تعلّم الآلة" },
    sourceType: "PDF",
    duration: "48 min",
    pageCount: 34,
    mastery: 78,
    lastStudied: { en: "2h ago", ar: "قبل ساعتين" },
    keyTakeaways: [
      {
        en: "Residual connections create an unimpeded gradient highway that prevents vanishing signals in deep stacks.",
        ar: "تُنشئ الروابط المتبقية مساراً سريعاً للتدرج يمنع تلاشي الإشارة داخل الشبكات العميقة.",
      },
      {
        en: "Scaling dot-product scores by 1/√dₖ keeps softmax gradients alive when embedding dimensions grow.",
        ar: "قسمة حاصل الضرب النقطي على √dₖ تحافظ على استقرار تدرجات softmax مع زيادة أبعاد المتجهات.",
      },
      {
        en: "AdamW decouples weight decay from adaptive momentum, producing sharper generalization than classic Adam.",
        ar: "تفصل خوارزمية AdamW تحلل الأوزان عن الزخم التكيفي مما يحسن التعميم مقارنة بـ Adam التقليدية.",
      },
    ],
    notes: [
      {
        id: "n1",
        title: { en: "1. Why Deep Networks Stall During Training", ar: "1. لماذا تتعثر الشبكات العميقة أثناء التدريب؟" },
        body: {
          en: "As backpropagation multiplies local Jacobians across dozens of layers, tiny derivatives shrink exponentially toward zero while large ones explode. Optimization speed collapses long before capacity runs out.",
          ar: "عندما يقوم الانتشار العكسي بضرب المشتقات عبر عشرات الطبقات، تتلاشى القيم الصغيرة نحو الصفر أُسياً بينما تنفجر القيم الكبيرة، فتتوقف قدرة النموذج على التعلّم قبل استنفاد سعته.",
        },
        formula: "∂L / ∂W₁ = (∂L / ∂hₙ) · Πᵢ (∂hᵢ / ∂hᵢ₋₁)",
        callout: {
          kind: "insight",
          title: { en: "Core Mental Model", ar: "النموذج الذهني المحوري" },
          text: {
            en: "Think of LayerNorm + Residual Skip as a climate-controlled tunnel that keeps signal variance near 1.0 at every depth.",
            ar: "اعتبر LayerNorm مع الروابط المتبقية نفقاً منظماً يحافظ على تباين الإشارة قريباً من 1.0 عند كل عمق.",
          },
        },
        bullets: [
          { en: "Use Pre-Norm placement so the residual branch stays purely additive.", ar: "استخدم التطبيع المسبق Pre-Norm ليظل المسار المتبقي جمعياً نقياً." },
          { en: "Initialize projections carefully to prevent early logit saturation.", ar: "هيئ الأوزان بدقة لتجنب تشبّع المخرجات في بداية التدريب." },
          { en: "Monitor per-layer gradient norm ratios during the first 500 steps.", ar: "راقب نسبة معيار التدرج لكل طبقة خلال أول 500 خطوة." },
        ],
      },
      {
        id: "n2",
        title: { en: "2. Scaled Dot-Product Self-Attention", ar: "2. آلية الانتباه الذاتي الموزون" },
        body: {
          en: "Every token projects into three roles: Query (what it seeks), Key (what it offers), and Value (the payload it shares). Compatibility scores decide how much context blends into the next representation.",
          ar: "يُحوّل كل رمز إلى ثلاثة أدوار: استعلام Query (ما يبحث عنه)، ومفتاح Key (ما يعرضه)، وقيمة Value (المحتوى الذي يشاركه). تحدد درجات التوافق مقدار السياق المدمج في التمثيل التالي.",
        },
        formula: "Attention(Q, K, V) = softmax((Q Kᵀ) / √dₖ) · V",
        callout: {
          kind: "warning",
          title: { en: "Common Misconception", ar: "خطأ شائع" },
          text: {
            en: "Attention weights are not always faithful explanations—they reflect soft routing across residual streams, not isolated word attribution.",
            ar: "أوزان الانتباه ليست دائماً تفسيراً سببياً دقيقاً، بل تعكس توجيهاً مرناً للمعلومات عبر المسار المتبقي.",
          },
        },
        bullets: [
          { en: "Dividing by √dₖ counters variance growth when dot products sum dₖ terms.", ar: "القسمة على √dₖ تعادل تضخم التباين الناتج عن جمع dₖ من الحدود." },
          { en: "Multi-head splits let distinct subspaces track syntax, coreference, and position in parallel.", ar: "تتيح الرؤوس المتعددة تتبع النحو والإحالة والموضع بالتوازي." },
          { en: "Causal masking enforces left-to-right token generation during training.", ar: "القناع السببي يمنع النموذج من رؤية الرموز المستقبلية أثناء التدريب." },
        ],
      },
      {
        id: "n3",
        title: { en: "3. AdamW & Cosine Learning Rate Schedules", ar: "3. خوارزمية AdamW وجدولة معدل التعلّم" },
        body: {
          en: "Adaptive optimizers assign each parameter its own effective step size using first and second moment estimates. Pairing linear warmup with cosine decay prevents violent updates right after initialization.",
          ar: "يمنح المحسّن التكيفي كل معامل حجم خطوة خاصاً به اعتماداً على تقديرات العزمين الأول والثاني. ودمج الإحماء الخطي مع الخفض الجيبي يمنع التحديثات العنيفة في البداية.",
        },
        callout: {
          kind: "takeaway",
          title: { en: "Exam Takeaway", ar: "خلاصة للامتحان" },
          text: {
            en: "AdamW separates weight decay (λ·θ) from gradient normalization, preventing large-gradient parameters from escaping regularization.",
            ar: "تفصل AdamW تحلل الأوزان عن تطبيع التدرج، فلا تفلت المعاملات ذات التدرجات الكبيرة من التنظيم.",
          },
        },
        bullets: [
          { en: "Warmup covers 2–5% of total training steps.", ar: "يغطي الإحماء الخطي بين 2% و5% من إجمالي الخطوات." },
          { en: "Typical betas: β₁ = 0.9, β₂ = 0.95 for large language models.", ar: "القيم الشائعة: β₁ = 0.9 و β₂ = 0.95 للنماذج اللغوية الكبيرة." },
          { en: "Gradient clipping at norm 1.0 protects stability from outlier batches.", ar: "قصّ التدرج عند معيار 1.0 يحمي الاستقرار من الدفعات الشاذة." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "root",
        label: { en: "Transformer Layer", ar: "طبقة المحوّل" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: {
          en: "Core building block combining attention routing, residual highways, and feed-forward refinement.",
          ar: "الوحدة الأساسية التي تجمع بين التوجيه بالانتباه، والمسارات المتبقية، والشبكة الأمامية.",
        },
        x: 50,
        y: 16,
        tier: "root",
        connections: ["norm", "attn", "ffn"],
      },
      {
        id: "norm",
        label: { en: "Pre-LayerNorm", ar: "التطبيع المسبق" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Stabilizes activations before sub-layers so gradients flow evenly from output back to layer 1.",
          ar: "يثبّت التفعيلات قبل كل طبقة فرعية لضمان تدفق التدرج بسلاسة حتى الطبقة الأولى.",
        },
        x: 18,
        y: 48,
        tier: "core",
        connections: ["grad"],
      },
      {
        id: "attn",
        label: { en: "Multi-Head Attention", ar: "انتباه متعدد الرؤوس" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Computes parallel Q·Kᵀ/√dₖ compatibility maps so tokens dynamically gather context.",
          ar: "يحسب خرائط توافق متوازية لجمع السياق ديناميكياً بين الرموز.",
        },
        x: 50,
        y: 50,
        tier: "core",
        connections: ["scale", "grad"],
      },
      {
        id: "ffn",
        label: { en: "MLP + Residual", ar: "الشبكة الأمامية + متبقي" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Non-linear feature transformation added back onto the clean residual stream.",
          ar: "تحويل غير خطي للخصائص يُضاف مباشرة إلى المسار المتبقي النظيف.",
        },
        x: 82,
        y: 48,
        tier: "core",
        connections: ["opt"],
      },
      {
        id: "grad",
        label: { en: "Healthy Gradient Flow", ar: "تدفق تدرج متوازن" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Eliminates vanishing gradients, unlocking stable training across 100+ layers.",
          ar: "يقضي على تلاشي التدرج ويتيح تدريباً مستقراً لعشرات الطبقات.",
        },
        x: 28,
        y: 82,
        tier: "leaf",
        connections: [],
      },
      {
        id: "scale",
        label: { en: "1/√dₖ Stabilization", ar: "موازنة 1/√dₖ" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Keeps softmax sharp yet differentiable without collapsing into one-hot spikes.",
          ar: "تحفظ دقة softmax وقابليتها للاشتقاق دون تشبع مفاجئ.",
        },
        x: 54,
        y: 84,
        tier: "leaf",
        connections: [],
      },
      {
        id: "opt",
        label: { en: "AdamW Convergence", ar: "تقارب AdamW" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Faster, cleaner generalization via decoupled weight decay and cosine warmup.",
          ar: "تعميم أسرع وأنظف عبر فصل تحلل الأوزان مع جدولة الإحماء.",
        },
        x: 80,
        y: 82,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "sc-1",
        badge: { en: "Production Incident", ar: "حادثة إنتاجية" },
        title: {
          en: "Loss spiked to NaN at step 1,420",
          ar: "قفزت دالة الخسارة إلى NaN عند الخطوة 1,420",
        },
        context: {
          en: "Your team doubled the hidden dimension from 512 to 1024 on a multilingual summarizer while reusing yesterday's learning rate.",
          ar: "ضاعف فريقك بُعد الطبقة المخفية من 512 إلى 1024 مع إعادة استخدام نفس معدل التعلّم السابق.",
        },
        challenge: {
          en: "Attention logits saturated inside half-precision (FP16), overflowing softmax exponents.",
          ar: "تشبّعت قيم الانتباه داخل دقة FP16 مما أدى إلى فيضان حسابي في دالة softmax.",
        },
        solution: {
          en: "Verify the 1/√dₖ scaling factor, switch critical softmax accumulators to FP32/BF16, add 500-step linear warmup, and clip gradient norm at 1.0.",
          ar: "تحقق من معامل 1/√dₖ، حوّل حسابات softmax إلى FP32/BF16، أضف إحماءً خطياً لـ 500 خطوة، وقصّ معيار التدرج عند 1.0.",
        },
        metric: { label: { en: "Stability Recovery", ar: "استعادة الاستقرار" }, value: "99.4%" },
        steps: [
          { en: "Inspect max attention logit per layer right before step 1,420.", ar: "افحص أعلى قيمة قبل softmax في كل طبقة قبل الخطوة 1,420." },
          { en: "Enable BF16 mixed precision for wider dynamic exponent range.", ar: "فعّل الدقة المختلطة BF16 لنطاق أوسع دون فيضان." },
          { en: "Halve peak learning rate and extend linear warmup.", ar: "خفّض ذروة معدل التعلّم للنصف ومدّد الإحماء الخطي." },
        ],
      },
      {
        id: "sc-2",
        badge: { en: "Architecture Trade-off", ar: "مقايضة معمارية" },
        title: {
          en: "Long-document medical QA missing citations",
          ar: "نموذج طبي يغفل الاستشهاد في المستندات الطويلة",
        },
        context: {
          en: "Doctors upload 60-page discharge notes and need exact references tied to lab numbers.",
          ar: "يرفع الأطباء تقارير من 60 صفحة ويحتاجون إشارات دقيقة مرتبطة بنتائج المختبر.",
        },
        challenge: {
          en: "Single-head attention blurred numerical values with nearby narrative prose.",
          ar: "الرأس الواحد يخلط القيم الرقمية بالسرد النصي المجاور.",
        },
        solution: {
          en: "Move to Multi-Head Attention with 12 specialized heads and add Rotary Position Embeddings (RoPE) so distant labs stay sharply linked.",
          ar: "الانتقال إلى انتباه متعدد الرؤوس (12 رأساً) مع تضمينات موضع دورانية RoPE لربط الأرقام البعيدة بدقة.",
        },
        metric: { label: { en: "Citation Precision", ar: "دقة الاستشهاد" }, value: "+31%" },
        steps: [
          { en: "Segment context into structured chunks with preserved headings.", ar: "قسّم النص إلى مقاطع تحافظ على العناوين الهيكلية." },
          { en: "Track head entropy to verify specialization across numeric vs. text tokens.", ar: "راقب إنتروبيا الرؤوس للتأكد من تخصصها بين الأرقام والنصوص." },
          { en: "Evaluate recall on needles placed at 10%, 50%, and 90% depth.", ar: "اختبر الاسترجاع لمعلومات موضوعة عند أعماق 10% و50% و90%." },
        ],
      },
    ],
    flashcards: [
      {
        id: "fc-1",
        front: {
          en: "Why do we divide QKᵀ by √dₖ in scaled dot-product attention?",
          ar: "لماذا نقسم QKᵀ على √dₖ في آلية الانتباه الموزون؟",
        },
        back: {
          en: "To keep dot-product variance near 1 so softmax does not saturate into tiny, vanishing gradients as dₖ grows.",
          ar: "لإبقاء تباين الضرب النقطي قريباً من 1 ومنع تشبع softmax وتلاشي التدرجات كلما زاد dₖ.",
        },
        tag: { en: "Attention", ar: "الانتباه" },
      },
      {
        id: "fc-2",
        front: {
          en: "What makes AdamW meaningfully better than classic Adam?",
          ar: "ما الذي يجعل AdamW أفضل فعلياً من Adam التقليدية؟",
        },
        back: {
          en: "AdamW decouples weight decay from the adaptive gradient update, giving consistent regularization across all weights.",
          ar: "تفصل AdamW تحلل الأوزان عن التحديث التكيفي للتدرج، مما يضمن تنظيماً متسقاً لكل المعاملات.",
        },
        tag: { en: "Optimization", ar: "التحسين" },
      },
      {
        id: "fc-3",
        front: {
          en: "Why do modern Transformers prefer Pre-LayerNorm over Post-LayerNorm?",
          ar: "لماذا تفضل المحولات الحديثة Pre-LayerNorm على Post-LayerNorm؟",
        },
        back: {
          en: "Pre-Norm preserves an unobstructed additive residual highway, stabilizing gradients even with minimal warmup.",
          ar: "يحافظ Pre-Norm على مسار متبقٍ جمعي نقي يثبّت التدرجات حتى مع إحماء قصير.",
        },
        tag: { en: "Stability", ar: "الاستقرار" },
      },
      {
        id: "fc-4",
        front: {
          en: "What is the purpose of linear learning rate warmup?",
          ar: "ما الهدف من الإحماء الخطي لمعدل التعلّم؟",
        },
        back: {
          en: "Early second-moment estimates in AdamW are noisy; ramping α gently avoids destabilizing freshly initialized layers.",
          ar: "تقديرات العزم الثاني تكون مضطربة في البداية؛ الرفع التدريجي لـ α يمنع زعزعة الطبقات الجديدة.",
        },
        tag: { en: "Schedules", ar: "الجدولة" },
      },
    ],
    quiz: [
      {
        id: "qz-1",
        question: {
          en: "When embedding dimension dₖ quadruples from 64 to 256, how does the attention scale factor change?",
          ar: "إذا تضاعف بُعد dₖ أربع مرات من 64 إلى 256، كيف يتغير معامل التحجيم؟",
        },
        options: [
          { en: "It doubles from 8 to 16 (divides by 16)", ar: "يتضاعف من 8 إلى 16 (القسمة على 16)" },
          { en: "It quadruples from 64 to 256", ar: "يتضاعف أربع مرات من 64 إلى 256" },
          { en: "It stays constant at 8", ar: "يبقى ثابتاً عند 8" },
          { en: "It shrinks by half from 8 to 4", ar: "ينخفض للنصف من 8 إلى 4" },
        ],
        correctIndex: 0,
        explanation: {
          en: "The denominator is √dₖ. √64 = 8 and √256 = 16, keeping unit variance regardless of width.",
          ar: "المقام هو √dₖ. جذر 64 يساوي 8 وجذر 256 يساوي 16، ما يحافظ على ثبات التباين.",
        },
      },
      {
        id: "qz-2",
        question: {
          en: "Which fix directly resolves sudden gradient explosion during early Transformer training?",
          ar: "أي إجراء يعالج بشكل مباشر انفجار التدرجات في بداية تدريب المحوّل؟",
        },
        options: [
          { en: "Removing residual connections entirely", ar: "إزالة الروابط المتبقية بالكامل" },
          { en: "Increasing peak learning rate by 5×", ar: "زيادة ذروة معدل التعلّم 5 أضعاف" },
          { en: "Linear warmup combined with gradient clipping", ar: "الإحماء الخطي مع قصّ التدرج" },
          { en: "Eliminating LayerNorm layers", ar: "حذف طبقات LayerNorm" },
        ],
        correctIndex: 2,
        explanation: {
          en: "Warmup lets optimizer statistics settle while clipping hard-caps extreme outlier gradient norms.",
          ar: "يسمح الإحماء باستقرار إحصاءات المحسّن بينما يمنع القصّ تجاوز معيار التدرج للحد الآمن.",
        },
      },
      {
        id: "qz-3",
        question: {
          en: "What role do the Value (V) vectors play inside self-attention?",
          ar: "ما الدور الذي تؤديه متجهات القيمة (V) داخل الانتباه الذاتي؟",
        },
        options: [
          { en: "They measure compatibility between tokens", ar: "تقيس التوافق بين الرموز" },
          { en: "They supply the actual content mixed by attention weights", ar: "توفر المحتوى الفعلي الذي يُمزج بأوزان الانتباه" },
          { en: "They replace positional encodings", ar: "تحل محل ترميز المواضع" },
          { en: "They normalize the loss function", ar: "تطبّع دالة الخسارة" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Q and K determine the routing weights via softmax; V carries the representation blended into the output.",
          ar: "تحدد Q و K أوزان التوجيه عبر softmax، بينما تحمل V التمثيل الفعلي المدمج في المخرج.",
        },
      },
    ],
  },
  {
    id: "lec-unit-econ",
    title: {
      en: "SaaS Unit Economics & Growth Loops",
      ar: "اقتصاديات الوحدة وحلقات النمو في SaaS",
    },
    subtitle: {
      en: "LTV:CAC, net dollar retention, payback periods, and compounding referrals",
      ar: "نسبة LTV:CAC، والاحتفاظ الصافي بالإيرادات، وفترة الاسترداد",
    },
    subject: { en: "Product Strategy", ar: "استراتيجية المنتج" },
    sourceType: "PPTX",
    duration: "36 min",
    pageCount: 28,
    mastery: 62,
    lastStudied: { en: "Yesterday", ar: "أمس" },
    keyTakeaways: [
      {
        en: "Gross margin—not raw revenue—determines how fast a company can afford to acquire customers.",
        ar: "هامش الربح الإجمالي—وليس الإيراد الخام—هو ما يحدد سرعة قدرتك على اكتساب العملاء.",
      },
      {
        en: "Net Dollar Retention above 120% means existing cohorts outgrow churn automatically.",
        ar: "تجاوز صافي الاحتفاظ بالإيرادات 120% يعني أن العملاء الحاليين ينمون أسرع من معدل الإلغاء تلقائياً.",
      },
      {
        en: "CAC payback under 12 months turns growth from a cash sink into a self-funding flywheel.",
        ar: "استرداد تكلفة الاكتساب خلال أقل من 12 شهراً يحول النمو إلى عجلة ذاتية التمويل.",
      },
    ],
    notes: [
      {
        id: "ue-1",
        title: { en: "1. Gross-Margin Adjusted LTV:CAC", ar: "1. نسبة LTV:CAC المعدّلة بهامش الربح" },
        body: {
          en: "Lifetime Value measures net contribution over a customer's lifespan. Dividing LTV by fully loaded CAC reveals whether each new dollar spent on acquisition compounds enterprise value.",
          ar: "تقيس القيمة الدائمة للعميل صافي المساهمة طوال مدة بقائه. وقسمتها على التكلفة الكاملة للاكتساب تكشف هل كل دولار يُنفق يضاعف قيمة الشركة فعلياً.",
        },
        formula: "LTV = (ARPA × Gross Margin %) / Monthly Churn",
        callout: {
          kind: "takeaway",
          title: { en: "Healthy Benchmark", ar: "المعيار الصحي" },
          text: {
            en: "Target LTV:CAC ≥ 3:1 with CAC payback ≤ 12 months for capital-efficient B2B SaaS.",
            ar: "استهدف نسبة LTV:CAC لا تقل عن 3:1 مع فترة استرداد لا تتجاوز 12 شهراً.",
          },
        },
        bullets: [
          { en: "Include sales salaries, ad spend, and onboarding costs inside CAC.", ar: "أدرج رواتب المبيعات والإعلانات وتكاليف التهيئة داخل CAC." },
          { en: "Never compute LTV using top-line revenue without gross margin.", ar: "لا تحسب LTV أبداً باستخدام الإيراد الإجمالي دون خصم التكلفة." },
        ],
      },
      {
        id: "ue-2",
        title: { en: "2. Net Dollar Retention (NDR)", ar: "2. صافي الاحتفاظ بالإيرادات (NDR)" },
        body: {
          en: "NDR tracks how much a single cohort spends 12 months later—including upgrades, seat expansion, contractions, and churn.",
          ar: "يتتبع مؤشر NDR مقدار إنفاق نفس مجموعة العملاء بعد 12 شهراً، شاملاً الترقيات والتوسع والتقليص والإلغاء.",
        },
        formula: "NDR = (Start MRR + Expansion − Churn) / Start MRR",
        bullets: [
          { en: "NDR > 110% signals strong product-market fit.", ar: "تجاوز NDR حاجز 110% يدل على ملاءمة قوية للسوق." },
          { en: "Expansion revenue is the cheapest growth dollar in software.", ar: "إيرادات التوسع هي أرخص دولار نمو في عالم البرمجيات." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "ue-root",
        label: { en: "SaaS Growth Engine", ar: "محرك نمو SaaS" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: {
          en: "Self-compounding revenue system balancing acquisition cost against retention depth.",
          ar: "نظام إيرادات تراكمي يوازن بين تكلفة الاكتساب وعمق الاحتفاظ.",
        },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["cac", "ltv"],
      },
      {
        id: "cac",
        label: { en: "CAC & Payback", ar: "تكلفة الاكتساب والاسترداد" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Fully loaded cost to win one account divided by monthly gross profit.",
          ar: "التكلفة الكاملة لاكتساب عميل مقسومة على الربح الإجمالي الشهري.",
        },
        x: 24,
        y: 52,
        tier: "core",
        connections: ["cash"],
      },
      {
        id: "ltv",
        label: { en: "Retention & NDR", ar: "الاحتفاظ والتوسع" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "How long cohorts remain active and expand seats over time.",
          ar: "مدة بقاء العملاء ومعدل توسعهم في استخدام المنصة.",
        },
        x: 76,
        y: 52,
        tier: "core",
        connections: ["comp"],
      },
      {
        id: "cash",
        label: { en: "Capital Efficiency", ar: "كفاءة رأس المال" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Rapid cash recycle allows reinvesting without excessive dilution.",
          ar: "سرعة تدوير النقد تتيح إعادة الاستثمار دون استنزاف التمويل.",
        },
        x: 28,
        y: 84,
        tier: "leaf",
        connections: [],
      },
      {
        id: "comp",
        label: { en: "Compounding ARR", ar: "نمو ARR تراكمي" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Existing cohorts expand faster than churn, raising enterprise valuation multiples.",
          ar: "توسع المجموعات الحالية يتجاوز الإلغاء ويرفع مضاعف التقييم.",
        },
        x: 72,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "ue-sc-1",
        badge: { en: "Pricing Case", ar: "حالة تسعير" },
        title: {
          en: "Fast sign-ups, shrinking bank balance",
          ar: "نمو سريع في التسجيلات مع تآكل السيولة",
        },
        context: {
          en: "A productivity startup adds 400 teams/month at $29/mo, yet burn rate jumps every quarter.",
          ar: "تضيف شركة ناشئة 400 فريق شهرياً باشتراك 29$، لكن معدل الحرق يرتفع كل ربع سنة.",
        },
        challenge: {
          en: "CAC hit $580 with 65% gross margin, pushing payback beyond 30 months.",
          ar: "بلغت تكلفة الاكتساب 580$ بهامش 65%، فتجاوزت فترة الاسترداد 30 شهراً.",
        },
        solution: {
          en: "Introduce annual billing with 15% discount and usage-based seats to pull payback under 10 months.",
          ar: "تقديم خطط سنوية بخصم 15% وتسعير حسب المقاعد لخفض فترة الاسترداد لأقل من 10 أشهر.",
        },
        metric: { label: { en: "Payback Shift", ar: "تحسن الاسترداد" }, value: "30m → 9m" },
        steps: [
          { en: "Audit channel-level CAC across paid search vs. organic.", ar: "افحص تكلفة الاكتساب لكل قناة على حدة." },
          { en: "Shift default checkout toggle to annual plans.", ar: "اجعل الخيار الافتراضي في الدفع هو الخطة السنوية." },
          { en: "Pause campaigns exceeding 14-month payback.", ar: "أوقف الحملات التي تتجاوز فترة استرداد 14 شهراً." },
        ],
      },
    ],
    flashcards: [
      {
        id: "ue-fc-1",
        front: { en: "What does NDR above 100% prove?", ar: "ماذا يثبت تجاوز مؤشر NDR حاجز 100%؟" },
        back: {
          en: "Existing customers are expanding spend faster than downgrades and churn combined.",
          ar: "أن توسع العملاء الحاليين يفوق الإلغاء والتقليص مجتمعين.",
        },
        tag: { en: "Retention", ar: "الاحتفاظ" },
      },
      {
        id: "ue-fc-2",
        front: { en: "Why must LTV be multiplied by gross margin?", ar: "لماذا يجب ضرب LTV في هامش الربح الإجمالي؟" },
        back: {
          en: "Because hosting, AI inference, and support costs never become free cash to repay CAC.",
          ar: "لأن تكاليف الاستضافة والدعم لا تتحول إلى نقد حر لسداد تكلفة الاكتساب.",
        },
        tag: { en: "Unit Economics", ar: "اقتصاديات الوحدة" },
      },
    ],
    quiz: [
      {
        id: "ue-qz-1",
        question: {
          en: "A SaaS product has ARPA = $100, Gross Margin = 80%, and Monthly Churn = 2%. What is its LTV?",
          ar: "منتج SaaS لديه متوسط إيراد 100$، وهامش ربح 80%، وإلغاء شهري 2%. ما قيمة LTV؟",
        },
        options: [
          { en: "$2,000", ar: "$2,000" },
          { en: "$4,000", ar: "$4,000" },
          { en: "$5,000", ar: "$5,000" },
          { en: "$8,000", ar: "$8,000" },
        ],
        correctIndex: 1,
        explanation: {
          en: "LTV = ($100 × 0.80) / 0.02 = $80 / 0.02 = $4,000.",
          ar: "LTV = (100 × 0.80) ÷ 0.02 = 80 ÷ 0.02 = 4,000$.",
        },
      },
    ],
  },
  {
    id: "lec-neuro-mem",
    title: {
      en: "Memory Consolidation & Spaced Retrieval",
      ar: "ترسيخ الذاكرة والاسترجاع المتباعد",
    },
    subtitle: {
      en: "Synaptic plasticity, the forgetting curve, and testing effect protocols",
      ar: "اللدونة المشبكية، ومنحنى النسيان، وبروتوكولات أثر الاختبار",
    },
    subject: { en: "Cognitive Science", ar: "العلوم المعرفية" },
    sourceType: "MP4",
    duration: "29 min",
    pageCount: 18,
    mastery: 91,
    lastStudied: { en: "3d ago", ar: "قبل 3 أيام" },
    keyTakeaways: [
      {
        en: "Retrieving a memory slightly before it fades strengthens recall 2.4× more than rereading notes.",
        ar: "استدعاء المعلومة قبل أن تتلاشى بقليل يقوي تذكرها بمقدار 2.4 ضعف مقارنة بإعادة القراءة.",
      },
      {
        en: "Sleep replays hippocampal patterns into neocortical long-term storage.",
        ar: "يعيد النوم تشغيل أنماط الحصين لنقلها إلى التخزين طويل المدى في القشرة الدماغية.",
      },
    ],
    notes: [
      {
        id: "nm-1",
        title: { en: "1. Desirable Difficulty & Active Recall", ar: "1. الصعوبة المرغوبة والاسترجاع النشط" },
        body: {
          en: "Passive highlighting creates fluency illusions. When you force your brain to reconstruct an answer from scratch, retrieval pathways thicken rapidly.",
          ar: "التظليل السلبي يخلق وهماً بالإتقان. أما حين تجبر دماغك على إعادة بناء الإجابة من الصفر، فإن مسارات الاسترجاع تتقوى بسرعة ملموسة.",
        },
        formula: "R(t) = e^(−t / S)",
        bullets: [
          { en: "Schedule reviews at 1 day, 3 days, 7 days, and 21 days.", ar: "جدول المراجعات بعد يوم، و3 أيام، و7 أيام، و21 يوماً." },
          { en: "Interleave related topics so your brain chooses the right tool.", ar: "ادمج المواضيع المتقاربة ليدرّب دماغك على اختيار الأداة المناسبة." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "nm-root",
        label: { en: "Durable Learning", ar: "تعلّم راسخ" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: {
          en: "Converting fragile short-term traces into flexible long-term mastery.",
          ar: "تحويل الآثار القصيرة الهشة إلى إتقان مرن طويل المدى.",
        },
        x: 50,
        y: 20,
        tier: "root",
        connections: ["ret", "slp"],
      },
      {
        id: "ret",
        label: { en: "Active Recall", ar: "الاسترجاع النشط" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Effortful retrieval cues rebuild stronger synaptic weight.",
          ar: "جهد الاسترجاع يعيد تقوية الروابط المشبكية.",
        },
        x: 28,
        y: 56,
        tier: "core",
        connections: ["ltm"],
      },
      {
        id: "slp",
        label: { en: "Sleep Replay", ar: "إعادة التشغيل أثناء النوم" },
        role: { en: "Core Mechanism", ar: "آلية محورية" },
        summary: {
          en: "Consolidates daytime learning from hippocampus to cortex.",
          ar: "تثبّت ما تعلّمته نهاراً وتنقله إلى القشرة الدماغية.",
        },
        x: 72,
        y: 56,
        tier: "core",
        connections: ["ltm"],
      },
      {
        id: "ltm",
        label: { en: "Effortless Recall", ar: "استدعاء تلقائي" },
        role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
        summary: {
          en: "Fast, calm access under real-world and exam pressure.",
          ar: "وصول سريع وهادئ للمعلومة تحت ضغط الاختبارات والواقع.",
        },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "nm-sc-1",
        badge: { en: "Study Protocol", ar: "بروتوكول مذاكرة" },
        title: {
          en: "Replacing 6-hour cramming with 35-minute blocks",
          ar: "استبدال 6 ساعات من الحشو بجلسات 35 دقيقة",
        },
        context: {
          en: "Medical students retained less than 25% after passive slide rereading.",
          ar: "لم يحتفظ طلاب الطب بأكثر من 25% بعد إعادة قراءة الشرائح سلبياً.",
        },
        challenge: {
          en: "High confidence during review masked weak retrieval under exam silence.",
          ar: "الثقة العالية أثناء القراءة أخفت ضعف الاستدعاء وقت الامتحان.",
        },
        solution: {
          en: "Flip immediately to flashcards + 5-question drills within 24 hours of lecture.",
          ar: "الانتقال فوراً إلى البطاقات واختبار من 5 أسئلة خلال 24 ساعة من المحاضرة.",
        },
        metric: { label: { en: "30-Day Recall", ar: "استرجاع بعد 30 يوماً" }, value: "2.4×" },
        steps: [
          { en: "Close notes after reading each section.", ar: "أغلق الملاحظات بعد قراءة كل قسم." },
          { en: "Write 3 core ideas purely from memory.", ar: "اكتب 3 أفكار محورية من الذاكرة فقط." },
          { en: "Review misses the following morning.", ar: "راجع النقاط المنسية صباح اليوم التالي." },
        ],
      },
    ],
    flashcards: [
      {
        id: "nm-fc-1",
        front: { en: "What is the 'fluency illusion'?", ar: "ما هو «وهم الطلاقة» في المذاكرة؟" },
        back: {
          en: "Mistaking ease of rereading familiar text for actual ability to recall it unaided.",
          ar: "الخلط بين سهولة إعادة قراءة نص مألوف والقدرة الفعلية على استدعائه دون مساعدة.",
        },
        tag: { en: "Memory", ar: "الذاكرة" },
      },
    ],
    quiz: [
      {
        id: "nm-qz-1",
        question: {
          en: "When is the highest-leverage moment to review a flashcard?",
          ar: "ما أفضل لحظة لمراجعة بطاقة استرجاع لتحقيق أقصى أثر؟",
        },
        options: [
          { en: "Immediately after reading it 5 times", ar: "بعد قراءتها 5 مرات متتالية فوراً" },
          { en: "Right before it fades from memory", ar: "قبل أن تتلاشى من الذاكرة بقليل" },
          { en: "Only once the night before finals", ar: "مرة واحدة فقط ليلة الامتحان" },
          { en: "Never—rereading is faster", ar: "أبداً، إعادة القراءة أسرع" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Effortful retrieval right at the edge of forgetting maximizes memory stability (S).",
          ar: "الاسترجاع عند حافة النسيان يضاعف استقرار الذاكرة بأكبر قدر ممكن.",
        },
      },
    ],
  },
];

export const SAMPLE_UPLOAD_LECTURE: Lecture = {
  id: "lec-quantum-sample",
  title: {
    en: "Quantum Computing Fundamentals: Qubits & Gates",
    ar: "أساسيات الحوسبة الكمومية: الكيوبت والبوابات",
  },
  subtitle: {
    en: "Superposition, Bloch sphere geometry, Hadamard gates, and entanglement",
    ar: "التراكب الكمومي، وكرة بلوخ، وبوابة هادامارد، والتشابك الكمومي",
  },
  subject: { en: "Quantum Physics", ar: "الفيزياء الكمومية" },
  sourceType: "PDF",
  duration: "42 min",
  pageCount: 26,
  mastery: 24,
  lastStudied: { en: "Just now", ar: "الآن" },
  keyTakeaways: [
    {
      en: "A qubit holds a coherent linear combination α|0⟩ + β|1⟩ where |α|² + |β|² = 1.",
      ar: "يحمل الكيوبت تركيبة خطية مترابطة α|0⟩ + β|1⟩ بحيث |α|² + |β|² = 1.",
    },
    {
      en: "Quantum gates are unitary matrices—reversible rotations on the Bloch sphere.",
      ar: "البوابات الكمومية هي مصفوفات وحدوية تمثل دورانات عكوسة على كرة بلوخ.",
    },
  ],
  notes: [
    {
      id: "qc-1",
      title: { en: "1. Beyond Classical Bits", ar: "1. ما وراء البت الكلاسيكي" },
      body: {
        en: "While classical bits sit deterministically at 0 or 1, qubits encode both amplitude and relative phase on the surface of a unit sphere until measurement collapses the state.",
        ar: "بينما يستقر البت الكلاسيكي عند 0 أو 1، يخزن الكيوبت السعة والطور النسبي على سطح كرة وحدة حتى يتسبب القياس في انهيار الحالة.",
      },
      formula: "|ψ⟩ = α|0⟩ + β|1⟩,   |α|² + |β|² = 1",
      callout: {
        kind: "insight",
        title: { en: "Interference is the Superpower", ar: "التداخل هو السر الحقيقي" },
        text: {
          en: "Quantum speedups come from amplifying correct answer amplitudes via constructive interference—not merely checking everything in parallel.",
          ar: "يأتي التفوق الكمومي من تضخيم احتمالات الإجابة الصحيحة بالتداخل البنّاء، وليس مجرد الفحص المتوازي.",
        },
      },
      bullets: [
        { en: "Hadamard (H) creates equal superposition: |0⟩ → (|0⟩ + |1⟩)/√2.", ar: "بوابة هادامارد (H) تنشئ تراكباً متساوياً بين 0 و1." },
        { en: "CNOT entangles two qubits so their outcomes correlate instantaneously.", ar: "بوابة CNOT تشبك كيوبتين لترتبط نتائجهما فورياً." },
      ],
    },
  ],
  conceptMap: [
    {
      id: "qc-root",
      label: { en: "Qubit State |ψ⟩", ar: "حالة الكيوبت |ψ⟩" },
      role: { en: "Foundation", ar: "الأساس" },
      summary: { en: "Unit vector on the Bloch sphere carrying amplitude & phase.", ar: "متجه وحدة على كرة بلوخ يحمل السعة والطور." },
      x: 50,
      y: 20,
      tier: "root",
      connections: ["qc-h", "qc-cnot"],
    },
    {
      id: "qc-h",
      label: { en: "Hadamard Gate", ar: "بوابة هادامارد" },
      role: { en: "Core Mechanism", ar: "آلية محورية" },
      summary: { en: "Places |0⟩ into equal 50/50 superposition.", ar: "تضع |0⟩ في تراكب متساوٍ." },
      x: 28,
      y: 56,
      tier: "core",
      connections: ["qc-int"],
    },
    {
      id: "qc-cnot",
      label: { en: "CNOT Entanglement", ar: "التشابك عبر CNOT" },
      role: { en: "Core Mechanism", ar: "آلية محورية" },
      summary: { en: "Creates Bell pairs with correlated measurement outcomes.", ar: "تنشئ أزواج بيل المتشابكة." },
      x: 72,
      y: 56,
      tier: "core",
      connections: ["qc-int"],
    },
    {
      id: "qc-int",
      label: { en: "Algorithmic Speedup", ar: "تفوق خوارزمي" },
      role: { en: "Applied Outcome", ar: "أثر تطبيقي" },
      summary: { en: "Constructive interference amplifies correct solutions.", ar: "التداخل البنّاء يضخّم الحلول الصحيحة." },
      x: 50,
      y: 84,
      tier: "leaf",
      connections: [],
    },
  ],
  scenarios: [
    {
      id: "qc-sc-1",
      badge: { en: "Cryptography", ar: "التشفير" },
      title: { en: "Why RSA keys fear quantum interference", ar: "لماذا تهدد الحوسبة الكمومية مفاتيح RSA؟" },
      context: {
        en: "Modern banking relies on factoring massive semiprimes remaining intractable classically.",
        ar: "تعتمد البنوك على صعوبة تحليل الأعداد الضخمة إلى عواملها الأولية.",
      },
      challenge: {
        en: "Classical factoring scales sub-exponentially as key sizes double.",
        ar: "التحليل الكلاسيكي يصبح مستحيلاً عملياً مع مضاعفة طول المفتاح.",
      },
      solution: {
        en: "Shor's algorithm maps factoring to period-finding solved via the Quantum Fourier Transform.",
        ar: "تحوّل خوارزمية شور المسألة إلى إيجاد دورية تُحل بتحويل فورييه الكمومي.",
      },
      metric: { label: { en: "Speedup Class", ar: "فئة التسريع" }, value: "Exponential" },
      steps: [
        { en: "Prepare superposition over candidate exponents.", ar: "جهز تراكباً كمومياً للأسس المرشحة." },
        { en: "Apply modular exponentiation into target register.", ar: "طبق الرفع الأسي المعياري في السجل الهدف." },
        { en: "Measure QFT output to extract hidden period r.", ar: "قِس مخرج تحويل فورييه لاستخراج الدورة r." },
      ],
    },
  ],
  flashcards: [
    {
      id: "qc-fc-1",
      front: { en: "What must |α|² + |β|² always equal for a valid qubit?", ar: "كم يجب أن يساوي |α|² + |β|² لأي كيوبت صالح؟" },
      back: { en: "Exactly 1 — total measurement probability must sum to 100%.", ar: "1 تماماً — لأن مجموع احتمالات القياس يساوي 100%." },
      tag: { en: "Foundations", ar: "الأساسيات" },
    },
  ],
  quiz: [
    {
      id: "qc-qz-1",
      question: {
        en: "What does applying a Hadamard gate twice (H · H) to |0⟩ produce?",
        ar: "ماذا ينتج عن تطبيق بوابة هادامارد مرتين (H · H) على |0⟩؟",
      },
      options: [
        { en: "Returns deterministically to |0⟩", ar: "تعود الحالة بدقة إلى |0⟩" },
        { en: "Flips deterministically to |1⟩", ar: "تتحول بدقة إلى |1⟩" },
        { en: "Destroys the qubit", ar: "تدمر الكيوبت" },
        { en: "Creates a random bit", ar: "تنتج بتاً عشوائياً" },
      ],
      correctIndex: 0,
      explanation: {
        en: "Hadamard is self-inverse (H² = I), proving quantum interference can cancel amplitudes back to |0⟩.",
        ar: "هادامارد معكوس ذاتي (H² = I)، ما يبرهن كيف يعيد التداخل الحالة إلى |0⟩.",
      },
    },
  ],
};

export const WEEKLY_ACTIVITY = [
  { day: { en: "Sat", ar: "س" }, hours: 1.4 },
  { day: { en: "Sun", ar: "ح" }, hours: 2.1 },
  { day: { en: "Mon", ar: "ن" }, hours: 1.8 },
  { day: { en: "Tue", ar: "ث" }, hours: 2.9 },
  { day: { en: "Wed", ar: "ر" }, hours: 2.4 },
  { day: { en: "Thu", ar: "خ" }, hours: 3.1 },
  { day: { en: "Fri", ar: "ج" }, hours: 1.9 },
];
