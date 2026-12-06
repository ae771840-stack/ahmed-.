// Edit this file to update sample courses, announcements, and learning resources.
window.STUDY_DATA = {
  courses: [
    { id: "programming-1", semester: 1, code: "CS 101", name: "مقدمة في البرمجة", icon: "</>", color: "cyan", description: "تعرّف إلى التفكير الحاسوبي، أساسيات الخوارزميات، والمتغيرات والتحكم والتكرار باستخدام لغة برمجة مناسبة لمقررك.", topics: ["أساسيات البرمجة", "الخوارزميات", "التطبيق العملي"] },
    { id: "math-1", semester: 1, code: "MATH 101", name: "رياضيات 1", icon: "∑", color: "violet", description: "مراجعة المفاهيم الرياضية الأساسية والدوال والمصفوفات والموضوعات التي تدعم دراستك للحوسبة.", topics: ["الدوال والمعادلات", "المصفوفات", "التطبيقات"] },
    { id: "discrete-math", semester: 1, code: "CS 103", name: "رياضيات منفصلة", icon: "◇", color: "blue", description: "مدخل إلى المنطق والمجموعات والعلاقات والعدّ، وهي أدوات رياضية أساسية لعلوم الحاسب.", topics: ["المنطق", "المجموعات والعلاقات", "مبادئ العدّ"] },
    { id: "it-fundamentals", semester: 1, code: "IT 101", name: "أساسيات تكنولوجيا المعلومات", icon: "⌘", color: "orange", description: "افهم مكونات الحاسوب، أنظمة التشغيل، الشبكات، والمفاهيم الأساسية لتقنية المعلومات.", topics: ["مكونات الحاسوب", "أنظمة التشغيل", "مبادئ الشبكات"] },
    { id: "electronics", semester: 1, code: "ECE 101", name: "مبادئ الإلكترونيات", icon: "⌁", color: "pink", description: "تعرّف إلى المبادئ الأولية للدوائر الكهربائية والعناصر الإلكترونية والقياسات الأساسية.", topics: ["الدوائر الكهربائية", "العناصر الإلكترونية", "القياسات"] },
    { id: "programming-2", semester: 2, code: "CS 102", name: "برمجة 2 وهياكل البيانات", icon: "{ }", color: "cyan", description: "طوّر مهاراتك البرمجية وتعرّف إلى هياكل البيانات الأساسية وطرق تنظيم المعلومات.", topics: ["الدوال والمصفوفات", "هياكل البيانات", "حل المشكلات"] },
    { id: "math-2", semester: 2, code: "MATH 102", name: "رياضيات 2", icon: "π", color: "violet", description: "تابع بناء أساسك الرياضي من خلال موضوعات المقرر وتطبيقاتها في الحوسبة.", topics: ["التفاضل والتكامل", "المتتاليات", "التطبيقات"] },
    { id: "digital-logic", semester: 2, code: "CS 104", name: "المنطق الرقمي", icon: "▦", color: "blue", description: "ادرس الأنظمة العددية والجبر البولياني والبوابات المنطقية والدوائر الرقمية.", topics: ["الأنظمة العددية", "الجبر البولياني", "الدوائر المنطقية"] },
    { id: "statistics", semester: 2, code: "STAT 101", name: "مبادئ الإحصاء", icon: "▥", color: "orange", description: "اكتسب أساسيات تنظيم البيانات ووصفها وفهم الاحتمالات والاستدلال الإحصائي.", topics: ["الإحصاء الوصفي", "الاحتمالات", "تحليل البيانات"] },
    { id: "communication", semester: 2, code: "IT 102", name: "مهارات التواصل والعمل الجماعي", icon: "↗", color: "pink", description: "طوّر مهارات العرض والتواصل والعمل الجماعي الضرورية للمشروعات والدراسة الجامعية.", topics: ["التواصل الفعّال", "العروض التقديمية", "العمل الجماعي"] }
  ],
  announcements: [
    { tag: "تنظيم", date: "ابدأ من هنا", title: "تأكّد من خطتك الدراسية الرسمية", text: "قد تختلف أسماء المقررات وعدد الساعات بين الجامعات. راجع دليل الطالب أو المرشد الأكاديمي قبل اعتماد خطتك.", icon: "✦", tone: "mint" },
    { tag: "نصيحة الأسبوع", date: "للمذاكرة", title: "راجع محاضرتك في نفس اليوم", text: "مراجعة قصيرة بعد المحاضرة تساعدك على تثبيت المفاهيم وتكشف النقاط التي تحتاج إلى سؤال عنها.", icon: "◷", tone: "blue" },
    { tag: "تذكير", date: "للتدريب", title: "خصص وقتاً منتظماً لحل المسائل", text: "ابدأ بمسائل سهلة، واكتب محاولاتك بنفسك قبل البحث عن الحل. الاستمرارية أهم من عدد المسائل.", icon: "⌘", tone: "violet" }
  ],
  resources: [
    { title: "Codeforces", detail: "مسائل ومسابقات برمجية", url: "https://codeforces.com/" },
    { title: "LeetCode", detail: "تدريب على حل المشكلات", url: "https://leetcode.com/" },
    { title: "freeCodeCamp", detail: "دروس تفاعلية مجانية", url: "https://www.freecodecamp.org/learn/" },
    { title: "CS50", detail: "مدخل إلى علوم الحاسب", url: "https://cs50.harvard.edu/x/" }
  ],
  gradePoints: [
    { label: "A", points: 4.0 }, { label: "A−", points: 3.7 },
    { label: "B+", points: 3.3 }, { label: "B", points: 3.0 },
    { label: "B−", points: 2.7 }, { label: "C+", points: 2.3 },
    { label: "C", points: 2.0 }, { label: "C−", points: 1.7 },
    { label: "D+", points: 1.3 }, { label: "D", points: 1.0 },
    { label: "F", points: 0.0 }
  ]
};
