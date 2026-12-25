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
    eyebrow: { en: "Scenario 01 • Opening the Deck", ar: "الموقف 01 • فتحت السلايدات" },
    prompt: {
      en: "You open a 40-slide deck on a topic you've never seen before midterms. What unlocks it in the first 3 minutes?",
      ar: "فتحت 40 سلايد قبل الميد وأنت ما تدري وش السالفة! وش أول شي يفتح مخك خلال 3 دقايق؟",
    },
    options: [
      {
        id: "q1-a",
        style: "visual",
        label: { en: "One clean map connecting everything", ar: "خريطة وحدة نظيفة تربط كل شي" },
        hint: { en: "Show me the big picture before details.", ar: "خلني أشوف الصورة الكبيرة أول." },
      },
      {
        id: "q1-b",
        style: "applied",
        label: { en: "A real problem this idea actually solves", ar: "مشكلة من الواقع حلتها هالفكرة" },
        hint: { en: "Tell me why anyone bothered inventing it.", ar: "علمني ليش اخترعوها أصلاً." },
      },
      {
        id: "q1-c",
        style: "story",
        label: { en: "A funny everyday analogy over coffee", ar: "سالفة وتشبيه قريب من حياتنا" },
        hint: { en: "Link it to something I already know.", ar: "اربطها بشي أعيشه كل يوم." },
      },
      {
        id: "q1-d",
        style: "structured",
        label: { en: "A sharp 5-bullet cheat sheet", ar: "زبدة حادة في 5 نقاط بدون حشو" },
        hint: { en: "Give me the skeleton straight up.", ar: "هات الهيكل والزبدة على طول." },
      },
    ],
  },
  {
    id: "q2",
    eyebrow: { en: "Scenario 02 • Explaining to Your Friend", ar: "الموقف 02 • تشرح لخويّك" },
    prompt: {
      en: "Your friend begs you to explain a tough topic at a coffee shop in 2 minutes. What's your natural move?",
      ar: "خويّك ناشب لك بالكوفي: «اشرح لي الموضوع بدقيقتين بس!» وش تسوي تلقائياً؟",
    },
    options: [
      {
        id: "q2-a",
        style: "visual",
        label: { en: "Draw boxes & arrows on a napkin", ar: "أرسم مربعات وأسهم على منديل الكوفي" },
        hint: { en: "My brain thinks in shapes.", ar: "تفكيري كله أشكال وخطوط." },
      },
      {
        id: "q2-b",
        style: "story",
        label: { en: "Tell a quick memorable story about it", ar: "أقوله سالفة تضحّك تشرح الفكرة" },
        hint: { en: "Stories stick way longer.", ar: "السوالف ما تنمسح من الذاكرة." },
      },
      {
        id: "q2-c",
        style: "applied",
        label: { en: "Point to an app they use every day", ar: "أعطيه مثال بتطبيق يفتحه يومياً" },
        hint: { en: "Real apps make ideas click instantly.", ar: "التطبيقات الواقعية توصل الفكرة فوراً." },
      },
      {
        id: "q2-d",
        style: "structured",
        label: { en: "Break it into Step 1 → 2 → 3", ar: "أرتبها له: خطوة 1 ← 2 ← 3" },
        hint: { en: "Clean order beats clever jokes.", ar: "الترتيب الواضح أريح للراس." },
      },
    ],
  },
  {
    id: "q3",
    eyebrow: { en: "Scenario 03 • 9 PM Before Finals", ar: "الموقف 03 • الساعة 9 ليلة الفاينل" },
    prompt: {
      en: "It's 9 PM the night before a big final. Which review sheet instantly calms your nerves?",
      ar: "الساعة 9 بالليل وبكرا فاينل مصيري! أي ورقة مراجعة تريح قلبك وتخليك واثق؟",
    },
    options: [
      {
        id: "q3-a",
        style: "structured",
        label: { en: "One crisp table of rules & formulas", ar: "جدول واحد نظيف للقوانين والزبدة" },
        hint: { en: "Fast to scan without panic.", ar: "يمديك تمسحه بعينك بسرعة." },
      },
      {
        id: "q3-b",
        style: "visual",
        label: { en: "A color-coded concept map on 1 page", ar: "خريطة مفاهيم ملونة بصفحة وحدة" },
        hint: { en: "I remember where every box sits.", ar: "أتذكر مكان كل فكرة بالصفحة." },
      },
      {
        id: "q3-c",
        style: "applied",
        label: { en: "Past exam traps with worked fixes", ar: "أسئلة سابقة وفخاخ مع طريقة حلها" },
        hint: { en: "Practice beats passive rereading.", ar: "التدريب أقوى من القراءة مليون مرة." },
      },
      {
        id: "q3-d",
        style: "story",
        label: { en: "Quick narrative recap of why it matters", ar: "ملخص قصصي يذكّرني ليش كل قاعدة موجودة" },
        hint: { en: "Hearing the thread keeps me calm.", ar: "الربط القصصي يهدّي التوتر." },
      },
    ],
  },
  {
    id: "q4",
    eyebrow: { en: "Scenario 04 • Brain Freeze", ar: "الموقف 04 • علّقت بمعلومة" },
    prompt: {
      en: "You read the same paragraph twice and still feel blank. How do you get unstuck fastest?",
      ar: "قريت نفس الفقرة مرتين ومخك سوا «لا يوجد إشارة»! وش أسرع طريقة تفك العقدة؟",
    },
    options: [
      {
        id: "q4-a",
        style: "applied",
        label: { en: "Plug in tiny real numbers and test it", ar: "أجربها بمثال صغير وأرقام حقيقية" },
        hint: { en: "Seeing it move explains everything.", ar: "التجربة تكشف لك الخلطة فوراً." },
      },
      {
        id: "q4-b",
        style: "story",
        label: { en: "Strip jargon into a street metaphor", ar: "أترجمها لكلام بسيط وتشبيه من حياتنا" },
        hint: { en: "Zero fancy words, pure sense.", ar: "بدون تعقيد مصطلحات، بس معنى." },
      },
      {
        id: "q4-c",
        style: "visual",
        label: { en: "Trace arrows from cause to effect", ar: "أتتبع السبب والنتيجة على رسمة" },
        hint: { en: "Missing links jump out visually.", ar: "الحلقة الناقصة تبان فوراً قدام عيني." },
      },
      {
        id: "q4-d",
        style: "structured",
        label: { en: "Split it into tiny atomic definitions", ar: "أفككها لتعريفات صغيرة خطوة خطوة" },
        hint: { en: "Nail piece 1 before piece 2.", ar: "أفهم قطعة قطعة لين تكمل." },
      },
    ],
  },
  {
    id: "q5",
    eyebrow: { en: "Scenario 05 • 6 Months Later", ar: "الموقف 05 • بعد 6 شهور" },
    prompt: {
      en: "Six months after a great class, what's the ONE thing still stuck in your head?",
      ar: "بعد 6 شهور من مادة حبيتها، وش الشي الوحيد اللي لسه ثابت براسك وما نسيته؟",
    },
    options: [
      {
        id: "q5-a",
        style: "story",
        label: { en: "The funny story the professor told", ar: "السالفة اللي قالها الدكتور وضحّكت القاعة" },
        hint: { en: "Emotion locks memory forever.", ar: "الضحك والمواقف تلصق بالذاكرة." },
      },
      {
        id: "q5-b",
        style: "applied",
        label: { en: "The project or case I actually built", ar: "المشروع أو الحالة اللي طبقتها بيدي" },
        hint: { en: "Hands remember what eyes forget.", ar: "اللي تسويه بيدك مستحيل تنساه." },
      },
      {
        id: "q5-c",
        style: "visual",
        label: { en: "The mental snapshot of the key slide", ar: "صورة السلايد الأساسية بعيني" },
        hint: { en: "Visual layouts never really fade.", ar: "شكل الصفحة يبقى محفور ببالي." },
      },
      {
        id: "q5-d",
        style: "structured",
        label: { en: "The 3-rule checklist I still use", ar: "قاعدة الـ 3 نقاط اللي أرجع لها دايم" },
        hint: { en: "Compact frameworks age best.", ar: "الملخصات الصغيرة تعيش أطول." },
      },
    ],
  },
  {
    id: "q6",
    eyebrow: { en: "Scenario 06 • Your Dream Youfo Tab", ar: "الموقف 06 • تبويبك المفضل بيوفو" },
    prompt: {
      en: "If Youfo could build just ONE tab automatically for every lecture you drop, which one wins?",
      ar: "لو «يوفو» يضبط لك تبويب واحد بس تلقائي لكل محاضرة ترفعها، أي واحد تختار؟",
    },
    options: [
      {
        id: "q6-a",
        style: "visual",
        label: { en: "Interactive Concept Map", ar: "خريطة مفاهيم تفاعلية" },
        hint: { en: "See the whole architecture at a glance.", ar: "تشوف الفكرة كاملة بنظرة وحدة." },
      },
      {
        id: "q6-b",
        style: "applied",
        label: { en: "Real-World Cases & Challenges", ar: "أمثلة ومواقف عملية مع حلها" },
        hint: { en: "Turn theory into instinct fast.", ar: "تحول الكلام النظري لفهم واقعي." },
      },
      {
        id: "q6-c",
        style: "story",
        label: { en: "Story Recaps & 3D Recall Cards", ar: "شرح قصصي + بطاقات مراجعة 3D" },
        hint: { en: "Fun reading plus fast recall.", ar: "متعة قراءة وتثبيت سريع." },
      },
      {
        id: "q6-d",
        style: "structured",
        label: { en: "Clean Chapter Notes + Export PDF", ar: "ملاحظات مرتبة + حفظ PDF نظيف" },
        hint: { en: "Built to review anywhere smoothly.", ar: "مرتبة وجاهزة للمراجعة بأي مكان." },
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
      {
        id: "qz-4",
        question: {
          en: "Why does Pre-LayerNorm keep training calmer than Post-LayerNorm in deep stacks?",
          ar: "ليش Pre-LayerNorm يخلي تدريب الشبكات العميقة أروق وما ينفجر زي Post-LayerNorm؟",
        },
        options: [
          { en: "It keeps a clean additive residual highway for gradients", ar: "يخلي مسار الإشارة المتبقي صافي ويمر بسلاسة" },
          { en: "It deletes half the layers automatically", ar: "يحذف نص الطبقات من كيفه" },
          { en: "It forces all weights to stay zero", ar: "يثبت كل الأوزان على صفر" },
          { en: "It disables backpropagation completely", ar: "يطفي الانتشار العكسي كامل" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Normalizing inside the residual branch leaves the main skip path unobstructed from end to end.",
          ar: "التطبيع داخل الفرع يخلي الطريق الرئيسي مفتوح فالإشارة ترجع لأول طبقة بدون ما تذوب.",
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
      {
        id: "ue-sc-2",
        badge: { en: "Retention Play", ar: "خطة احتفاظ" },
        title: {
          en: "Existing teams loving the app but never upgrading",
          ar: "العملاء حابّين التطبيق بس محد يرقّي الباقة!",
        },
        context: {
          en: "A collaboration app has 2% churn (amazing!) yet NDR sits stuck at 98%.",
          ar: "التطبيق خرافي وإلغاؤه 2% بس، لكن صافي الاحتفاظ واقف عند 98% ما يزيد.",
        },
        challenge: {
          en: "Flat all-you-can-eat pricing gave growing teams zero reason to expand spend.",
          ar: "التسعير الثابت خلا الشركات الكبيرة تدفع نفس سعر الفريق الصغير.",
        },
        solution: {
          en: "Add seat-based tiers plus team analytics add-ons so expansion grows naturally with usage.",
          ar: "أضف باقات حسب عدد المقاعد ومزايا تقارير للفرق عشان يتوسع الدخل تلقائياً.",
        },
        metric: { label: { en: "NDR Jump", ar: "قفزة NDR" }, value: "98% → 124%" },
        steps: [
          { en: "Identify the #1 metric tied to customer value (e.g., active seats).", ar: "حدد المقياس اللي يكبر كل ما استفاد العميل أكثر." },
          { en: "Package advanced reporting inside the Pro/Team tier.", ar: "حط التقارير المتقدمة داخل باقة الفرق." },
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
          en: "Because hosting, cloud compute, and support costs never become free cash to repay CAC.",
          ar: "لأن تكاليف الاستضافة والدعم لا تتحول إلى نقد حر لسداد تكلفة الاكتساب.",
        },
        tag: { en: "Unit Economics", ar: "اقتصاديات الوحدة" },
      },
      {
        id: "ue-fc-3",
        front: { en: "What is a healthy CAC payback target for B2B SaaS?", ar: "كم فترة استرداد تكلفة الاكتساب الممتازة؟" },
        back: {
          en: "Under 12 months—so growth recycles cash instead of draining funding.",
          ar: "أقل من 12 شهراً عشان ترجع فلوسك بسرعة وتكبر بدون ما تحرق السيولة.",
        },
        tag: { en: "Cash Flow", ar: "السيولة" },
      },
    ],
    quiz: [
      {
        id: "ue-qz-1",
        question: {
          en: "A SaaS product has ARPA = $100, Gross Margin = 80%, and Monthly Churn = 2%. What is its LTV?",
          ar: "منتج SaaS متوسط دخله 100$ وهامش ربحه 80% وإلغاؤه الشهري 2%. كم تطلع الـ LTV؟",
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
      {
        id: "ue-qz-2",
        question: {
          en: "If NDR hits 125% for a cohort, what happens even with zero new sign-ups?",
          ar: "لو صافي الاحتفاظ (NDR) وصل 125%، وش يصير حتى لو ما جاك عميل جديد؟",
        },
        options: [
          { en: "Revenue from that cohort still grows 25% a year", ar: "دخلك من نفس العملاء يزيد 25% بالسنة" },
          { en: "The company loses 25% of its balance", ar: "الشركة تخسر ربع فلوسها" },
          { en: "Nothing changes at all", ar: "ما يتغير شي أبداً" },
          { en: "Gross margin drops to zero", ar: "هامش الربح يطيح للصفر" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Upgrades and seat expansions outweigh churn by 25%, creating compounding growth.",
          ar: "ترقيات العملاء الحاليين تغطي الإلغاء وتزيد فوقه 25%!",
        },
      },
      {
        id: "ue-qz-3",
        question: {
          en: "Which cost should ALWAYS be included inside CAC?",
          ar: "وش التكلفة اللي لازم تدخل غصب داخل حساب CAC؟",
        },
        options: [
          { en: "Ad spend, sales salaries, and onboarding effort", ar: "الإعلانات + رواتب المبيعات + تكلفة تهيئة العميل" },
          { en: "Only the office coffee machine", ar: "بس مكينة الكوفي حقت المكتب" },
          { en: "Future profit projections", ar: "توقعات أرباح السنة الجاية" },
          { en: "Customer renewal discounts only", ar: "خصومات التجديد فقط" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Fully loaded CAC includes every dollar spent to win and activate a customer.",
          ar: "الـ CAC الصح يحسب كل ريال دفعته لين ما العميل يشترك ويفعل حسابه.",
        },
      },
      {
        id: "ue-qz-4",
        question: {
          en: "What's the biggest advantage of switching default checkout from monthly to annual?",
          ar: "وش أقوى ميزة لما تخلي الخيار الافتراضي بالدفع «سنوي» بدل «شهري»؟",
        },
        options: [
          { en: "Faster cash upfront to slash CAC payback period", ar: "تجيك السيولة بدري وتقصر مدة استرداد تكلفة الاكتساب" },
          { en: "More payment gateway errors", ar: "تزيد أخطاء الدفع بالمتصفح" },
          { en: "Customers forget they have an account", ar: "ينسون حسابهم للأبد" },
          { en: "Zero support tickets ever", ar: "ما تجيك رسائل دعم فني طول عمرك" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Annual cash collection turns customer acquisition into a self-funding growth engine.",
          ar: "الدفع السنوي يدخّل لك كاش فوراً يعيد تمويل نموك بدون ما تستنزف الميزانية.",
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
      {
        id: "nm-2",
        title: { en: "2. Sleep & Interleaving Beat Marathon Sessions", ar: "2. النوم وخلط المواضيع يهزمان السهر الطويل" },
        body: {
          en: "During deep sleep, your hippocampus replays the day's toughest concepts into permanent cortical storage. Switching between problem types stops autopilot mode and builds real exam instinct.",
          ar: "أثناء النوم العميق، مخك يعيد تشغيل أصعب الأشياء اللي ذاكرتها وينقلها لملف الحفظ الدائم. وخلط أنواع الأسئلة يمنعك تحفظ النمط وتنسى الفهم.",
        },
        callout: {
          kind: "takeaway",
          title: { en: "Exam Gold", ar: "مهم للاختبار" },
          text: {
            en: "Studying 3 focused hours + 7 hours of sleep beats a 9-hour all-nighter every single time.",
            ar: "3 ساعات تركيز + 7 ساعات نوم تفوز على 9 ساعات سهر متواصل كل مرة!",
          },
        },
        bullets: [
          { en: "Quiz yourself right before sleeping for cleaner memory replay.", ar: "اختبر نفسك بسؤالين قبل النوم عشان يثبتهم مخك بالليل." },
          { en: "Mix easy and tough questions so exams feel familiar.", ar: "اخلط الأسئلة السهلة والصعبة عشان ما تنصدم بالقاعة." },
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
      {
        id: "nm-sc-2",
        badge: { en: "All-Nighter Fix", ar: "إنقاذ السهر" },
        title: {
          en: "Sleeping 0 hours before an 8 AM exam",
          ar: "تطبق لين الفجر قبل اختبار الساعة 8 الصبح",
        },
        context: {
          en: "You finished every slide at 5 AM, yet blanked out on the easiest definition in the hall.",
          ar: "ختمت كل السلايدات الفجر، وأول ما شفت الورقة نسيت حتى أسهل تعريف!",
        },
        challenge: {
          en: "Zero sleep starved memory consolidation and slowed working-memory recall.",
          ar: "قلة النوم وقفت نقل المعلومات وخربت سرعة الاسترجاع.",
        },
        solution: {
          en: "Stop at midnight, sleep 6+ hours, then do a crisp 15-minute flashcard warm-up in the morning.",
          ar: "قفل المذاكرة الساعة 12، نم 6 ساعات، والصبح راجع البطاقات بـ 15 دقيقة بس.",
        },
        metric: { label: { en: "Exam Clarity", ar: "صفاء الذهن" }, value: "+68%" },
        steps: [
          { en: "Pick the top 20% concepts that drive 80% of points.", ar: "ركز على أهم 20% من الدروس اللي عليها أغلب الدرجات." },
          { en: "Prioritize sleep before memory-heavy tests.", ar: "خل النوم أولوية قبل أي اختبار يحتاج تركيز." },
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
      {
        id: "nm-fc-2",
        front: { en: "What is interleaving?", ar: "وش يعني «التداخل» (Interleaving) بالمذاكرة؟" },
        back: {
          en: "Mixing related topics or problem types in one session instead of blocking one type endlessly.",
          ar: "تخلط أنواع الأسئلة بنفس الجلسة عشان مخك يتدرب يختار القانون الصح.",
        },
        tag: { en: "Practice", ar: "التدريب" },
      },
      {
        id: "nm-fc-3",
        front: { en: "Which spaced review rhythm works best for finals?", ar: "وش أفضل جدول مراجعة متباعد؟" },
        back: {
          en: "Review at Day 1, Day 3, Day 7, and Day 21.",
          ar: "راجع بعد يوم، ثم 3 أيام، ثم 7 أيام، ثم 21 يوم.",
        },
        tag: { en: "Schedule", ar: "الجدول" },
      },
    ],
    quiz: [
      {
        id: "nm-qz-1",
        question: {
          en: "When is the highest-leverage moment to review a flashcard?",
          ar: "وش أحسن وقت تراجع فيه بطاقة عشان تثبت براسك وما تطير؟",
        },
        options: [
          { en: "Immediately after reading it 5 times", ar: "بعد ما تقراها 5 مرات ورا بعض" },
          { en: "Right before it fades from memory", ar: "قبل ما تنساها بشوي" },
          { en: "Only once the night before finals", ar: "ليلة الاختبار مع كوب قهوة" },
          { en: "Never—rereading is faster", ar: "ما يحتاج، قراءة السلايدات تكفي" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Effortful retrieval right at the edge of forgetting maximizes memory stability (S).",
          ar: "الاسترجاع عند حافة النسيان يقوي الروابط بالذاكرة أضعاف إعادة القراءة.",
        },
      },
      {
        id: "nm-qz-2",
        question: {
          en: "Why does cramming 6 hours the night before fail 2 weeks later?",
          ar: "ليش حشو 6 ساعات ليلة الاختبار يطير من راسك بعد أسبوعين؟",
        },
        options: [
          { en: "No sleep consolidation or spaced intervals occurred", ar: "لأنه ما صار نوم ولا مراجعات متباعدة تثبته" },
          { en: "Coffee cancels short-term memory", ar: "لأن القهوة تمسح الذاكرة" },
          { en: "Notes were too neat", ar: "لأن الخط كان مرتب زيادة" },
          { en: "The brain rejects PDF files", ar: "لأن المخ ما يحب PDF" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Sleep replays hippocampal patterns into neocortical long-term storage.",
          ar: "النوم هو اللي ينقل المعلومة من الذاكرة المؤقتة للتخزين طويل المدى.",
        },
      },
      {
        id: "nm-qz-3",
        question: {
          en: "What is the 'fluency illusion' when highlighting slides?",
          ar: "وش هو «وهم الطلاقة» يوم تلون كل السلايد بأصفر فسفوري؟",
        },
        options: [
          { en: "Thinking familiar text means you can recall it unaided", ar: "تحسبك فاهم وحافظ بس لأن الكلام مألوف لعينك" },
          { en: "Running out of highlighter ink", ar: "لما يخلص حبر القلم الأصفر" },
          { en: "Reading too slowly out loud", ar: "لما تقرأ بصوت واطي زيادة" },
          { en: "Using flashcards every evening", ar: "لما تراجع البطاقات كل ليلة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Recognition feels easy—true mastery is pulling the answer out from a blank page.",
          ar: "التعرف بالعين سهل، الإتقان الحقيقي إنك تطلع الجواب من راسك والورقة فاضية.",
        },
      },
      {
        id: "nm-qz-4",
        question: {
          en: "Which study habit beats re-reading the same chapter three times?",
          ar: "أي حركة تطلع نتيجة أقوى بمراحل من إنك تعيد قراءة الفصل 3 مرات؟",
        },
        options: [
          { en: "Closing the notes and quizzing yourself", ar: "تقفل الملخص وتختبر نفسك من الذاكرة" },
          { en: "Changing the font color to purple", ar: "تغير لون الخط بنفسجي" },
          { en: "Scrolling through summaries at 2 AM", ar: "تقلب بالملخص الساعة 2 الفجر وأنت نص نايم" },
          { en: "Buying a new notebook", ar: "تشتري دفتر جديد وتتحمس يوم واحد" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Active recall thickens retrieval pathways far more than passive exposure.",
          ar: "الاسترجاع النشط هو التمرين الفعلي اللي يخلي المعلومة ما تروح.",
        },
      },
    ],
  },
  {
    id: "lec-cyber-social",
    title: {
      en: "Cybersecurity & Social Engineering Traps",
      ar: "الأمن السيبراني وحيل التصيد (لا تنصاد!)",
    },
    subtitle: {
      en: "Phishing psychology, MFA fatigue, zero trust, and password hygiene",
      ar: "نفسية التصيد، روابط الاحتيال، التحقق الثنائي، وكيف تحمي حساباتك",
    },
    subject: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    sourceType: "PDF",
    duration: "34 min",
    pageCount: 22,
    mastery: 54,
    lastStudied: { en: "4h ago", ar: "قبل 4 ساعات" },
    keyTakeaways: [
      {
        en: "Over 80% of breaches start with a human clicking an urgent-sounding message, not a Hollywood hack.",
        ar: "أكثر من 80% من الاختراقات تبدأ برسالة مستعجلة تخوفك، مو هاكر يكتب أكواد بظلام.",
      },
      {
        en: "Urgency + Authority + Fear = the classic social engineering triangle.",
        ar: "الاستعجال + صفة رسمية + خوف = خلطة النصابين الكلاسيكية.",
      },
    ],
    notes: [
      {
        id: "cs-1",
        title: { en: "1. Why Smart People Click Bad Links", ar: "1. ليش حتى الأذكياء يضغطون روابط مضروبة؟" },
        body: {
          en: "Attackers hijack fast emotional thinking. A text claiming your parcel is stuck or your bank card froze bypasses logical checks and pushes you to tap before reading the domain.",
          ar: "المحتال يلعب على العجلة. رسالة «شحنتك معلقة ادفع 7 ريال» أو «حسابك بيتوقف خلال ساعة» تخليك تضغط قبل ما تشيك على الرابط أصلاً.",
        },
        callout: {
          kind: "warning",
          title: { en: "Classic Trap", ar: "فخ كثير يطيح فيه" },
          text: {
            en: "Never call the phone number inside a suspicious SMS—always open the official app directly.",
            ar: "لا تتصل أبداً على الرقم اللي جايك بالرسالة — افتح التطبيق الرسمي بنفسك.",
          },
        },
        bullets: [
          { en: "Read the domain right-to-left before the first slash.", ar: "اقرأ اسم الموقع الأصلي قبل أول شرطة `/` بالرابط." },
          { en: "Enable hardware or app-based MFA instead of SMS when possible.", ar: "فعّل تطبيق التحقق الثنائي مو بس رسائل SMS." },
        ],
      },
      {
        id: "cs-2",
        title: { en: "2. Password Hygiene & MFA Fatigue Attacks", ar: "2. كلمات المرور وحيلة إشعارات التحقق المتكررة" },
        body: {
          en: "Reusing one password across five apps means one leak unlocks everything. Modern scammers also spam MFA push prompts at 2 AM hoping you hit Approve just to sleep.",
          ar: "لو تحط نفس الباسورد في 5 مواقع، تسريب واحد يفتح كل شي! وكمان بعضهم يغرقك إشعارات موافقة دخول الساعة 2 بالليل عشان تطفش وتضغط موافق وتنام.",
        },
        callout: {
          kind: "insight",
          title: { en: "Zero Trust Habit", ar: "عادة الأمان الصح" },
          text: {
            en: "Use a password manager with unique 14-char passphrases—and if an MFA prompt arrives when you didn't log in, hit Deny and change your password immediately.",
            ar: "استخدم مدير كلمات مرور وخل كل حساب غير الثاني — ولو جاك إشعار دخول وأنت ما سويت شي، ارفض وغيّر الباسورد فوراً.",
          },
        },
        bullets: [
          { en: "Turn on number-matching MFA so blind taps never approve logins.", ar: "فعّل التحقق اللي يطلب مطابقة رقم مو مجرد زر موافق." },
          { en: "Audit active sessions inside your email and socials every few months.", ar: "شيك الأجهزة المتصلة بإيميلك وحساباتك كل فترة." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "cs-root",
        label: { en: "Social Engineering", ar: "الهندسة الاجتماعية" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Manipulating human trust instead of breaking encryption.", ar: "خداع الإنسان نفسه أسهل من كسر التشفير." },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["cs-urg", "cs-mfa"],
      },
      {
        id: "cs-urg",
        label: { en: "Urgency Trigger", ar: "حيلة الاستعجال" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Fake deadlines designed to stop you from thinking twice.", ar: "مهلة وهمية تمنعك تفكر مرتين." },
        x: 26,
        y: 54,
        tier: "core",
        connections: ["cs-def"],
      },
      {
        id: "cs-mfa",
        label: { en: "Zero Trust & MFA", ar: "عدم الثقة والتحقق" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Verify every login and never trust a link blindly.", ar: "تأكد من كل دخول ولا تثق بأي رابط." },
        x: 74,
        y: 54,
        tier: "core",
        connections: ["cs-def"],
      },
      {
        id: "cs-def",
        label: { en: "Unbreakable Habits", ar: "عادات أمان حديدية" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "Pause 5 seconds, check the URL, use official apps.", ar: "وقفة 5 ثواني تحمي حسابك كامل." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "cs-sc-1",
        badge: { en: "Real SMS", ar: "رسالة حقيقية" },
        title: { en: "The 7-SAR delivery fee text", ar: "رسالة «ادفع 7 ريال لتوصيل شحنتك»" },
        context: { en: "You literally ordered coffee beans yesterday, so the timing feels spooky.", ar: "أنت أصلاً طالب بن أمس، فالتوقيت خلك تشك إنها صدق." },
        challenge: { en: "The URL is `spl-delivery-verify.xyz` trying to steal card + OTP.", ar: "الرابط غريب ويطلب رقم البطاقة ورمز التحقق." },
        solution: { en: "Close the SMS, open the official carrier app, and check tracking there.", ar: "سكّر الرسالة وافتح تطبيق الشحن الرسمي شوف شحنتك." },
        metric: { label: { en: "Scam Blocked", ar: "تفادي الاحتيال" }, value: "100%" },
        steps: [
          { en: "Pause 5 seconds whenever money + urgency appear together.", ar: "خذ نفس 5 ثواني إذا اجتمع استعجال + فلوس." },
          { en: "Never share an OTP code with anyone—ever.", ar: "رمز التحقق لا تعطيه حتى لخويّك." },
        ],
      },
      {
        id: "cs-sc-2",
        badge: { en: "MFA Trap", ar: "فخ التحقق" },
        title: { en: "15 login alerts buzzing at 1:30 AM", ar: "15 إشعار دخول ورا بعض الساعة 1:30 بالليل" },
        context: { en: "Your phone won't stop vibrating with 'Approve sign-in?' prompts while you're half asleep.", ar: "جوالك يهتز كل ثانية يطلب موافقة دخول وأنت دايخ تبي تنام." },
        challenge: { en: "An attacker already has your password and is waiting for one sleepy tap.", ar: "المخترق معه الباسورد ويستناك تغلط وتضغط موافق." },
        solution: { en: "Deny every prompt, reset your password immediately, and revoke all active sessions.", ar: "اضغط رفض لكل الطلبات، غيّر الباسورد فوراً، واطرد كل الجلسات المفتوحة." },
        metric: { label: { en: "Account Saved", ar: "حماية الحساب" }, value: "100%" },
        steps: [
          { en: "Tap Deny—never silence prompts blindly.", ar: "ارفض الطلب لا تطنشه وبس." },
          { en: "Switch to a unique 16-char password via a password manager.", ar: "حط باسورد جديد طويل ومختلف." },
        ],
      },
    ],
    flashcards: [
      {
        id: "cs-fc-1",
        front: { en: "What is the golden rule of OTP codes?", ar: "وش القاعدة الذهبية لرمز التحقق (OTP)؟" },
        back: { en: "Never read it aloud or enter it on a link sent via SMS or chat.", ar: "لا تقراه لأحد ولا تدخله برابط جاك بالرسائل أبداً." },
        tag: { en: "Safety", ar: "الأمان" },
      },
      {
        id: "cs-fc-2",
        front: { en: "What are the 3 triggers inside social engineering?", ar: "وش هي مثلثات الخداع بالهندسة الاجتماعية؟" },
        back: { en: "Urgency, Authority, and Fear—built to short-circuit calm thinking.", ar: "الاستعجال + صفة رسمية + خوف عشان تلغي تركيزك." },
        tag: { en: "Psychology", ar: "الحيل" },
      },
      {
        id: "cs-fc-3",
        front: { en: "What is MFA fatigue?", ar: "وش يعني هجوم إغراق التحقق (MFA Fatigue)؟" },
        back: { en: "Spamming login approval pushes until the tired victim accidentally taps Approve.", ar: "إرسال إشعارات دخول متكررة لين يطفش المستخدم ويوافق بالغلط." },
        tag: { en: "Auth", ar: "الحماية" },
      },
    ],
    quiz: [
      {
        id: "cs-qz-1",
        question: {
          en: "You get a scary text: 'Account locked in 10 mins, tap here.' What's the smartest move?",
          ar: "جاتك رسالة تخوّف: «حسابك بيتوقف خلال 10 دقايق، اضغط هنا». وش الصح؟",
        },
        options: [
          { en: "Tap quickly before time runs out", ar: "تضغط بسرعة لا يروح الحساب" },
          { en: "Ignore the link and open the official app directly", ar: "تطنش الرابط وتفتح التطبيق الرسمي بنفسك" },
          { en: "Reply with your ID to prove it's you", ar: "ترسل هويتك عشان يتأكدون" },
          { en: "Forward it to the family WhatsApp group", ar: "تحولها لقروب العائلة يطقطقون عليها" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Official apps show real alerts inside the app—never rely on urgent SMS links.",
          ar: "التطبيق الرسمي دايم يبين لك التنبيه الحقيقي بدون روابط مريبة.",
        },
      },
      {
        id: "cs-qz-2",
        question: {
          en: "Which ingredient powers almost every phishing scam?",
          ar: "وش أكثر سلاح يستخدمه النصاب عشان يطيّح الناس؟",
        },
        options: [
          { en: "Urgency and fear so you don't think", ar: "الاستعجال والخوف عشان ما تركز" },
          { en: "Super clean spelling and poetry", ar: "إملاء فخم وقصايد" },
          { en: "Sending a handwritten letter", ar: "يرسل لك رسالة ورقية بالبريد" },
          { en: "Asking politely after a week", ar: "ينتظرك أسبوع بأدب" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Scammers manufacture panic so emotion overrides logical domain inspection.",
          ar: "الاستعجال يلغي التفكير المنطقي ويخليك تتصرف بسرعة.",
        },
      },
      {
        id: "cs-qz-3",
        question: {
          en: "You didn't log in, yet 6 MFA push prompts appear. What does that mean?",
          ar: "ما دخلت حسابك، ومع ذلك جاتك 6 إشعارات موافقة دخول! وش معناها؟",
        },
        options: [
          { en: "Someone already has your password—deny & change it now", ar: "فيه أحد يعرف الباسورد حقك — ارفض وغيّره فوراً" },
          { en: "Your phone just wants attention", ar: "جوالك مشتاق لك ويسلم عليك" },
          { en: "It's a routine speed test", ar: "هذا اختبار سرعة نت عادي" },
          { en: "Tap Approve once so it stops buzzing", ar: "وافق مرة وحدة عشان تسكت الإشعارات" },
        ],
        correctIndex: 0,
        explanation: {
          en: "MFA prompts only fire after a valid password is entered—rotate it immediately.",
          ar: "إشعار التحقق ما يطلع إلا بعد ما ينكتب الباسورد الصح — لازم تغيره الحين!",
        },
      },
      {
        id: "cs-qz-4",
        question: {
          en: "Which password habit is genuinely strongest?",
          ar: "وش أقوى عادة لحماية كلمات المرور؟",
        },
        options: [
          { en: "Unique long passwords stored in a password manager", ar: "باسورد طويل ومختلف لكل موقع داخل مدير كلمات مرور" },
          { en: "Your birthday + 123 everywhere", ar: "تاريخ ميلادك + 123 بكل التطبيقات" },
          { en: "Adding one exclamation mark every year", ar: "تزيد علامة تعجب كل سنة" },
          { en: "Writing it on a sticky note on your laptop", ar: "تكتبه على ستيكر وتلصقه فوق اللابتوب" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Uniqueness stops one breach from cascading into all your other accounts.",
          ar: "الاختلاف يخلي لو تسرب موقع واحد، باقي حساباتك بأمان تام.",
        },
      },
    ],
  },
  {
    id: "lec-money-smart",
    title: {
      en: "Personal Finance & Smart Budgeting",
      ar: "إدارة راتبك ومكافأتك (وين تروح الفلوس؟)",
    },
    subtitle: {
      en: "50/30/20 rule, emergency fund, coffee math, and compound growth",
      ar: "قاعدة 50/30/20، صندوق الطوارئ، وحسبة الكوفي اليومي",
    },
    subject: { en: "Personal Finance", ar: "الثقافة المالية" },
    sourceType: "PPTX",
    duration: "26 min",
    pageCount: 19,
    mastery: 72,
    lastStudied: { en: "Yesterday", ar: "أمس" },
    keyTakeaways: [
      {
        en: "Pay yourself first the morning your paycheck hits—before delivery apps notice.",
        ar: "ادفع لنفسك أول ما ينزل الراتب أو المكافأة — قبل ما تدري تطبيقات التوصيل!",
      },
      {
        en: "Small recurring leaks (30 SAR/day) quietly cross 10,950 SAR every single year.",
        ar: "تسريب 30 ريال كل يوم (كوفي + توصيل) يصفّي فوق 10,950 ريال بالسنة!",
      },
    ],
    notes: [
      {
        id: "mf-1",
        title: { en: "1. The 50 / 30 / 20 Rule (Zero Headache)", ar: "1. قاعدة 50 / 30 / 20 بدون وجع راس" },
        body: {
          en: "Split every deposit automatically: 50% essentials (rent, food, transport), 30% fun (coffee, outings, games), and 20% savings/investing.",
          ar: "أول ما ينزل المبلغ قسّمه تلقائياً: 50% أساسيات، 30% وناسة وكوفي وطلعات بدون تأنيب ضمير، و20% ادخار واستثمار لمستقبلك.",
        },
        formula: "100% Income = 50% Needs + 30% Wants + 20% Future You",
        bullets: [
          { en: "Keep 3–6 months of bare expenses in an emergency fund.", ar: "خل عندك صندوق طوارئ يغطي 3 إلى 6 شهور." },
          { en: "Automate saving on day 1 so willpower isn't required.", ar: "خل الادخار تلقائي أول يوم عشان ما تعتمد على قوة الإرادة." },
        ],
      },
      {
        id: "mf-2",
        title: { en: "2. The Silent Villain: Subscription Creep & Coffee Math", ar: "2. العدو الصامت: الاشتراكات المنسية وحسبة الكوفي" },
        body: {
          en: "It's rarely one giant purchase that empties your wallet—it's five 29-SAR subscriptions you forgot existed plus nightly delivery fees adding 18 SAR on top of a 22-SAR sandwich.",
          ar: "نادراً تطفر بسبب شي واحد كبير — اللي ياكل حسابك هو اشتراكات بـ 29 ريال نسيت عنها، مع رسوم توصيل 18 ريال فوق وجبة بـ 22!",
        },
        callout: {
          kind: "warning",
          title: { en: "Wake-Up Call", ar: "فخ كثير يطيح فيه" },
          text: {
            en: "Run a 5-minute 'Bank Statement Audit' every 30 days and cancel anything you didn't touch twice.",
            ar: "كل شهر خصص 5 دقايق افتح كشف الحساب وألغِ أي اشتراك ما فتحته مرتين.",
          },
        },
        bullets: [
          { en: "Wait 48 hours before buying any non-essential over 150 SAR.", ar: "طبّق قاعدة 48 ساعة قبل أي شراء كماليات فوق 150 ريال." },
          { en: "Keep fun money inside a dedicated card so you enjoy it stress-free.", ar: "حط ميزانية الطلعات ببطاقة لحالها واستمتع بدون ما تشيل هم." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "mf-root",
        label: { en: "Paycheck Arrives", ar: "نزل الراتب/المكافأة" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "The golden 10 minutes where habits beat impulses.", ar: "أول 10 دقايق هي اللي تحدد آخر الشهر." },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["mf-save", "mf-fun"],
      },
      {
        id: "mf-save",
        label: { en: "20% Future You", ar: "20% ادخار واستثمار" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Auto-transferred before spending starts.", ar: "تتحول تلقائياً قبل ما تصرف ريال." },
        x: 28,
        y: 56,
        tier: "core",
        connections: ["mf-peace"],
      },
      {
        id: "mf-fun",
        label: { en: "30% Guilt-Free Fun", ar: "30% وناسة بدون تأنيب" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Budgeted coffee & dinners so you never burn out.", ar: "كوفي وطلعات محسوبة عشان ما تطفش." },
        x: 72,
        y: 56,
        tier: "core",
        connections: ["mf-peace"],
      },
      {
        id: "mf-peace",
        label: { en: "Financial Peace", ar: "راحة بال آخر الشهر" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "No more shocked bank balance checks on the 20th.", ar: "وداعاً لصدمة الرصيد يوم 20 بالشهر!" },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "mf-sc-1",
        badge: { en: "Student Hack", ar: "حيلة طلابية" },
        title: { en: "Broke on day 14 of the month", ar: "صفر ريال من يوم 14 بالشهر!" },
        context: { en: "You can't figure out where 990 SAR vanished without buying anything big.", ar: "ما شريت شي كبير بس الفلوس تبخرت." },
        challenge: { en: "Late-night delivery fees + impulse subscriptions quietly drained the account.", ar: "رسوم توصيل آخر الليل واشتراكات نسيتها تاكل الرصيد." },
        solution: { en: "Cancel unused subscriptions, brew coffee 3 days a week, and auto-lock 20% day 1.", ar: "ألغِ الاشتراكات المنسية، سو قهوتك بالبيت 3 أيام، واقفل 20% أول يوم." },
        metric: { label: { en: "Yearly Saved", ar: "توفير سنوي" }, value: "+6,400 SAR" },
        steps: [
          { en: "Audit last 30 days for recurring app charges.", ar: "شيك كشف آخر 30 يوم وصد الاشتراكات المنسية." },
          { en: "Set a separate account just for saving.", ar: "افتح حساب منفصل للادخار لا تقربه." },
        ],
      },
      {
        id: "mf-sc-2",
        badge: { en: "Impulse Trap", ar: "فخ العروض" },
        title: { en: "The '50% OFF' sale you didn't need", ar: "عرض «خصم 50%» لشي ما كنت تحتاجه أصلاً!" },
        context: { en: "A late-night ad drops a jacket from 400 SAR to 200 SAR with a 3-hour countdown.", ar: "إعلان آخر الليل: جاكيت بـ 200 بدل 400 والعد التنازلي 3 ساعات." },
        challenge: { en: "Countdown timers trick you into thinking you 'saved 200' when you really spent 200.", ar: "مؤقت العرض يوهمك إنك وفّرت 200 وأنت فعلياً صرفت 200!" },
        solution: { en: "Apply the 48-hour cool-down rule and ask: would I pay full price?", ar: "طبق قاعدة الانتظار 48 ساعة واسأل نفسك: لو بدون خصم هل بأشتريه؟" },
        metric: { label: { en: "Impulse Saved", ar: "توفير من الاندفاع" }, value: "+200 SAR" },
        steps: [
          { en: "Screenshot it and close the app for 48 hours.", ar: "صور الشاشة وقفل التطبيق يومين." },
          { en: "Ask if you genuinely needed it before seeing the ad.", ar: "اسأل نفسك: هل كان ببالي قبل الإعلان؟" },
        ],
      },
    ],
    flashcards: [
      {
        id: "mf-fc-1",
        front: { en: "Why save on day 1 instead of saving 'whatever is left'?", ar: "ليش ندخر أول الشهر مو «اللي يبقى آخر الشهر»؟" },
        back: { en: "Because somehow nothing is ever left at the end of the month!", ar: "لأن آخر الشهر غالباً ما يبقى إلا 12 ريال وتصمل على فطيرة." },
        tag: { en: "Budget", ar: "الميزانية" },
      },
      {
        id: "mf-fc-2",
        front: { en: "How big should a starter emergency fund be?", ar: "كم المفروض يكون صندوق الطوارئ؟" },
        back: { en: "3 to 6 months of bare-minimum living expenses parked safely.", ar: "يغطي 3 إلى 6 شهور من مصاريفك الأساسية بمكان آمن." },
        tag: { en: "Safety Net", ar: "الأمان" },
      },
      {
        id: "mf-fc-3",
        front: { en: "What is the 48-hour rule?", ar: "وش هي قاعدة الـ 48 ساعة بالشراء؟" },
        back: { en: "Pause 48 hours before buying unplanned wants so hype fades.", ar: "انتظر يومين قبل أي شراء غير مخطط عشان يروح الحماس المؤقت." },
        tag: { en: "Habits", ar: "العادات" },
      },
    ],
    quiz: [
      {
        id: "mf-qz-1",
        question: {
          en: "In the 50/30/20 rule, what is the 20% bucket reserved for?",
          ar: "في قاعدة 50/30/20، وش حصة الـ 20%؟",
        },
        options: [
          { en: "Savings and future investments", ar: "الادخار والاستثمار لمستقبلك" },
          { en: "Midnight delivery fees", ar: "رسوم توصيل آخر الليل" },
          { en: "Forgetting subscriptions", ar: "اشتراكات نسيت إنك مشترك فيها" },
          { en: "Random flash sales", ar: "عروض فجائية ما تحتاجها" },
        ],
        correctIndex: 0,
        explanation: {
          en: "20% always goes to future you—emergency fund and long-term compounding.",
          ar: "الـ 20% تروح مباشرة للادخار والاستثمار قبل الصرف.",
        },
      },
      {
        id: "mf-qz-2",
        question: {
          en: "Spending 30 SAR/day on unplanned extras equals roughly how much per year?",
          ar: "لو تصرف 30 ريال يومياً أشياء ما تحس فيها، كم تطلع بالسنة؟",
        },
        options: [
          { en: "About 1,200 SAR", ar: "حول 1,200 ريال" },
          { en: "About 3,600 SAR", ar: "حول 3,600 ريال" },
          { en: "Nearly 11,000 SAR", ar: "قريب 11,000 ريال!" },
          { en: "500 SAR max", ar: "500 ريال بالكثير" },
        ],
        correctIndex: 2,
        explanation: {
          en: "30 × 365 = 10,950 SAR. Small habits add up ridiculously fast!",
          ar: "30 × 365 = 10,950 ريال! مبالغ بسيطة بس تجمع رقم خيالي.",
        },
      },
      {
        id: "mf-qz-3",
        question: {
          en: "You buy a 200 SAR item on '50% OFF' that you didn't need. How much did you really save?",
          ar: "شريت غرض بـ 200 عليه «خصم 50%» وأنت أصلاً ما تحتاجه! كم وفرت فعلياً؟",
        },
        options: [
          { en: "Nothing — you actually spent 200 SAR", ar: "صفر! فعلياً أنت خسرت 200 ريال" },
          { en: "200 SAR pure profit", ar: "ربحت 200 ريال صافي" },
          { en: "400 SAR cash back", ar: "رجع لك 400 ريال" },
          { en: "100 SAR guaranteed", ar: "100 ريال مضمونة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "A discount only saves money on things you already planned to purchase.",
          ar: "الخصم يوفر لك بس إذا كنت ناوي تشتري الغرض قبل ما تشوف العرض.",
        },
      },
      {
        id: "mf-qz-4",
        question: {
          en: "What's the easiest way to make saving stick every single month?",
          ar: "وش أسهل حركة تخلي الادخار يضبط كل شهر بدون معاناة؟",
        },
        options: [
          { en: "Auto-transfer 20% to a separate account on payday", ar: "تحويل تلقائي 20% لحساب منفصل أول ما ينزل الراتب" },
          { en: "Save whatever is left on the 29th", ar: "تدخر اللي يبقى يوم 29 بالشهر" },
          { en: "Promise yourself you'll spend less", ar: "توعد نفسك وتقول الشهر الجاي غير" },
          { en: "Hide your card under the pillow", ar: "تخبي بطاقتك تحت المخدة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Automation removes willpower friction completely.",
          ar: "الأتمتة تشيل عنك همّ المقاومة وتخلي التوفير يصير تلقائي.",
        },
      },
    ],
  },
  {
    id: "lec-ux-psych",
    title: {
      en: "UX Psychology: Why Good Apps Feel Effortless",
      ar: "سيكولوجية التصميم: ليش بعض التطبيقات تريح النفس؟",
    },
    subtitle: {
      en: "Hick's law, Fitts's law, visual hierarchy, and frictionless flows",
      ar: "قانون هيك، قانون فيتس، ترتيب العين، وسلاسة الضغط على الجوال",
    },
    subject: { en: "Product Design", ar: "تصميم المنتجات" },
    sourceType: "MP4",
    duration: "31 min",
    pageCount: 24,
    mastery: 84,
    lastStudied: { en: "2d ago", ar: "قبل يومين" },
    keyTakeaways: [
      {
        en: "The more choices you cram onto a screen, the longer users freeze (Hick's Law).",
        ar: "كل ما زحمت الشاشة خيارات وأزرار، كل ما ضاع المستخدم وسكر التطبيق (قانون هيك).",
      },
      {
        en: "Big thumb-friendly buttons near the bottom beat tiny corner icons on mobile.",
        ar: "الأزرار الواضحة القريبة من الإبهام تحت أريح مليون مرة من أزرار صغيرة بالزاوية فوق.",
      },
    ],
    notes: [
      {
        id: "ux-1",
        title: { en: "1. Hick's Law & Calm Interfaces", ar: "1. قانون هيك وهدوء الشاشة" },
        body: {
          en: "Decision time rises logarithmically with the number of options. World-class apps hide secondary actions and spotlight the one move that matters right now.",
          ar: "كل ما زدت الخيارات بوجه المستخدم، زاد التردد. التطبيقات الفخمة تخلّي أهم زر واضح وتخفف الباقي بدون زحمة.",
        },
        formula: "T = b · log₂(n + 1)",
        bullets: [
          { en: "Give whitespace respect—it guides the eye faster than arrows.", ar: "المساحة الفاضية مو ضياع، هي اللي تريح العين وتوجهها." },
          { en: "Keep touch targets at least 40–44px tall on mobile.", ar: "لا تصغر أي زر بالجوال عن 40px عشان ينضغط بسهولة." },
        ],
      },
      {
        id: "ux-2",
        title: { en: "2. Fitts's Law & Visual Hierarchy", ar: "2. قانون فيتس وترتيب نظرة العين" },
        body: {
          en: "Users scan screens in seconds, never reading every word. Strong contrast between titles, body text, and primary actions tells the eye where to tap immediately.",
          ar: "الناس تمسح الشاشة بعينها بثوانٍ ما تقرأ كل كلمة! التباين الواضح بين العنوان والزر الرئيسي يخلي المستخدم يعرف وين يضغط فوراً.",
        },
        callout: {
          kind: "takeaway",
          title: { en: "Design Rule", ar: "قاعدة ذهبية" },
          text: {
            en: "If everything shouts in bold neon color, nothing actually stands out.",
            ar: "إذا كل شي بالشاشة يصرخ ويلفت النظر، بالآخر ما فيه شي يبرز!",
          },
        },
        bullets: [
          { en: "Put primary actions inside the natural bottom thumb zone on phones.", ar: "خل الأزرار الأساسية قريبة من الإبهام تحت بالجوال." },
          { en: "Reserve accent color for the one move you want users to make.", ar: "خل اللون المميز بس للزر المهم فعلاً." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "ux-root",
        label: { en: "Effortless UX", ar: "تجربة تفتح النفس" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Users reach their goal without reading a single manual.", ar: "المستخدم ينجز هدفه بدون ما يحتاج شرح." },
        x: 50,
        y: 20,
        tier: "root",
        connections: ["ux-hick", "ux-fitts"],
      },
      {
        id: "ux-hick",
        label: { en: "Hick's Law", ar: "قانون هيك" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Fewer visible choices = faster confident taps.", ar: "خيارات أقل = قرار أسرع وأهدى." },
        x: 28,
        y: 56,
        tier: "core",
        connections: ["ux-joy"],
      },
      {
        id: "ux-fitts",
        label: { en: "Fitts's Law", ar: "قانون فيتس" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Big close targets are fast and satisfying to tap.", ar: "الأزرار الكبيرة القريبة تنضغط بسرعة." },
        x: 72,
        y: 56,
        tier: "core",
        connections: ["ux-joy"],
      },
      {
        id: "ux-joy",
        label: { en: "Users Stay Longer", ar: "الناس تحب التطبيق" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "Zero frustration means people happily return daily.", ar: "إذا ما تنرفز، يرجع لك كل يوم." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "ux-sc-1",
        badge: { en: "Checkout Fix", ar: "تحسين دفع" },
        title: { en: "Cutting a 12-field form down to 3", ar: "تقليص نموذج 12 خانة إلى 3 بس" },
        context: { en: "Half of mobile shoppers abandoned checkout right on the address screen.", ar: "نص الزباين يطلعون من الدفع أول ما يشوفون خانات كثيرة." },
        challenge: { en: "Long stacked text drained attention on small phones.", ar: "النصوص والزحمة فوق بعض تطفّش المستخدم بالجوال." },
        solution: { en: "Group into clean progressive steps with Apple Pay upfront.", ar: "قسمها خطوات خفيفة مع دفع سريع بضغطة وحدة." },
        metric: { label: { en: "Completion Lift", ar: "زيادة إتمام الطلب" }, value: "+38%" },
        steps: [
          { en: "Remove every field you don't genuinely need today.", ar: "احذف أي خانة ما تحتاجها اليوم فعلياً." },
          { en: "Keep the main CTA pinned and thumb-friendly.", ar: "ثبّت الزر الرئيسي بمكان مريح للإبهام." },
        ],
      },
      {
        id: "ux-sc-2",
        badge: { en: "Mobile Polish", ar: "تحسين الجوال" },
        title: { en: "Users rage-tapping a tiny 20px close X icon", ar: "المستخدم يضغط 5 مرات عشان يقفل نافذة بسبب زر X صغير!" },
        context: { en: "A neat-looking popup placed a microscopic X at the extreme top corner.", ar: "نافذة أنيقة بس زر الإغلاق حقها أصغر من حبة السمسم بأقصى الزاوية." },
        challenge: { en: "Mobile thumbs missed the target constantly, creating instant frustration.", ar: "إبهام الجوال يفوت الزر كل شوي ويسبب نرفزة." },
        solution: { en: "Expand the tap target to 40–44px, support backdrop tap, and wire Escape on desktop.", ar: "كبّر مساحة اللمس لـ 44px وفعّل الإغلاق بالضغط برا النافذة وزر Esc." },
        metric: { label: { en: "Tap Errors", ar: "أخطاء اللمس" }, value: "-74%" },
        steps: [
          { en: "Audit every icon button for minimum 40px height.", ar: "شيك كل أزرار الأيقونات وتأكد ما تصغر عن 40px." },
          { en: "Always give modals two clean exit paths.", ar: "دايم خل للنافذة أكثر من طريقة خروج سهلة." },
        ],
      },
    ],
    flashcards: [
      {
        id: "ux-fc-1",
        front: { en: "What does Hick's Law warn designers about?", ar: "من إيش يحذّرنا قانون هيك بالتصميم؟" },
        back: { en: "Overloading a screen with too many choices slows users down dramatically.", ar: "من حشو الشاشة بخيارات كثيرة لأنها تحيّر المستخدم وتبطئه." },
        tag: { en: "UX Laws", ar: "قوانين UX" },
      },
      {
        id: "ux-fc-2",
        front: { en: "What is the minimum comfortable mobile tap target size?", ar: "كم أقل حجم مريح لزر على الجوال؟" },
        back: { en: "40–44px tall so thumbs hit it accurately every single time.", ar: "40 إلى 44 بكسل عشان الإبهام يصيده من أول ضغطة." },
        tag: { en: "Mobile", ar: "الجوال" },
      },
      {
        id: "ux-fc-3",
        front: { en: "Why is whitespace NOT wasted space?", ar: "ليش المساحة الفاضية بالتصميم مو ضياع؟" },
        back: { en: "It lowers cognitive load and directs attention effortlessly to what matters.", ar: "تريح العين وتفصل الأفكار وتوجه نظرك للشي المهم فوراً." },
        tag: { en: "Hierarchy", ar: "الترتيب" },
      },
    ],
    quiz: [
      {
        id: "ux-qz-1",
        question: {
          en: "Why should primary buttons on mobile sit closer to the bottom?",
          ar: "ليش يفضّل نحط أهم أزرار الجوال قريبة من الأسفل؟",
        },
        options: [
          { en: "Natural thumb reach makes tapping effortless (Fitts's Law)", ar: "عشان الإبهام يوصل لها براحة بدون شد (قانون فيتس)" },
          { en: "Gravity pulls pixels downward", ar: "لأن الجاذبية تسحب الأزرار لتحت" },
          { en: "Top of the screen is broken", ar: "لأن الجزء العلوي ما يشتغل" },
          { en: "Just to copy old calculators", ar: "تقليد للآلة الحاسبة القديمة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "One-handed phone use centers around the thumb arc near the bottom half.",
          ar: "استخدام الجوال بيد وحدة يتركز حول مدى الإبهام بالأسفل.",
        },
      },
      {
        id: "ux-qz-2",
        question: {
          en: "According to Hick's Law, what happens when you add 12 equal buttons to a header?",
          ar: "حسب قانون هيك، وش يصير لما تحشر 12 زر بنفس الحجم بأعلى الشاشة؟",
        },
        options: [
          { en: "Users freeze longer and tap less confidently", ar: "المستخدم يتشتت ويبطئ قراره وممكن يقفل" },
          { en: "The app doubles in internet speed", ar: "سرعة النت تتضاعف تلقائياً" },
          { en: "Everyone loves hunting for options", ar: "الناس تعشق التفتيش بين الأزرار" },
          { en: "Zero cognitive load", ar: "صفر مجهود ذهني" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Decision time climbs with choice clutter—keep primary moves crisp and minimal.",
          ar: "كل ما زادت الخيارات المتشابهة زاد التردد وبطئ التفاعل.",
        },
      },
      {
        id: "ux-qz-3",
        question: {
          en: "Why do world-class interfaces keep one accent color instead of a rainbow?",
          ar: "ليش التطبيقات الفخمة تستخدم لون مميز واحد بدل قوس قزح؟",
        },
        options: [
          { en: "So the user's eye instantly spots the main action", ar: "عشان عينك تلقط الزر الأهم بجزء من الثانية" },
          { en: "Because CSS only allows two colors", ar: "لأن البرمجة ما تقبل إلا لونين" },
          { en: "Color screens are expensive", ar: "عشان الشاشة ما تخلص حبرها" },
          { en: "To hide every button", ar: "عشان يخفون كل الأزرار" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Restraint builds clarity and instant visual priority.",
          ar: "الهدوء اللوني يخلي الشي المهم يبان لحاله بدون صراخ بصري.",
        },
      },
      {
        id: "ux-qz-4",
        question: {
          en: "What makes a modal close button feel effortless on a phone?",
          ar: "وش يخلي إغلاق النافذة (Popup) مريح جداً على الجوال؟",
        },
        options: [
          { en: "A 40–44px X button plus backdrop tap to dismiss", ar: "زر X واضح بحجم 44px مع إمكانية الضغط برا النافذة" },
          { en: "Hiding the X inside a 3-dot settings menu", ar: "تخبي زر X جوا قائمة الإعدادات" },
          { en: "Forcing a full page reload", ar: "تخلي المستخدم يسوي تحديث للصفحة كاملة" },
          { en: "Making it invisible until hover", ar: "تخفيه وما يطلع إلا بالماوس" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Mobile has no hover—clear, large exit affordances prevent user traps.",
          ar: "الجوال ما فيه ماوس، فالأزرار الواضحة والضغط برا النافذة تريح المستخدم.",
        },
      },
    ],
  },
  {
    id: "story-majlis-algo",
    title: {
      en: "Story: The Coffee Shop & The Mystery Algorithm",
      ar: "رواية تعليمية: سالفة الكوفي وخوارزمية التوصيل",
    },
    subtitle: {
      en: "Learn Big-O speed & smart queues through a funny Riyadh night story",
      ar: "تعلّم سرعة الخوارزميات والطوابير من سالفة مضحكة ليلة الخميس بالرياض",
    },
    subject: { en: "Educational Story", ar: "رواية تعليمية" },
    sourceType: "PDF",
    duration: "18 min",
    pageCount: 12,
    mastery: 40,
    lastStudied: { en: "Today", ar: "اليوم" },
    keyTakeaways: [
      {
        en: "Binary search cuts a 1,000-order list down to just 10 checks.",
        ar: "البحث الثنائي يطلع لك طلب من وسط 1,000 طلب بـ 10 محاولات بس!",
      },
      {
        en: "Hashing (dictionaries) gives instant lookup by order number—O(1).",
        ar: "الهاش (جدول المفاتيح) يطلع لك الطلب فوراً برقم الفاتورة O(1).",
      },
    ],
    notes: [
      {
        id: "st-1",
        title: { en: "Chapter 1: Chaos at 10 PM Thursday", ar: "الفصل 1: زحمة الساعة 10 ليلة الخميس" },
        body: {
          en: "Abu Khalid opened the hottest karak & coffee spot on Tahlia Street. When 400 orders piled up, scanning receipts one by one took forever (O(n))—customers nearly turned into memes!",
          ar: "فتح أبو خالد كوفي وكرك على التحلية وولّعت الدنيا! تجمعت 400 فاتورة على الكاونتر، وصار يفتشها وحدة وحدة (O(n)). الزباين جوهم قلب ميمز من الجوع والانتظار!",
        },
        formula: "O(n) Slow Scan  →  O(log n) Sorted  →  O(1) Hash Map",
        callout: {
          kind: "insight",
          title: { en: "The Plot Twist", ar: "القفلة العبقرية" },
          text: {
            en: "Putting numbered cubbies on the wall turned a 4-minute hunt into a 2-second grab—that's literally a Hash Map in real life.",
            ar: "يوم حط رفوف مرقمة عالجدار، صار يطلع الطلب بثانيتين — وهذي حرفياً فكرة الـ Hash Map!",
          },
        },
        bullets: [
          { en: "O(n): checking every receipt from top to bottom.", ar: "O(n): تفتش كل الأوراق من فوق لتحت." },
          { en: "O(log n): splitting a sorted stack in half each step.", ar: "O(log n): تقسم الكومة المرتبة بالنص كل مرة." },
          { en: "O(1): jumping straight to shelf #47.", ar: "O(1): تروح مباشرة للرف رقم 47." },
        ],
      },
      {
        id: "st-2",
        title: { en: "Chapter 2: The Delivery Line That Never Froze", ar: "الفصل 2: كيف نظّموا طابور التوصيل والباريستا؟" },
        body: {
          en: "Once pickup became instant, Abu Khalid noticed early VIP orders getting buried behind quick iced coffees. Switching to a clean FIFO Queue (first in, first out) stopped chaos at the espresso bar.",
          ar: "بعد ما ضبطوا الرفوف، لاحظوا إن الطلبات القديمة تضيع ورا طلبات الآيس كوفي السريعة! حطوا نظام طابور FIFO (اللي يطلب أول يطلع أول) وارتاح الباريستا والزباين.",
        },
        callout: {
          kind: "takeaway",
          title: { en: "Real-Life Big-O", ar: "الزبدة من السالفة" },
          text: {
            en: "Choosing the right structure (Queue vs. Stack vs. Hash Map) beats brute-forcing everything with more staff.",
            ar: "تنظيم البيانات الصح (طابور ولا رفوف مرقمة) أذكى بمراحل من إنك توظف 10 زيادة!",
          },
        },
        bullets: [
          { en: "Queue (FIFO): fair coffee line—first ordered, first served.", ar: "الطابور FIFO: العدل بالتسليم، الأول فالأول." },
          { en: "Stack (LIFO): pile of trays—last placed on top gets grabbed first.", ar: "المكدس LIFO: آخر صينية تحطها فوق هي أول وحدة تنسحب." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "st-root",
        label: { en: "400 Coffee Orders", ar: "زحمة 400 طلب" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Where slow lookups turn angry customers into drama.", ar: "بداية الأزمة لما البحث يبطئ." },
        x: 50,
        y: 20,
        tier: "root",
        connections: ["st-on", "st-o1"],
      },
      {
        id: "st-on",
        label: { en: "Linear Scan O(n)", ar: "تفتيش بطيء O(n)" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Checks every slip one by one—painfully slow at scale.", ar: "يفتش ورقة ورقة لين يبرد الكرك." },
        x: 28,
        y: 56,
        tier: "core",
        connections: ["st-win"],
      },
      {
        id: "st-o1",
        label: { en: "Hash Shelf O(1)", ar: "رفوف مرقمة O(1)" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Direct jump by order ID—instant pickup.", ar: "قفزة مباشرة لرقم الطلب بثانية." },
        x: 72,
        y: 56,
        tier: "core",
        connections: ["st-win"],
      },
      {
        id: "st-win",
        label: { en: "Happy Crowd", ar: "الزباين راضين" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "Right data structure beats hiring 10 extra staff.", ar: "ترتيب البيانات يفوز على زيادة الموظفين." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "st-sc-1",
        badge: { en: "Plot Finale", ar: "نهاية الرواية" },
        title: { en: "Doubling orders next weekend with zero stress", ar: "تضاعفت الطلبات الويكند الجاي بدون زحمة" },
        context: { en: "Friday hit 1,000 orders after a viral TikTok review.", ar: "يوم الجمعة وصلت 1,000 طلب بعد مقطع ترند بتيك توك!" },
        challenge: { en: "How to keep pickup under 3 seconds?", ar: "كيف تسلم الطلب بأقل من 3 ثواني؟" },
        solution: { en: "Numbered shelves O(1) + FIFO queue for espresso bar.", ar: "رفوف مرقمة O(1) مع طابور منظم للباريستا." },
        metric: { label: { en: "Wait Time", ar: "وقت الانتظار" }, value: "4m → 3s" },
        steps: [
          { en: "Assign each order a unique slot modulo shelf size.", ar: "عط كل طلب خانة واضحة برقمه." },
          { en: "Never scan the whole wall again.", ar: "وداعاً للتفتيش بكل الأوراق." },
        ],
      },
      {
        id: "st-sc-2",
        badge: { en: "Season 2", ar: "الموسم الثاني" },
        title: { en: "Splitting a sorted loyalty ledger in half", ar: "البحث عن عميل VIP وسط 1,024 اسم مرتّب" },
        context: { en: "The cashier wanted to look up a member card alphabetically in a giant binder.", ar: "الكاشير يبي يطلع اسم عضو وسط ملف ضخم مرتب أبجدياً." },
        challenge: { en: "Reading from page 1 to page 900 wastes everybody's Thursday night.", ar: "التفتيش من أول صفحة بيضيع وقت الكل وتبرد القهوة." },
        solution: { en: "Open straight to the middle and discard half each time (Binary Search).", ar: "افتح النص بالضبط وكل مرة ارمِ النص اللي ما فيه الاسم (بحث ثنائي)." },
        metric: { label: { en: "Checks Needed", ar: "عدد المحاولات" }, value: "1024 → 10" },
        steps: [
          { en: "Verify the list is sorted first.", ar: "أول شرط: لازم القائمة تكون مرتبة." },
          { en: "Check midpoint and throw away the wrong half.", ar: "شيك المنتصف واحذف النص الغلط كل خطوة." },
        ],
      },
    ],
    flashcards: [
      {
        id: "st-fc-1",
        front: { en: "In Abu Khalid's café, what represents O(1)?", ar: "في سالفة كوفي أبو خالد، وش يمثل O(1)؟" },
        back: { en: "Walking straight to numbered shelf #47 without checking others.", ar: "إنك تروح مباشرة للرف رقم 47 بدون ما تطالع غيره." },
        tag: { en: "Big-O", ar: "السرعة" },
      },
      {
        id: "st-fc-2",
        front: { en: "What is the #1 prerequisite for Binary Search?", ar: "وش أهم شرط عشان يشتغل البحث الثنائي؟" },
        back: { en: "The data MUST already be sorted.", ar: "لازم البيانات تكون مرتبة من قبل!" },
        tag: { en: "Search", ar: "البحث" },
      },
      {
        id: "st-fc-3",
        front: { en: "What's the difference between a Queue and a Stack?", ar: "وش الفرق بين الطابور (Queue) والمكدس (Stack)؟" },
        back: { en: "Queue is first-in first-out (fair line). Stack is last-in first-out (pile of plates).", ar: "الطابور أول من يجي أول من يمشي، المكدس آخر واحد يدخل فوق هو أول واحد يطلع." },
        tag: { en: "Structures", ar: "التنظيم" },
      },
    ],
    quiz: [
      {
        id: "st-qz-1",
        question: {
          en: "You have 1,024 sorted receipts. Using Binary Search, how many splits max to find one?",
          ar: "عندك 1,024 فاتورة مرتبة. بالبحث الثنائي، كم أقصى محاولة عشان تطلع فاتورة وحدة؟",
        },
        options: [
          { en: "Only 10 checks!", ar: "10 محاولات بس!" },
          { en: "1,024 checks", ar: "1,024 محاولة" },
          { en: "512 checks", ar: "512 محاولة" },
          { en: "100 checks", ar: "100 محاولة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "log₂(1,024) = 10. Cutting in half beats scanning one by one!",
          ar: "كل خطوة تشيل نص القائمة، فـ 2¹⁰ = 1,024 يعني 10 خطوات بس!",
        },
      },
      {
        id: "st-qz-2",
        question: {
          en: "Grabbing an order directly from shelf #47 by its ID is which complexity?",
          ar: "إنك تاخذ طلبك مباشرة من الرف رقم 47 برقمه وش تسمى سرعته؟",
        },
        options: [
          { en: "O(1) — instant constant time", ar: "O(1) — وقت ثابت وفوري" },
          { en: "O(n²) — painfully slow", ar: "O(n²) — بطيء يرفع الضغط" },
          { en: "O(n) — checks every shelf", ar: "O(n) — يفتش كل الرفوف" },
          { en: "O(2ⁿ) — waits till next year", ar: "O(2ⁿ) — تنتظر للسنة الجاية" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Direct key lookup stays equally fast whether there are 10 shelves or 10,000.",
          ar: "الوصول المباشر برقمه نفس السرعة سواء عندك 10 رفوف أو 10 آلاف!",
        },
      },
      {
        id: "st-qz-3",
        question: {
          en: "A fair coffee line where the first customer gets served first models a:",
          ar: "طابور كوفي عادل اللي يطلب أول يأخذ طلبه أول يمثّل:",
        },
        options: [
          { en: "Queue (FIFO)", ar: "طابور Queue (FIFO)" },
          { en: "Stack (LIFO)", ar: "مكدس Stack (LIFO)" },
          { en: "Random Shuffle", ar: "خلط عشوائي" },
          { en: "Broken Loop", ar: "حلقة مفرغة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "First-In First-Out keeps everyone happy and waiting fairly.",
          ar: "الأول بالدخول هو الأول بالخروج — قمة العدل بالطابور!",
        },
      },
      {
        id: "st-qz-4",
        question: {
          en: "If Abu Khalid forgets to sort the receipts, can he still run Binary Search?",
          ar: "لو أبو خالد نسى يرتب الفواتير، يقدر يطبق البحث الثنائي؟",
        },
        options: [
          { en: "No—Binary Search strictly requires sorted data", ar: "لا! البحث الثنائي ما يشتغل إلا على بيانات مرتبة" },
          { en: "Yes, even faster!", ar: "إيه وأسرع بعد!" },
          { en: "Only on Thursdays", ar: "بس يوم الخميس" },
          { en: "Only if he drinks espresso", ar: "بس إذا شرب إسبريسو دبل" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Without order, discarding half the pile might throw away the receipt you wanted.",
          ar: "بدون ترتيب ممكن ترمي النص اللي فيه الفاتورة اللي تدورها!",
        },
      },
    ],
  },
  {
    id: "lec-time-finals",
    title: {
      en: "Time Management Before Finals (Zero Panic)",
      ar: "إدارة الوقت قبل الفاينلات (كيف تنجو بدون سهر؟)",
    },
    subtitle: {
      en: "Time blocking, Eisenhower priority grid, Pomodoro 45/10, and anti-phone focus",
      ar: "حجز الوقت، مصفوفة الأولويات، جلسات 45/10، وهروبك من فخ الجوال",
    },
    subject: { en: "Study Skills", ar: "مهارات دراسية" },
    sourceType: "PDF",
    duration: "25 min",
    pageCount: 16,
    mastery: 58,
    lastStudied: { en: "Today", ar: "اليوم" },
    keyTakeaways: [
      {
        en: "To-do lists without calendar blocks turn into wish lists by 4 PM.",
        ar: "قائمة المهام بدون ما تحجز لها وقت بالتقويم تصير «قائمة أماني»!",
      },
      {
        en: "Putting your phone in another room raises deep focus speed way more than airplane mode.",
        ar: "رمي الجوال بغرفة ثانية يرفع تركيزك أضعاف وضع الطيران وهو جنبك.",
      },
      {
        en: "Finish the scariest 45-minute chapter first while your brain battery is 100%.",
        ar: "اخلص من أثقل فصل أول شي الصبح ومخك بطاريته 100%.",
      },
    ],
    notes: [
      {
        id: "tf-1",
        title: { en: "1. The 80/20 Exam Triage & Eisenhower Grid", ar: "1. فرز الأولويات: وش تذاكر أول قبل الفاينل؟" },
        body: {
          en: "Not all chapters carry equal weight. List the heavy, high-probability topics first and separate what is truly urgent from fake busywork like rewriting pretty titles.",
          ar: "مو كل السلايدات بنفس الأهمية! اكتب المواضيع اللي عليها درجات أكثر وفصل بين الشغل المهم وبين التزيين الوهمي زي تلوين العناوين ساعتين.",
        },
        formula: "Focus Value = (Exam Weight × Weakness Level) / Time Left",
        callout: {
          kind: "warning",
          title: { en: "Fake Productivity Trap", ar: "فخ الإنتاجية الكذابة" },
          text: {
            en: "Making a 7-color study schedule for 2 hours feels productive—but counts as zero actual studying.",
            ar: "تضيع ساعتين ترتب جدول مذاكرة ملون؟ يحسسك إنك منجز وأنت ما فتحت ولا صفحة!",
          },
        },
        bullets: [
          { en: "Attack weak + high-weight chapters in the morning block.", ar: "اهجم على أصعب فصل عليه وزن كبير بأول جلسة باليوم." },
          { en: "Limit each day to 3 non-negotiable study wins.", ar: "لا تحط لنفسك أكثر من 3 أهداف رئيسية باليوم عشان تنجزها." },
        ],
      },
      {
        id: "tf-2",
        title: { en: "2. Time Blocking & Phone-Free 45/10 Sprints", ar: "2. حجز الوقت وجلسات 45/10 بدون تشتيت" },
        body: {
          en: "Every quick 20-second TikTok glance triggers ~15 minutes of attention residue. Working in crisp 45-minute phone-free blocks followed by a 10-minute stretch beats 5 distracted hours.",
          ar: "كل نظرة 20 ثانية لجوالك تخسر مخك 15 دقيقة عشان يرجع يركز! جلسة 45 دقيقة صافية بدون جوال وراها 10 دقايق راحة تسوى 5 ساعات مذاكرة متقطعة.",
        },
        callout: {
          kind: "insight",
          title: { en: "One Golden Rule", ar: "قاعدة تفتح مخك" },
          text: {
            en: "Out of sight = out of mind. Charging your phone in the hallway beats willpower every single night.",
            ar: "البعيد عن العين بعيد عن البال — اشحن جوالك بالصالة وخل إرادتك ترتاح!",
          },
        },
        bullets: [
          { en: "Block exact start and end times (e.g., 4:00–4:45 PM: Chapter 3).", ar: "حدد بداية ونهاية واضحة لكل جلسة (مثلاً 4:00–4:45 فصل 3)." },
          { en: "Stand up, drink water, and rest your eyes during the 10-minute break.", ar: "بالاستراحة قم اشرب مويه ومدد جسمك مو ترجع تتصفح جوالك." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "tf-root",
        label: { en: "Finals Week Plan", ar: "خطة أسبوع الفاينلات" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Calm priority-first system beating late-night panic.", ar: "نظام هادي يعتمد على الأولويات مو الذعر." },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["tf-tri", "tf-blk", "tf-ph"],
      },
      {
        id: "tf-tri",
        label: { en: "80/20 Triage", ar: "فرز الأهم 80/20" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Hits high-weight weak chapters before low-yield polish.", ar: "يركز على الدروس الثقيلة والضعيفة أولاً." },
        x: 20,
        y: 52,
        tier: "core",
        connections: ["tf-win"],
      },
      {
        id: "tf-blk",
        label: { en: "45/10 Time Blocks", ar: "جلسات 45/10" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Deep sprint followed by real offline recovery.", ar: "تركيز عميق تعقبه راحة حقيقية." },
        x: 50,
        y: 52,
        tier: "core",
        connections: ["tf-win"],
      },
      {
        id: "tf-ph",
        label: { en: "Phone Out of Room", ar: "الجوال بغرفة ثانية" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Kills attention residue before it starts.", ar: "يقضي على التشتت من جذوره." },
        x: 80,
        y: 52,
        tier: "core",
        connections: ["tf-win"],
      },
      {
        id: "tf-win",
        label: { en: "Sleep + High Grade", ar: "نوم مريح ودرجة عالية" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "Walk into the hall sharp instead of exhausted.", ar: "تدخل القاعة مصحصح ورايق مو طافي." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "tf-sc-1",
        badge: { en: "Finals Rescue", ar: "إنقاذ فاينل" },
        title: { en: "48 hours left & 8 huge chapters untouched", ar: "باقي 48 ساعة وعندك 8 فصول ما انفتحت!" },
        context: { en: "Panic hit and you're tempted to start at slide 1 of Chapter 1 slowly.", ar: "جاك رعب وناوي تبدأ من سلايد 1 بالفصل الأول على مهلك." },
        challenge: { en: "Uniform reading wastes prime hours on low-weight intro slides.", ar: "القراءة المتساوية تضيع وقتك على مقدمات ما يجي منها درجات." },
        solution: { en: "Pull past exam patterns, pick the 4 heaviest chapters, and run five 45/10 sprints per day.", ar: "شوف أسئلة السنوات الماضية، حدد أثقل 4 فصول، واضربها بـ 5 جلسات 45/10 يومياً." },
        metric: { label: { en: "Coverage Boost", ar: "تغطية الدرجات" }, value: "42% → 86%" },
        steps: [
          { en: "List chapters by exam weight right now (5 mins max).", ar: "رتب الفصول حسب ثقل الدرجات بـ 5 دقايق." },
          { en: "Put your phone in another room before Timer #1 starts.", ar: "اطرد الجوال للصالة قبل ما تشغل المؤقت." },
          { en: "Quiz yourself after each block instead of re-reading.", ar: "اختبر نفسك بعد كل جلسة بدل إعادة القراءة." },
        ],
      },
      {
        id: "tf-sc-2",
        badge: { en: "Scroll Trap", ar: "فخ السكرول" },
        title: { en: "'Just a 2-minute break' turning into 90 minutes", ar: "«باخذ بريك دقيقتين بس» وفجأة طارت ساعة ونص!" },
        context: { en: "You opened Reels between two physics problems and woke up at sunset.", ar: "فتحت الريلز بين مسألتين فيزياء وفجأة أذن المغرب." },
        challenge: { en: "Short-form algorithms are engineered to hijack breaks infinitely.", ar: "تطبيقات المقاطع القصيرة مصممة عشان ما تخليك تقفلها." },
        solution: { en: "Use physical breaks (water, walk, stretch) with a 10-minute kitchen timer.", ar: "خل البريك حقيقي (مويه، مشي خفيف، تمدد) بمؤقت 10 دقايق بعيد عن الشاشة." },
        metric: { label: { en: "Time Reclaimed", ar: "وقت مسترد" }, value: "+2.5 hrs/day" },
        steps: [
          { en: "Set a 10-min timer before standing up.", ar: "شغل مؤقت 10 دقايق قبل ما تقوم." },
          { en: "Keep social apps strictly for after your 3rd block finishes.", ar: "خل السوشيال ميديا مكافأة بعد ما تخلص ثالث جلسة." },
        ],
      },
    ],
    flashcards: [
      {
        id: "tf-fc-1",
        front: { en: "What is 'attention residue'?", ar: "وش يعني «بقايا الانتباه»؟" },
        back: { en: "Part of your focus stays stuck on a notification/video for ~15 mins even after closing it.", ar: "إن جزء من تركيزك يبقى معلق بالتنبيه أو المقطع حوالي 15 دقيقة بعد ما تقفله!" },
        tag: { en: "Focus", ar: "التركيز" },
      },
      {
        id: "tf-fc-2",
        front: { en: "Why does placing your phone in another room beat silent mode?", ar: "ليش تحط الجوال بغرفة ثانية أقوى من الصامت وهو جنبك؟" },
        back: { en: "Just seeing your phone quietly drains working memory through anticipation.", ar: "مجرد إن الجوال قدام عينك يسحب جزء من طاقة مخك!" },
        tag: { en: "Environment", ar: "البيئة" },
      },
      {
        id: "tf-fc-3",
        front: { en: "How many top study goals should you pick per day?", ar: "كم هدف مذاكرة رئيسي تحدد باليوم؟" },
        back: { en: "At most 3 clear, time-blocked priorities—so you actually finish them.", ar: "3 أهداف واضحة ومحجوز لها وقت كحد أقصى عشان تنجزها من جد." },
        tag: { en: "Planning", ar: "التخطيط" },
      },
    ],
    quiz: [
      {
        id: "tf-qz-1",
        question: {
          en: "Which setup delivers the cleanest 45-minute deep focus sprint?",
          ar: "أي وضع يطلع لك أقوى 45 دقيقة تركيز صافي؟",
        },
        options: [
          { en: "Phone in another room + 1 clear chapter goal", ar: "الجوال بغرفة ثانية + هدف فصل واحد واضح" },
          { en: "Phone face-up beside your laptop on 'silent'", ar: "الجوال مقلوب جنبك بس على الصامت" },
          { en: "Studying with a series playing on the side", ar: "تذاكر ومسلسل شغال بالزاوية يسليك" },
          { en: "Coloring your timetable for 90 minutes", ar: "تلون جدول المذاكرة ساعة ونص" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Removing the phone physically eliminates both notifications and visual urge.",
          ar: "إبعاد الجوال جسدياً يقطع الإشعارات والرغبة باللمس من الأساس.",
        },
      },
      {
        id: "tf-qz-2",
        question: {
          en: "What turns a normal to-do list into a plan that actually gets done?",
          ar: "وش اللي يحول قائمة المهام العادية إلى خطة فعلاً تتنفذ؟",
        },
        options: [
          { en: "Time blocking exact start/end hours on your calendar", ar: "تحجز لكل مهمة ساعة بداية ونهاية واضحة" },
          { en: "Writing 25 items in tiny handwriting", ar: "تكتب 25 مهمة بخط صغير مره" },
          { en: "Adding three fire emojis beside every line", ar: "تحط إيموجي نار جنب كل سطر" },
          { en: "Reading the list again at midnight", ar: "ترجع تقرا القائمة الساعة 12 بالليل" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Unscheduled tasks always lose to whatever feels easiest in the moment.",
          ar: "المهمة اللي ما لها وقت محجوز دايم تنأجل للغد.",
        },
      },
      {
        id: "tf-qz-3",
        question: {
          en: "Which break actually recharges your brain after a 45-minute block?",
          ar: "أي استراحة فعلاً تشحن مخك بعد 45 دقيقة مذاكرة؟",
        },
        options: [
          { en: "10 mins of water, stretch, and looking away from screens", ar: "10 دقايق مويه وتمدد وتبعد عينك عن الشاشة" },
          { en: "Opening short-form videos 'just for 2 mins'", ar: "تفتح مقاطع قصيرة «دقيقتين بس»" },
          { en: "Checking every group chat debate", ar: "تقرا نقاشات كل قروبات الواتس" },
          { en: "Comparing yourself with friends' stories", ar: "تتابع ستوريات الناس اللي خلصوا" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Offline rest clears mental fatigue instead of flooding working memory.",
          ar: "الراحة بدون شاشات تعيد شحن تركيزك، مو تزيد التشتت.",
        },
      },
      {
        id: "tf-qz-4",
        question: {
          en: "Why is 'making a super pretty study schedule for 2 hours' a classic trap?",
          ar: "ليش قضاء ساعتين بتزيين جدول المذاكرة يعتبر فخ كلاسيكي؟",
        },
        options: [
          { en: "It feels productive while completing zero actual learning", ar: "يعطيك شعور إنجاز كذاب بدون ما تفتح ولا درس" },
          { en: "Teachers deduct points for neatness", ar: "الدكاترة ينقصون درجات على الترتيب" },
          { en: "Schedules expire after 10 minutes", ar: "الجدول تنتهي صلاحيته بعد 10 دقايق" },
          { en: "Blue pens break memory", ar: "القلم الأزرق يضعف الذاكرة" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Keep planning under 5 minutes and start doing right away.",
          ar: "خطط بـ 5 دقايق بس وابدا فوراً — المذاكرة الفعلية هي اللي تجيب الدرجة!",
        },
      },
    ],
  },
  {
    id: "lec-presentations",
    title: {
      en: "Confident Presentations & Public Speaking",
      ar: "كيف تلقي عرضك بثقة قدام الدكتور والسكشن",
    },
    subtitle: {
      en: "The 15-second hook, clean 6-word slides, voice pacing, and handling Q&A calmly",
      ar: "خطف الانتباه بأول 15 ثانية، سلايدات نظيفة، وقفة الصوت، والرد على الأسئلة",
    },
    subject: { en: "Communication", ar: "التواصل والعرض" },
    sourceType: "PPTX",
    duration: "22 min",
    pageCount: 20,
    mastery: 66,
    lastStudied: { en: "1d ago", ar: "أمس" },
    keyTakeaways: [
      {
        en: "Slides are a billboard behind you—never a Word document you read aloud.",
        ar: "السلايد لوحة تساعد كلامك — مو ملف وورد تقراه قدام السكشن!",
      },
      {
        en: "A 2-second pause feels long in your head, yet makes you sound calm and authoritative.",
        ar: "سكتة ثانيتين تحسها طويلة براسك، لكن للجمهور تخليك تبان واثق ومتمكن.",
      },
      {
        en: "Hook the room in the first 15 seconds with a question or surprising number.",
        ar: "اخطف انتباه القاعة بأول 15 ثانية بسؤال أو رقم صادم.",
      },
    ],
    notes: [
      {
        id: "pr-1",
        title: { en: "1. Kill the Wall-of-Text Slide", ar: "1. ارحم السكشن من سلايد الجريدة!" },
        body: {
          en: "If your slide has 120 words, people read it silently and completely ignore your voice. Stick to one headline, one visual or chart, and max 3 tiny supporting bullets.",
          ar: "لو حطيت فقرة كاملة بالسلايد، الكل بيقراها بصمت ويسحب عليك! خل بكل سلايد فكرة وحدة، عنوان كبير، وصورة أو رقم يوضح الكلام.",
        },
        formula: "1 Slide = 1 Idea • 3 Seconds to Scan • Max 6 Words / Bullet",
        callout: {
          kind: "warning",
          title: { en: "Instant Sleep Trigger", ar: "فخ يجيب النوم للقاعة" },
          text: {
            en: "Reading straight off the projector with your back to the class loses attention in under 30 seconds.",
            ar: "تعطي القاعة ظهرك وتقرا من البروجكتر؟ بتفقد انتباه الكل بأقل من 30 ثانية!",
          },
        },
        bullets: [
          { en: "Use font sizes ≥ 24pt so the back row reads effortlessly.", ar: "كبّر الخط فوق 24 عشان اللي جالس آخر صف يشوف بوضوح." },
          { en: "Put detailed notes in Speaker Notes—not on screen.", ar: "التفاصيل الطويلة خلها بملاحظاتك مو بوجه الناس." },
        ],
      },
      {
        id: "pr-2",
        title: { en: "2. The 15-Second Hook & Calm Q&A Formula", ar: "2. خطف الانتباه بأول 15 ثانية والرد على الأسئلة" },
        body: {
          en: "Skip 'Hello everyone, today we will talk about...' and open with a sharp question, relatable problem, or bold stat. During Q&A, pause, repeat the question cleanly, then answer in 2 crisp sentences.",
          ar: "بلاش المقدمة المكررة «السلام عليكم اليوم موضوعنا عن...» — ابدأ بسؤال ذكي أو رقم يشدهم! ووقت أسئلة الدكتور: خذ نفس، أعد صياغة السؤال، وجاوب بجملتين واضحة.",
        },
        callout: {
          kind: "takeaway",
          title: { en: "Pro Q&A Escape", ar: "جملة تنقذك بأي سؤال صعب" },
          text: {
            en: "Never bluff! Saying 'Great point—we didn't test that variable yet, and here's how we'd check it' earns massive respect.",
            ar: "لا تتفلسف لو ما تعرف! قول «سؤال ممتاز، ما اختبرنا هالنقطة لسه وطريقة فحصها كذا» — وتكسب احترام الدكتور!",
          },
        },
        bullets: [
          { en: "Scan 3 friendly faces (left, center, right) instead of staring at the floor.", ar: "وزّع نظرك على 3 أماكن بالقاعة بدل ما تطالع بالأرض." },
          { en: "Rehearse your first 30 seconds out loud 5 times to erase nervousness.", ar: "تدرّب على أول 30 ثانية بصوت عالي 5 مرات عشان يروح التوتر." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "pr-root",
        label: { en: "Memorable Talk", ar: "عرض يعلق بالبال" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Clarity + energy + clean slides working together.", ar: "وضوح + ثقة + سلايدات نظيفة." },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["pr-hook", "pr-slide", "pr-qa"],
      },
      {
        id: "pr-hook",
        label: { en: "15-Second Hook", ar: "خطف البداية 15ث" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Question or bold stat that wakes up the room.", ar: "سؤال أو رقم يصحي السكشن فوراً." },
        x: 20,
        y: 52,
        tier: "core",
        connections: ["pr-win"],
      },
      {
        id: "pr-slide",
        label: { en: "1 Idea / Slide", ar: "فكرة وحدة بالسلايد" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Billboard design that supports your voice.", ar: "لوحة خفيفة تدعم صوتك ما تنافسه." },
        x: 50,
        y: 52,
        tier: "core",
        connections: ["pr-win"],
      },
      {
        id: "pr-qa",
        label: { en: "Calm Pauses & Q&A", ar: "وقفة الصوت والأسئلة" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Pause, breathe, and answer honestly without bluffing.", ar: "تنفس وجاوب بهدوء وبدون فلسفة." },
        x: 80,
        y: 52,
        tier: "core",
        connections: ["pr-win"],
      },
      {
        id: "pr-win",
        label: { en: "Full Marks + Applause", ar: "درجة كاملة وتصفيق" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "The professor remembers your talk all semester.", ar: "الدكتور يذكّر عرضك لين آخر الترم." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "pr-sc-1",
        badge: { en: "Slide Rescue", ar: "إنقاذ سلايد" },
        title: { en: "Turning a 180-word paragraph slide into a banger", ar: "تحويل سلايد فيه 180 كلمة إلى لوحة فخمة" },
        context: { en: "Your teammate pasted an entire essay onto Slide 4 the night before presenting.", ar: "زميلك بالمشروع لصق مقال كامل جوا سلايد 4 ليلة العرض!" },
        challenge: { en: "Nobody can read 10pt text from row 6, and it kills eye contact.", ar: "محد يشوف الخط الصغير وتخرب النظرات مع الجمهور." },
        solution: { en: "Extract one bold stat headline + 1 simple icon chart, and move the essay into speaker notes.", ar: "طلّع رقم واحد كبير + رسمة خفيفة، ونزّل المقال كله بملاحظات المتحدث." },
        metric: { label: { en: "Room Attention", ar: "انتباه القاعة" }, value: "30% → 92%" },
        steps: [
          { en: "Ask: what's the ONE takeaway people must remember from this slide?", ar: "اسأل نفسك: وش الفكرة الوحدة اللي لازم يطلعون فيها؟" },
          { en: "Split dense ideas across 2 clean slides—slides are free!", ar: "قسّمها على سلايدين نظيفين، السلايدات ببلاش!" },
        ],
      },
      {
        id: "pr-sc-2",
        badge: { en: "Tough Question", ar: "سؤال محرج" },
        title: { en: "Professor asks a detail you genuinely didn't test", ar: "الدكتور سألك سؤال خارج التوقعات وما تعرف جوابه!" },
        context: { en: "Heart rate jumps to 140 BPM in front of 35 classmates.", ar: "نبضك وصل 140 قدام 35 طالب بالسكشن!" },
        challenge: { en: "Guessing wildly destroys credibility immediately.", ar: "الهبد والتأليف يخرب مصداقيتك قدام الدكتور." },
        solution: { en: "Pause 2 seconds, acknowledge the great angle, admit honestly it's out of scope, and explain how you'd test it.", ar: "خذ ثانيتين نفس، أثنِ على السؤال، وقول بصدق إنه خارج نطاق بحثكم وكيف بتختبرونه مستقبلاً." },
        metric: { label: { en: "Credibility Score", ar: "المصداقية" }, value: "10/10" },
        steps: [
          { en: "Slow down your exhale before answering.", ar: "هدّي نفسك قبل أول كلمة." },
          { en: "Link back to what your data DID prove.", ar: "اربط الإجابة بالنتائج اللي فعلاً أثبتوها." },
        ],
      },
    ],
    flashcards: [
      {
        id: "pr-fc-1",
        front: { en: "Why is a 2-second silence so powerful while presenting?", ar: "ليش السكوت ثانيتين وأنت تعرض حركة احترافية؟" },
        back: { en: "It lets key points land and makes you look calm instead of rushed.", ar: "يخلي الفكرة توصل ويبيّن إنك واثق ورايق مو متوتر." },
        tag: { en: "Voice", ar: "الصوت" },
      },
      {
        id: "pr-fc-2",
        front: { en: "How long should your opening hook take?", ar: "كم مدة البداية اللي تخطف الانتباه؟" },
        back: { en: "First 15 seconds—open with a sharp question, story, or surprising number.", ar: "أول 15 ثانية بس — سؤال ذكي أو رقم يشد الكل." },
        tag: { en: "Opening", ar: "البداية" },
      },
      {
        id: "pr-fc-3",
        front: { en: "What belongs on a slide vs. in speaker notes?", ar: "وش مكانه بالسلايد ووش مكانه بملاحظاتك؟" },
        back: { en: "Slide = visual anchor & headline. Speaker notes = full sentences and details.", ar: "السلايد للعنوان والصورة، والملاحظات للتفاصيل والكلام الكامل." },
        tag: { en: "Slides", ar: "السلايدات" },
      },
    ],
    quiz: [
      {
        id: "pr-qz-1",
        question: {
          en: "What's the biggest problem with putting 150 words on one slide?",
          ar: "وش أكبر مصيبة لما تحط 150 كلمة في سلايد واحد؟",
        },
        options: [
          { en: "People read the wall of text and stop listening to you", ar: "الناس تقرا الجريدة وتسحب على صوتك" },
          { en: "PowerPoint charges extra per word", ar: "البوربوينت يخصم رسوم على كل كلمة" },
          { en: "Projectors refuse white backgrounds", ar: "البروجكتر ما يقبل اللون الأبيض" },
          { en: "It makes everyone clap too early", ar: "الكل يصفق قبل ما تبدأ" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Humans can't read prose and listen to a speaker at the same time.",
          ar: "العقل ما يقدر يقرأ فقرة طويلة ويسمعك بنفس اللحظة.",
        },
      },
      {
        id: "pr-qz-2",
        question: {
          en: "Which opening grabs the class fastest?",
          ar: "أي بداية تصحّي السكشن وتشدهم لك فوراً؟",
        },
        options: [
          { en: "A bold question or surprising stat in 15 seconds", ar: "سؤال ذكي أو رقم صادم بأول 15 ثانية" },
          { en: "Reading the course code and date slowly", ar: "تقرأ رمز المادة والتاريخ بصوت واحد" },
          { en: "Apologizing for not sleeping enough", ar: "تبدأ باعتذار «والله ما نمت أمس»" },
          { en: "Showing the table of contents for 2 minutes", ar: "توقف دقيقتين على شريحة الفهرس" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Curiosity makes people put their phones down immediately.",
          ar: "الفضول يخلي الكل ينزّل جواله ويركز معك من أول لحظة.",
        },
      },
      {
        id: "pr-qz-3",
        question: {
          en: "You genuinely don't know the answer to a professor's question. Best response?",
          ar: "سألك الدكتور سؤال وما تعرف جوابه فعلاً — وش أذكى رد؟",
        },
        options: [
          { en: "Be honest, respect the question, and explain how you'd test it", ar: "كن صادق، أثنِ عالسؤال، وقول كيف بتبحثه وتختبره" },
          { en: "Invent a dramatic statistic on the spot", ar: "ألّف نسبة من كيسك وقول 73.4%" },
          { en: "Blame your teammate loudly", ar: "قطّها براس خويّك قدام القاعة" },
          { en: "Pretend the mic cut out", ar: "سو نفسك المايك انقطع" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Honesty + structured thinking wins respect instantly.",
          ar: "الصدق مع طريقة تفكير واضحة يكسبك احترام الدكتور فوراً.",
        },
      },
      {
        id: "pr-qz-4",
        question: {
          en: "What's the smartest part of a presentation to rehearse 5 times out loud?",
          ar: "وش أهم جزء تتدرّب عليه 5 مرات بصوت عالي قبل العرض؟",
        },
        options: [
          { en: "Your opening 30 seconds", ar: "أول 30 ثانية من العرض" },
          { en: "Closing the laptop lid", ar: "طريقة تقفيل اللابتوب" },
          { en: "Reading the references slide", ar: "قراءة شريحة المراجع" },
          { en: "Nothing—wing it completely", ar: "ولا شي، خش ارتجال كامل" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Nailing the start melts nervousness and locks in steady momentum.",
          ar: "إذا ضبطت البداية، التوتر يختفي وباقي العرض يمشي زي العسل!",
        },
      },
    ],
  },
  {
    id: "story-freelance-pricing",
    title: {
      en: "Story: Your First Freelance Deal & Pricing",
      ar: "رواية تعليمية: أول مشروع فريلانس وفن التسعير",
    },
    subtitle: {
      en: "Scope creep, value-based pricing, deposits, and polite boundaries",
      ar: "تضخم الطلبات، التسعير بالقيمة، العربون، وكيف تقول «لا» بذوق",
    },
    subject: { en: "Educational Story", ar: "رواية تعليمية" },
    sourceType: "PDF",
    duration: "20 min",
    pageCount: 15,
    mastery: 35,
    lastStudied: { en: "Today", ar: "اليوم" },
    keyTakeaways: [
      {
        en: "Always take a 50% deposit upfront before opening Figma or writing line 1.",
        ar: "لا تبدأ أي مشروع بدون عربون 50% — لو كنت مصمم أو مبرمج!",
      },
      {
        en: "Price the problem's value to the client, not just how fast you typed it.",
        ar: "سعّر قيمة الحل للعميل، مو بس كم ساعة أخذت منك!",
      },
      {
        en: "Write exact revisions & deliverables upfront to kill scope creep kindly.",
        ar: "اكتب عدد التعديلات والتسليمات من البداية عشان ما ينقلب المشروع أبدي.",
      },
    ],
    notes: [
      {
        id: "fp-1",
        title: { en: "Chapter 1: 'Just One Tiny Change' (x19)", ar: "الفصل 1: «بس تعديل بسيط ما ياخذ دقيقة» (المرة الـ 19!)" },
        body: {
          en: "Rakan agreed to build a sleek landing page for a bakery for 400 SAR—no written scope, no deposit. Three weeks later he had built a full ordering app, logo, and Instagram menu while the client kept saying 'one tiny tweak!'",
          ar: "راكان اتفق يسوي صفحة تعريفية لمخبز بـ 400 ريال بدون اتفاق مكتوب ولا عربون! بعد 3 أسابيع صار يبني لهم متجر كامل وشعار ومنيو إنستقرام والعميل يقول: «بس تعديل خفيف ما ياخذ منك دقيقة»!",
        },
        formula: "Safe Project = Clear Scope + 50% Deposit + Max 2 Revisions",
        callout: {
          kind: "warning",
          title: { en: "Scope Creep Alert", ar: "فخ تضخم الطلبات" },
          text: {
            en: "Without written boundaries, extra 'small favors' silently cut your hourly rate down to 8 SAR.",
            ar: "بدون حدود مكتوبة، المجاملات الصغيرة تطيح أجر ساعتك لين يوصل 8 ريال!",
          },
        },
        bullets: [
          { en: "List exactly what IS included and what costs extra.", ar: "وضّح وش اللي داخل السعر ووش اللي له تسعيرة إضافية." },
          { en: "Split payments: 50% to start, 50% before final source files.", ar: "خل الدفع دفعتين: 50% بداية و50% قبل تسليم الملفات النهائية." },
        ],
      },
      {
        id: "fp-2",
        title: { en: "Chapter 2: Saying 'Yes, And Here's the Price'", ar: "الفصل 2: كيف تقول «أبشر، وهذا سعر الإضافة» بذوق" },
        body: {
          en: "For his second client, Rakan stopped charging by guesswork and sent a crisp 1-page proposal with 2 tiers (Essential vs. Growth), 50% deposit, and polite change-order pricing. The client happily picked the higher tier!",
          ar: "بثاني عميل، راكان أرسل عرض صفحة وحدة فيه باقتين (أساسية ونمو)، عربون 50%، وسعر واضح لأي إضافة. والعميل اختار الباقة الأغلى وهو مبسوط لأن الشغل مرتب وواثق!",
        },
        callout: {
          kind: "insight",
          title: { en: "The Magic Phrase", ar: "الجملة السحرية مع العملاء" },
          text: {
            en: "Never say 'No, that's not included.' Say: 'Love that idea! I can add it as a separate phase for 600 SAR.'",
            ar: "بدل ما تقول «لا ما اتفقنا!» قول: «فكرة رهيبة! نقدر نضيفها بمرحلة إضافية بـ 600 ريال».",
          },
        },
        bullets: [
          { en: "Always present 2–3 package options so clients compare value, not just cost.", ar: "اعرض باقتين أو ثلاث عشان العميل يقارن القيمة مو السعر بس." },
          { en: "Charge extra for rush 48-hour deadlines.", ar: "الطلبات المستعجلة (48 ساعة) دايم لها رسوم استعجال." },
        ],
      },
    ],
    conceptMap: [
      {
        id: "fp-root",
        label: { en: "Freelance Deal", ar: "اتفاق فريلانس" },
        role: { en: "Foundation", ar: "الأساس" },
        summary: { en: "Where clear boundaries keep both sides smiling.", ar: "بداية مرتبة تحفظ حقك وحق العميل." },
        x: 50,
        y: 18,
        tier: "root",
        connections: ["fp-dep", "fp-scp", "fp-val"],
      },
      {
        id: "fp-dep",
        label: { en: "50% Deposit", ar: "عربون 50%" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Filters serious clients before work begins.", ar: "يضمن جدية العميل قبل ما تبدأ." },
        x: 20,
        y: 52,
        tier: "core",
        connections: ["fp-win"],
      },
      {
        id: "fp-scp",
        label: { en: "Clear Scope & 2 Edits", ar: "نطاق واضح وتعديلين" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Stops 'tiny tweaks' from eating your month.", ar: "يوقف التعديلات اللانهائية." },
        x: 50,
        y: 52,
        tier: "core",
        connections: ["fp-win"],
      },
      {
        id: "fp-val",
        label: { en: "Value Pricing", ar: "التسعير بالقيمة" },
        role: { en: "Core", ar: "القلب" },
        summary: { en: "Charge for results & impact, not just hours.", ar: "سعّر الأثر والنتيجة مو بس الساعات." },
        x: 80,
        y: 52,
        tier: "core",
        connections: ["fp-win"],
      },
      {
        id: "fp-win",
        label: { en: "Paid & Happy Client", ar: "دفعة كاملة وعميل مبسوط" },
        role: { en: "Outcome", ar: "النتيجة" },
        summary: { en: "Repeat referrals with zero awkward chasing.", ar: "يرجع لك ويوصي عليك بدون إحراج." },
        x: 50,
        y: 84,
        tier: "leaf",
        connections: [],
      },
    ],
    scenarios: [
      {
        id: "fp-sc-1",
        badge: { en: "Scope Creep", ar: "زيادة طلبات" },
        title: { en: "Client asks for a free full mobile app mid-project", ar: "العميل طلب تطبيق جوال مجاني بنص مشروع الموقع!" },
        context: { en: "You agreed to build a 3-page showcase site, and halfway through he texts: 'Can you add iOS + Android too?'", ar: "متفقين على موقع 3 صفحات، وبنص الشغل قال: «طيب تضيف لي تطبيق آيفون وأندرويد بالمرة؟»" },
        challenge: { en: "Saying yes destroys your timeline and earnings; saying no harshly risks the relationship.", ar: "لو وافقت انحست، ولو رفضت بقسوة خربت العلاقة." },
        solution: { en: "Praise the idea, confirm it's outside the agreed scope, and send a separate Phase 2 quote.", ar: "امدح الفكرة ووضح بهدوء إنها خارج الاتفاق، وأرسل تسعيرة مستقلة للمرحلة الثانية." },
        metric: { label: { en: "Profit Protected", ar: "حماية الربح" }, value: "+3,500 SAR" },
        steps: [
          { en: "Reply warmly: 'Awesome idea for Phase 2!'", ar: "رد بذوق: «فكرة بطلة للمرحلة الثانية!»" },
          { en: "Finish Phase 1 on time and quote Phase 2 clearly.", ar: "سلم المرحلة الأولى بموعدها وسعّر الثانية بوضوح." },
        ],
      },
      {
        id: "fp-sc-2",
        badge: { en: "Pricing Move", ar: "حركة تسعير" },
        title: { en: "Client says 'That's expensive, my cousin does it for 150!'", ar: "العميل قال: «غالي! ولد عمي يسويه بـ 150 ريال!»" },
        context: { en: "You quoted 2,000 SAR for a store page that can drive 30k+ SAR in monthly sales.", ar: "سعرت متجر بـ 2,000 ريال بيجيب له مبيعات فوق 30 ألف بالشهر." },
        challenge: { en: "Dropping your price out of fear anchors you as low-trust.", ar: "لو نزلت سعرك بخوف بتطيح قيمتك بعينه." },
        solution: { en: "Offer a smaller Lite scope for less—never discount the same full package for free.", ar: "قلّل حجم الشغل إذا يبي سعر أقل — لا تخصم نفس الشغل الكامل ببلاش!" },
        metric: { label: { en: "Rate Preserved", ar: "حفظ التسعيرة" }, value: "100%" },
        steps: [
          { en: "Stay polite and respectful—no arguing.", ar: "خلك راقي ومحترم بدون جدال." },
          { en: "Present a smaller Starter option if budget is tight.", ar: "عط خيار مصغر يناسب ميزانيته." },
        ],
      },
    ],
    flashcards: [
      {
        id: "fp-fc-1",
        front: { en: "What is the best deposit split for a freelance project?", ar: "وش أحسن تقسيمة عربون لمشروع فريلانس؟" },
        back: { en: "50% upfront to start, 50% right before handing over final source files.", ar: "50% قبل البداية و50% قبل تسليم الملفات النهائية." },
        tag: { en: "Payments", ar: "الدفع" },
      },
      {
        id: "fp-fc-2",
        front: { en: "How should you respond to an extra request outside scope?", ar: "كيف ترد لو العميل طلب ميزة إضافية خارج الاتفاق؟" },
        back: { en: "'Love that idea! We can add it as Phase 2 for [price].'", ar: "«فكرة حلوة! نقدر نضيفها بمرحلة إضافية بسعر كذا»." },
        tag: { en: "Boundaries", ar: "الحدود" },
      },
      {
        id: "fp-fc-3",
        front: { en: "What beats giving a flat discount when budget is tight?", ar: "وش أحسن من إنك تخصم السعر على نفس الشغل؟" },
        back: { en: "Reducing the scope (fewer pages/features) to fit the smaller budget.", ar: "تقلّل نطاق الشغل (صفحات أو مزايا أقل) ليناسب ميزانيته." },
        tag: { en: "Pricing", ar: "التسعير" },
      },
    ],
    quiz: [
      {
        id: "fp-qz-1",
        question: {
          en: "Before starting work for a brand-new client, what must happen first?",
          ar: "قبل ما تبدأ شغل لعميل جديد، وش لازم يصير أول شي؟",
        },
        options: [
          { en: "Written scope + 50% deposit cleared", ar: "اتفاق مكتوب + استلام عربون 50%" },
          { en: "Finish the whole project and hope they pay", ar: "تخلص الشغل كامل وتدعي يدفع" },
          { en: "Hand over all source files on day 1", ar: "تسلم الملفات المفتوحة من أول يوم" },
          { en: "Agree verbally while ordering shawarma", ar: "اتفاق شفهي عند مطعم الشاورما" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Clear scope and a deposit protect your time and build mutual trust.",
          ar: "العربون والاتفاق المكتوب يحفظون وقتك وحقك وحق العميل.",
        },
      },
      {
        id: "fp-qz-2",
        question: {
          en: "Why should you price based on value instead of just hours worked?",
          ar: "ليش تسعّر على قيمة الحل للعميل مو بس عدد ساعات شغلك؟",
        },
        options: [
          { en: "Because experience makes you faster—you shouldn't get paid less for being great", ar: "لأن خبرتك تخليك تخلص أسرع — مو معقول يقل أجرك لأنك محترف!" },
          { en: "Because clocks don't work on Fridays", ar: "لأن الساعات توقف يوم الجمعة" },
          { en: "Clients prefer random guesses", ar: "العملاء يحبون التخمين العشوائي" },
          { en: "So projects take ten times longer", ar: "عشان تطول المشروع 10 أضعاف" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Hourly billing punishes mastery; value pricing rewards real impact.",
          ar: "التسعير بالساعة يعاقب الشاطر السريع — التسعير بالقيمة يكافئ النتيجة!",
        },
      },
      {
        id: "fp-qz-3",
        question: {
          en: "Client wants a lower price for the exact same big project. Smartest move?",
          ar: "العميل طلب سعر أقل على نفس المشروع الضخم! وش الصح؟",
        },
        options: [
          { en: "Keep the rate fair and offer a smaller Lite scope", ar: "حافظ على سعرك واعرض باقة أصغر تناسب ميزانيته" },
          { en: "Cut your price by 70% immediately", ar: "تنزل سعرك 70% على طول" },
          { en: "Work for free 'for exposure'", ar: "تشتغل ببلاش عشان «السمعة»" },
          { en: "Block their number angrily", ar: "تبلكه بدون سبب" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Trading scope for budget respects your craft while staying helpful.",
          ar: "تقليل المزايا مقابل الميزانية يحفظ قيمتك ويخدم العميل باحترام.",
        },
      },
      {
        id: "fp-qz-4",
        question: {
          en: "What's the friendliest way to charge for an out-of-scope 'tiny extra feature'?",
          ar: "وش ألطف رد لما عميل يطلب ميزة إضافية خارج الاتفاق؟",
        },
        options: [
          { en: "'Awesome idea! I can add it as a paid add-on for [price].'", ar: "«فكرة رهيبة! نقدر نضيفها بمرحلة إضافية بسعر كذا»" },
          { en: "Do it secretly for free and complain later", ar: "تسويها ببلاش وتتحلطم لحالك" },
          { en: "Ghost them for 4 days", ar: "تختفي 4 أيام ما ترد" },
          { en: "Reply in all caps: NO!", ar: "ترد بحروف كبيرة: لاااا!" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Positive framing + clear price turns scope creep into bonus revenue.",
          ar: "الرد اللطيف مع السعر الواضح يحول الزيادة لدخل إضافي بدون أي توتر.",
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
