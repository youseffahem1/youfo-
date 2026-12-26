import type {
  CourseItem,
  LectureItem,
  PaymentRecord,
  SystemSettings,
  UserAccount,
} from "./types";

export const DEFAULT_SETTINGS: SystemSettings = {
  freeDailyLimit: 5,
  proDailyLimit: 100,
  proPriceSar: 29,
  pdfProOnly: true,
  allowRegistration: true,
};

export const SEED_COURSES: CourseItem[] = [
  {
    id: "crs-ds",
    code: "CS201",
    title: { ar: "هياكل البيانات والخوارزميات", en: "Data Structures & Algorithms" },
    instructor: { ar: "د. فهد العتيبي", en: "Dr. Fahad Al-Otaibi" },
    color: "#0F766E",
  },
  {
    id: "crs-se",
    code: "SE304",
    title: { ar: "هندسة البرمجيات وإدارة المشاريع", en: "Software Engineering" },
    instructor: { ar: "د. ريم الشهري", en: "Dr. Reem Al-Shehri" },
    color: "#2563EB",
  },
  {
    id: "crs-db",
    code: "IS212",
    title: { ar: "قواعد البيانات المتقدمة", en: "Advanced Database Systems" },
    instructor: { ar: "د. خالد الحربي", en: "Dr. Khalid Al-Harbi" },
    color: "#0284C7",
  },
];

export const SEED_LECTURES: LectureItem[] = [
  {
    id: "lec-bigo",
    courseId: "crs-ds",
    title: {
      ar: "تحليل تعقيد الخوارزميات (Big-O Notation)",
      en: "Algorithmic Complexity & Big-O Notation",
    },
    sourceType: "PDF",
    fileName: "CS201_Week03_BigO.pdf",
    durationOrPages: "28 صفحة",
    analyzedAt: "2026-12-24",
    recommendedMode: "mindmap",
    recommendationReason: {
      ar: "تحتوي هذه المحاضرة على مقارنات متدرجة بين سرعات الخوارزميات؛ يُنصح بالبدء بالخريطة الذهنية ثم الأمثلة التطبيقية.",
      en: "This lecture compares growth classes; starting with the mind map builds intuition before worked examples.",
    },
    summaryParagraph: {
      ar: "توضح المحاضرة كيف نقيس كفاءة الخوارزمية عند زيادة حجم البيانات (n) دون الاعتماد على سرعة المعالج. نركّز على أسوأ حالة (Worst Case) لفهم القابلية للتوسع بين الزمن الثابت O(1)، واللوغاريتمي O(log n)، والخطي O(n)، والتربيعي O(n²).",
      en: "Explains how to measure algorithm efficiency as input size n grows independently of hardware speed, focusing on worst-case bounds from O(1) to O(n²).",
    },
    summaryPoints: [
      {
        ar: "نهمل الثوابت والحدود الأصغر ونحتفظ بالحد الأكبر نمواً فقط.",
        en: "Drop constant factors and lower-order terms; keep the dominant growth term.",
      },
      {
        ar: "البحث الثنائي O(log n) يشترط أن تكون البيانات مرتّبة مسبقاً.",
        en: "Binary search O(log n) strictly requires sorted input data.",
      },
      {
        ar: "الحلقات المتداخلة على نفس المصفوفة غالباً تؤدي إلى تعقيد O(n²).",
        en: "Nested loops over the same array typically produce O(n²) complexity.",
      },
    ],
    detailedSections: [
      {
        id: "bg-1",
        heading: { ar: "أولاً: لماذا لا يكفي قياس الوقت بالثواني؟", en: "1. Why Wall-Clock Time Isn't Enough" },
        body: {
          ar: "يختلف زمن التنفيذ بالثواني من جهاز لآخر حسب المعالج ولغة البرمجة والعمليات الأخرى المفتوحة. لذلك نعتمد على Big-O لقياس معدل نمو عدد الخطوات كلما تضاعف حجم البيانات المدخلة (n).",
          en: "Runtime in seconds fluctuates across CPUs and runtimes. Big-O abstracts hardware away to capture how operation counts grow with input size n.",
        },
        keyPoint: {
          ar: "Big-O = معدل نمو الخطوات في أسوأ حالة.",
          en: "Big-O = worst-case operation growth rate.",
        },
      },
      {
        id: "bg-2",
        heading: { ar: "ثانياً: مقارنة الفئات الأساسية", en: "2. Core Growth Classes" },
        body: {
          ar: "عند معالجة 1,000,000 عنصر: يحتاج O(1) خطوة واحدة فقط (مثل الوصول لعنصر في مصفوفة أو Hash Map)، بينما يحتاج O(log n) قرابة 20 خطوة فقط، في حين قد يتجاوز O(n²) تريليون عملية.",
          en: "For 1,000,000 items: O(1) takes 1 step, O(log n) ~20 steps, O(n) 1M steps, and O(n²) up to 1 trillion operations.",
        },
        keyPoint: {
          ar: "O(1) < O(log n) < O(n) < O(n log n) < O(n²).",
          en: "O(1) < O(log n) < O(n) < O(n log n) < O(n²).",
        },
      },
    ],
    examples: [
      {
        id: "bg-ex1",
        title: { ar: "البحث عن رقم طالب جامعي بين 50,000 سجل", en: "Searching 50,000 Student Records" },
        scenario: {
          ar: "إذا بحثنا بالاسم بطريقة خطية من أول سجل إلى آخر سجل فسنحتاج حتى 50,000 مقارنة.",
          en: "Linear scan from index 0 to 49,999 can require up to 50,000 comparisons.",
        },
        solution: {
          ar: "عند ترتيب الأرقام الجامعية واستخدام البحث الثنائي تنخفض المقارنات إلى 16 مقارنة فقط، وعند استخدام Hash Map تنخفض إلى خطوة واحدة.",
          en: "Sorting + Binary Search cuts comparisons to 16; a Hash Map brings lookup down to O(1).",
        },
        takeaway: {
          ar: "اختيار بنية البيانات المناسبة يوفر آلاف أضعاف الوقت.",
          en: "Choosing the right structure gives orders-of-magnitude speedups.",
        },
      },
    ],
    mindMap: [
      {
        id: "bg-r",
        label: { ar: "تحليل التعقيد Big-O", en: "Big-O Complexity" },
        description: { ar: "قياس كفاءة الخوارزميات مع نمو البيانات.", en: "Measures scalability as n increases." },
        tier: "root",
        x: 50,
        y: 18,
        links: ["bg-t", "bg-s"],
      },
      {
        id: "bg-t",
        label: { ar: "تعقيد الزمن", en: "Time Complexity" },
        description: { ar: "عدد العمليات المطلوبة لإنجاز الخوارزمية.", en: "Operation count relative to n." },
        tier: "branch",
        x: 26,
        y: 54,
        links: ["bg-o1", "bg-on"],
      },
      {
        id: "bg-s",
        label: { ar: "تعقيد المساحة", en: "Space Complexity" },
        description: { ar: "مقدار الذاكرة الإضافية المحجوزة أثناء التنفيذ.", en: "Extra memory consumed during execution." },
        tier: "branch",
        x: 74,
        y: 54,
        links: ["bg-on"],
      },
      {
        id: "bg-o1",
        label: { ar: "O(1) / O(log n)", en: "O(1) / O(log n)" },
        description: { ar: "الأسرع وتناسب البيانات الضخمة جداً.", en: "Ideal for very large datasets." },
        tier: "leaf",
        x: 26,
        y: 84,
        links: [],
      },
      {
        id: "bg-on",
        label: { ar: "O(n) / O(n²)", en: "O(n) / O(n²)" },
        description: { ar: "مقبولة خطياً ومكلفة جداً عند التربيع.", en: "Linear is fine; quadratic slows sharply." },
        tier: "leaf",
        x: 74,
        y: 84,
        links: [],
      },
    ],
    flashcards: [
      {
        id: "bg-f1",
        front: { ar: "ما هو التعقيد الزمني لـ 3n² + 20n + 100؟", en: "What is the Big-O of 3n² + 20n + 100?" },
        back: { ar: "O(n²) — لأننا نحذف الثوابت والحدود الأقل نمواً.", en: "O(n²) — drop constants and lower-order terms." },
        topic: { ar: "التبسيط", en: "Simplification" },
      },
      {
        id: "bg-f2",
        front: { ar: "ما الشرط الأساسي لاستخدام البحث الثنائي؟", en: "What is required for Binary Search?" },
        back: { ar: "أن تكون البيانات مرتبة تصاعدياً أو تنازلياً مسبقاً.", en: "The array must be sorted first." },
        topic: { ar: "البحث", en: "Search" },
      },
      {
        id: "bg-f3",
        front: { ar: "ما التعقيد الزمني للوصول لعنصر في مصفوفة عبر الفهرس؟", en: "What is array index access complexity?" },
        back: { ar: "O(1) زمن ثابت ومباشر.", en: "O(1) constant time." },
        topic: { ar: "هياكل البيانات", en: "Data Structures" },
      },
    ],
    quiz: [
      {
        id: "bg-q1",
        question: { ar: "أي مما يلي يُعد التعقيد الأدق للدالة T(n) = 5n + 120؟", en: "What is the Big-O of T(n) = 5n + 120?" },
        options: [
          { ar: "O(n)", en: "O(n)" },
          { ar: "O(1)", en: "O(1)" },
          { ar: "O(n²)", en: "O(n²)" },
          { ar: "O(log n)", en: "O(log n)" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "نحذف الثابت (5) والحد الثابت (120) فيبقى الحد المسيطر O(n).",
          en: "Drop the constant multiplier 5 and additive term 120 to get O(n).",
        },
      },
      {
        id: "bg-q2",
        question: { ar: "كم أقصى عدد مقارنات يحتاجه البحث الثنائي في 1,024 عنصراً مرتباً؟", en: "Max comparisons for Binary Search in 1,024 sorted items?" },
        options: [
          { ar: "10 مقارنات", en: "10" },
          { ar: "512 مقارنة", en: "512" },
          { ar: "1,024 مقارنة", en: "1,024" },
          { ar: "100 مقارنة", en: "100" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "لأن log₂(1024) = 10، حيث يتم استبعاد نصف العناصر في كل خطوة.",
          en: "log₂(1024) = 10 because half the search space is discarded each step.",
        },
      },
      {
        id: "bg-q3",
        question: { ar: "أي بنية بيانات تمنح بحثاً بمعدل O(1) باستخدام مفتاح فريد؟", en: "Which structure offers O(1) average lookup by key?" },
        options: [
          { ar: "جدول التجزئة (Hash Table)", en: "Hash Table" },
          { ar: "القائمة المرتبطة (Linked List)", en: "Linked List" },
          { ar: "البحث الخطي", en: "Linear Scan" },
          { ar: "الفرز الفقاعي", en: "Bubble Sort" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "دالة التجزئة تحسب موقع القيمة مباشرة من المفتاح.",
          en: "Hashing maps keys directly to bucket positions.",
        },
      },
    ],
  },
  {
    id: "lec-req",
    courseId: "crs-se",
    title: {
      ar: "المتطلبات الوظيفية وغير الوظيفية (SRS)",
      en: "Functional & Non-Functional Requirements",
    },
    sourceType: "PPT",
    fileName: "SE304_Lecture02_SRS.pptx",
    durationOrPages: "34 شريحة",
    analyzedAt: "2026-12-23",
    recommendedMode: "summary",
    recommendationReason: {
      ar: "الموضوع غني بالتصنيفات الواضحة؛ البدء بالملخص ثم الأمثلة العملية يرسّخ الفرق بسرعة.",
      en: "Rich in clear distinctions; start with Summary then Applied Examples.",
    },
    summaryParagraph: {
      ar: "تشرح المحاضرة الفرق الجوهري بين المتطلبات الوظيفية (ماذا يجب أن يفعل النظام) والمتطلبات غير الوظيفية (كيف يجب أن يعمل النظام من حيث الأداء والأمان وقابلية الاستخدام والتوسع).",
      en: "Distinguishes Functional Requirements (what the system must do) from Non-Functional Requirements (quality attributes like performance, security, and usability).",
    },
    summaryPoints: [
      {
        ar: "المتطلبات الوظيفية تصف خدمات النظام مثل تسجيل الدخول وإدارة المواد.",
        en: "Functional requirements describe concrete features like login and uploads.",
      },
      {
        ar: "المتطلبات غير الوظيفية تحدد الجودة مثل زمن الاستجابة وحماية البيانات.",
        en: "Non-functional requirements define quality bars like latency and security.",
      },
      {
        ar: "كل متطلب جيد يجب أن يكون محدداً وقابلاً للاختبار والقياس.",
        en: "Good requirements must be unambiguous and testable.",
      },
    ],
    detailedSections: [
      {
        id: "rq-1",
        heading: { ar: "أولاً: المتطلبات الوظيفية (Functional)", en: "1. Functional Requirements" },
        body: {
          ar: "هي السلوكيات المباشرة التي ينفذها النظام للمستخدمين (Student وAdmin) مثل رفع المحاضرات، تصحيح الاختبارات، وتطبيق نموذج Freemium.",
          en: "Explicit behaviors exposed to roles like Student and Admin, such as uploading files, grading quizzes, and enforcing Freemium access.",
        },
      },
      {
        id: "rq-2",
        heading: { ar: "ثانياً: المتطلبات غير الوظيفية (Non-Functional)", en: "2. Non-Functional Requirements" },
        body: {
          ar: "تشمل الأداء، الأمان، الخصوصية، الاعتمادية، قابلية التوسع، التوافق مع الأجهزة، سهولة الاستخدام، وقابلية الصيانة.",
          en: "Covers performance, security, privacy, reliability, scalability, compatibility, usability, and maintainability.",
        },
      },
    ],
    examples: [
      {
        id: "rq-ex1",
        title: { ar: "تمييز متطلبين لنظام تعليمي ذكي", en: "Classifying Requirements for an LMS" },
        scenario: {
          ar: "«يتيح النظام للطالب تصدير PDF للباقة المدفوعة» مقابل «يجب أن يستجيب النظام خلال أقل من ثانيتين».",
          en: "'Pro users can export PDF' vs. 'API responds in under 2 seconds.'",
        },
        solution: {
          ar: "الأولى متطلب وظيفي (صلاحية وخدمة محددة)، والثانية متطلب غير وظيفي (أداء).",
          en: "The first is Functional; the second is Non-Functional (Performance).",
        },
        takeaway: {
          ar: "اسأل دائماً: هل أصف خدمةً أم جودةَ أداء؟",
          en: "Always ask: am I describing a feature or a quality attribute?",
        },
      },
    ],
    mindMap: [
      {
        id: "rq-r",
        label: { ar: "متطلبات النظام (SRS)", en: "System Requirements" },
        description: { ar: "أساس بناء واختبار أي برمجية.", en: "Foundation for building and verifying software." },
        tier: "root",
        x: 50,
        y: 18,
        links: ["rq-f", "rq-nf"],
      },
      {
        id: "rq-f",
        label: { ar: "المتطلبات الوظيفية", en: "Functional" },
        description: { ar: "ماذا يفعل النظام؟ (المهام والخدمات).", en: "What the system does." },
        tier: "branch",
        x: 26,
        y: 56,
        links: [],
      },
      {
        id: "rq-nf",
        label: { ar: "غير الوظيفية", en: "Non-Functional" },
        description: { ar: "كيف يعمل؟ (أداء، أمان، توافق).", en: "How well the system performs." },
        tier: "branch",
        x: 74,
        y: 56,
        links: [],
      },
    ],
    flashcards: [
      {
        id: "rq-f1",
        front: { ar: "ما تصنيف «تشفير كلمات المرور»؟", en: "How is 'encrypt passwords' classified?" },
        back: { ar: "متطلب غير وظيفي (الأمان).", en: "Non-functional requirement (Security)." },
        topic: { ar: "الأمان", en: "Security" },
      },
      {
        id: "rq-f2",
        front: { ar: "ما تصنيف «رفع محاضرة بصيغة PDF»؟", en: "How is 'upload PDF lecture' classified?" },
        back: { ar: "متطلب وظيفي.", en: "Functional requirement." },
        topic: { ar: "الوظائف", en: "Features" },
      },
    ],
    quiz: [
      {
        id: "rq-q1",
        question: { ar: "أي مما يلي يُعد متطلباً غير وظيفي؟", en: "Which of the following is a non-functional requirement?" },
        options: [
          { ar: "تحمّل النظام 1,000 مستخدم متزامن", en: "Support 1,000 concurrent users" },
          { ar: "إضافة مادة دراسية جديدة", en: "Add a new course" },
          { ar: "تصحيح الاختبار التفاعلي", en: "Grade an interactive quiz" },
          { ar: "عرض قائمة البطاقات التعليمية", en: "Display flashcards" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "تحمّل عدد المستخدمين يرتبط بقابلية التوسع والأداء.",
          en: "Concurrency targets measure scalability and performance.",
        },
      },
      {
        id: "rq-q2",
        question: { ar: "ما الخاصية الأهم لكتابة متطلب هندسي جيد؟", en: "What makes a requirement well-written?" },
        options: [
          { ar: "أن يكون واضحاً وقابلاً للقياس والاختبار", en: "Clear, measurable, and testable" },
          { ar: "أن يكون طويلاً وغامضاً", en: "Long and vague" },
          { ar: "أن يُكتب بدون تحديد المستخدم", en: "Omits user roles" },
          { ar: "أن يعتمد على التخمين", en: "Relies on guesswork" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "قابلية الاختبار تضمن التحقق من تنفيذ المتطلب بدقة.",
          en: "Testability ensures teams can verify completion objectively.",
        },
      },
    ],
  },
  {
    id: "lec-norm",
    courseId: "crs-db",
    title: {
      ar: "تطبيع قواعد البيانات (1NF / 2NF / 3NF)",
      en: "Database Normalization (1NF–3NF)",
    },
    sourceType: "VIDEO",
    fileName: "IS212_Normalization.mp4",
    durationOrPages: "38 دقيقة",
    analyzedAt: "2026-12-22",
    recommendedMode: "examples",
    recommendationReason: {
      ar: "أفضل طريقة لإتقان التطبيع هي تتبّع جدول حقيقي خطوة بخطوة في قسم الأمثلة التطبيقية.",
      en: "Best mastered by walking through real table splits in Applied Examples.",
    },
    summaryParagraph: {
      ar: "التطبيع عملية منظمة لتقسيم الجداول بهدف إزالة التكرار ومنع شذوذ الإضافة والتعديل والحذف عبر ثلاث مراحل أساسية: 1NF و2NF و3NF.",
      en: "Normalization structures relational tables to eliminate redundancy and insert/update/delete anomalies across 1NF, 2NF, and 3NF.",
    },
    summaryPoints: [
      { ar: "1NF: قيم ذرية في كل خلية بدون قوائم مدمجة.", en: "1NF: atomic cell values with no repeating groups." },
      { ar: "2NF: إزالة الاعتماد الجزئي على المفتاح المركب.", en: "2NF: remove partial dependencies on composite keys." },
      { ar: "3NF: إزالة الاعتماد المتعدي بين الأعمدة غير المفتاحية.", en: "3NF: remove transitive dependencies." },
    ],
    detailedSections: [
      {
        id: "nm-1",
        heading: { ar: "لماذا نحتاج التطبيع؟", en: "Why Normalize?" },
        body: {
          ar: "تخيل جدولاً واحداً يكرر اسم الدكتور وإيميله مع كل طالب وكل محاضرة؛ أي تعديل بسيط يضطرك لتحديث مئات الصفوف مما يسبب تناقض البيانات.",
          en: "Repeating instructor emails in every enrollment row causes inconsistencies whenever one record changes.",
        },
      },
    ],
    examples: [
      {
        id: "nm-ex1",
        title: { ar: "فصل جدول الطلاب والمواد والتسجيل", en: "Splitting Students, Courses & Enrollments" },
        scenario: {
          ar: "عمود «المواد» كان يحتوي نصاً: CS201, SE304 داخل خلية واحدة.",
          en: "A single cell stored 'CS201, SE304' as comma-separated text.",
        },
        solution: {
          ar: "تحويلها إلى 3 جداول مرتبطة بمفاتيح أجنبية (Students, Courses, Enrollments) لتحقيق 3NF.",
          en: "Decompose into Students, Courses, and Enrollments linked by foreign keys.",
        },
        takeaway: {
          ar: "كل حقيقة تُخزّن في مكان واحد فقط.",
          en: "Store every fact in one authoritative place.",
        },
      },
    ],
    mindMap: [
      {
        id: "nm-r",
        label: { ar: "التطبيع (Normalization)", en: "Normalization" },
        description: { ar: "تقليل التكرار وحماية سلامة البيانات.", en: "Reduces redundancy and protects integrity." },
        tier: "root",
        x: 50,
        y: 18,
        links: ["nm-1n", "nm-2n", "nm-3n"],
      },
      {
        id: "nm-1n",
        label: { ar: "1NF قيم ذرية", en: "1NF Atomic" },
        description: { ar: "قيمة واحدة فقط في كل خلية.", en: "One value per cell." },
        tier: "branch",
        x: 20,
        y: 62,
        links: [],
      },
      {
        id: "nm-2n",
        label: { ar: "2NF لا اعتماد جزئي", en: "2NF Full Key" },
        description: { ar: "كل عمود يعتمد على المفتاح الكامل.", en: "No partial dependency." },
        tier: "branch",
        x: 50,
        y: 62,
        links: [],
      },
      {
        id: "nm-3n",
        label: { ar: "3NF لا اعتماد متعدي", en: "3NF Direct" },
        description: { ar: "الأعمدة غير المفتاحية مستقلة عن بعضها.", en: "No transitive dependency." },
        tier: "branch",
        x: 80,
        y: 62,
        links: [],
      },
    ],
    flashcards: [
      {
        id: "nm-f1",
        front: { ar: "ما الذي يمنعه الشكل الثالث 3NF؟", en: "What does 3NF eliminate?" },
        back: { ar: "الاعتماد المتعدي (Transitive Dependency).", en: "Transitive dependencies." },
        topic: { ar: "3NF", en: "3NF" },
      },
    ],
    quiz: [
      {
        id: "nm-q1",
        question: { ar: "خلية تحتوي على رقمين هاتف مفصولين بفاصلة تخالف أي مرحلة؟", en: "Two phone numbers in one cell violates which form?" },
        options: [
          { ar: "الشكل الأول 1NF", en: "1NF" },
          { ar: "الشكل الثاني 2NF", en: "2NF" },
          { ar: "الشكل الثالث 3NF", en: "3NF" },
          { ar: "لا تخالف أي مرحلة", en: "None" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "الشكل الأول 1NF يشترط وجود قيمة ذرية واحدة فقط في كل خلية.",
          en: "1NF requires atomic, single-valued cells.",
        },
      },
    ],
  },
];

export const SEED_USERS: UserAccount[] = [
  {
    id: "usr-student-1",
    name: "عبدالله القحطاني",
    email: "student@academia.edu.sa",
    role: "student",
    plan: "free",
    major: "علوم الحاسب",
    academicLevel: "المستوى السادس",
    status: "active",
    aiUsedToday: 1,
    joinedAt: "2026-10-12",
  },
  {
    id: "usr-student-2",
    name: "سارة المنصور",
    email: "sara.m@academia.edu.sa",
    role: "student",
    plan: "pro",
    major: "هندسة البرمجيات",
    academicLevel: "المستوى السابع",
    status: "active",
    aiUsedToday: 14,
    joinedAt: "2026-09-20",
  },
  {
    id: "usr-student-3",
    name: "محمد الدوسري",
    email: "m.dosari@academia.edu.sa",
    role: "student",
    plan: "pro",
    major: "نظم المعلومات",
    academicLevel: "المستوى الخامس",
    status: "active",
    aiUsedToday: 9,
    joinedAt: "2026-11-04",
  },
  {
    id: "usr-admin-1",
    name: "يوسف فاهم (Admin)",
    email: "admin@academia.edu.sa",
    role: "admin",
    plan: "pro",
    major: "إدارة النظام",
    academicLevel: "مشرف",
    status: "active",
    aiUsedToday: 2,
    joinedAt: "2026-08-01",
  },
];

export const SEED_PAYMENTS: PaymentRecord[] = [
  {
    id: "PAY-1042",
    userId: "usr-student-2",
    userName: "سارة المنصور",
    planName: "Pro — شهري",
    amountSar: 29,
    method: "Apple Pay",
    status: "paid",
    date: "2026-12-20",
  },
  {
    id: "PAY-1041",
    userId: "usr-student-3",
    userName: "محمد الدوسري",
    planName: "Pro — شهري",
    amountSar: 29,
    method: "Mada",
    status: "paid",
    date: "2026-12-18",
  },
];
