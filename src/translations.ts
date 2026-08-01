export const translations: Record<string, any> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      portfolio: 'Portfolio',
      services: 'Services',
      blog: 'Blog',
      contact: 'Contact',
    },
    hero: {
      scrollDown: 'Scroll Down',
      initiative: 'Legal Tech Initiative',
      title1: 'Tech4law Club',
      title2: 'Bridging Law & Tech',
      description: 'A digital space created by Belkacem Hireche to connect legal knowledge with modern technology and guide students in their legal journey.',
      explore: 'Explore Platform',
      learnMore: 'Learn More',
    },
    about: {
      sectionTitle: 'About Me',
      title: 'Law Student & Legal Tech Enthusiast',
      p1: 'My name is Belkacem Hireche, a law student based in Djelfa, Algeria.',
      p2: 'I am passionate about the intersection between law and technology (Legal Tech), and I aim to make legal knowledge more accessible, practical, and engaging for students and beginners.',
      p3: 'Through Tech4law, I share projects, resources, and insights that help others understand law in a modern and simplified way.',
      quote: '"Making law accessible through technology."',
      visionTitle: 'My Vision',
      visionDesc: 'To bridge the gap between legal education and technology in the Arab world.',
      missionTitle: 'My Mission',
      missionDesc: 'Simplifying complex legal concepts through innovative digital solutions.',
    },
    portfolio: {
      sectionTitle: 'Portfolio',
      title: 'Featured Projects',
      description: 'Discover the digital platforms and initiatives I\'ve built to transform legal education and professional workflows.',
      visit: 'Visit Project',
      featuresTitle: 'Key Features:',
      projects: [
        {
          id: 'dz-law-hub',
          badge: 'Legal Tech Platform',
          name: 'DZ Law Hub',
          desc: 'A digital platform that helps students and beginners learn law through curated and structured resources. Designed with user experience in mind to make legal studies less intimidating and highly engaging.',
          features: [
            'Simplified legal explanations',
            'Structured learning paths',
            'Organized resources for law students'
          ],
          link: 'https://tech4law-mp8t.vercel.app/#',
          image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=1000'
        },
        {
          id: 'lawyer-app',
          badge: 'Lawyers Application',
          name: 'Lawyer App',
          desc: 'A smart web application designed specifically for lawyers to efficiently organize legal consultations, track file records, and manage case tasks smoothly in a digital format.',
          features: [
            'Consultation and client management',
            'Task organization for cases',
            'Modern user-friendly legal workspace'
          ],
          link: 'https://lawyerapp-my9n.vercel.app/',
          image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000'
        }
      ]
    },
    services: {
      sectionTitle: 'Testimonials',
      title1: 'What People Say About',
      title2: 'Tech4law',
      reviews: [
        { name: 'Ahmed K.', role: 'Law Student', content: 'Tech4law has completely transformed how I study. The simplified explanations make complex legal concepts so much easier to grasp.' },
        { name: 'Sarah M.', role: 'Legal Tech Enthusiast', content: 'Belkacem\'s vision for bridging law and technology is exactly what the Arab world needs right now. Brilliant initiative!' },
        { name: 'Youssef R.', role: 'Junior Lawyer', content: 'The resources provided here are invaluable. It\'s a great starting point for anyone looking to understand the modern legal landscape.' },
        { name: 'Fatima Z.', role: 'Law Graduate', content: 'I wish I had this platform when I started my degree. The intersection of law and tech is explained beautifully.' },
        { name: 'Omar B.', role: 'Tech Developer', content: 'As a developer looking to enter the legal tech space, this hub provided me with the perfect foundational knowledge.' },
        { name: 'Leila H.', role: 'Student', content: 'The guidance offered is practical and easy to follow. Highly recommend to any law student feeling overwhelmed.' },
      ]
    },
    faq: {
      sectionTitle: 'Frequently Asked Questions',
      title: 'Got Questions? We Have Answers',
      description: 'Find answers to common questions about the Tech4law club, our platforms, and how we empower students and practitioners.',
      items: [
        {
          question: 'What is the Tech4law Club?',
          answer: 'Tech4law is a digital initiative and student space founded by Belkacem Hireche. It aims to bridge the gap between traditional legal education and modern advancements in Legal Tech, particularly in Algeria and the Arab world.'
        },
        {
          question: 'Who can benefit from this platform?',
          answer: 'Our platforms are designed for law students seeking to simplify complex curricula, junior attorneys transitioning to digital practices, and technology enthusiasts interested in building legal automation tools.'
        },
        {
          question: 'What is the "DZ Law Hub" project?',
          answer: 'DZ Law Hub is a dedicated digital study environment created under the Tech4law banner. It provides legal educational resources, simplified law articles, and guidance in a clean, interactive user experience.'
        },
        {
          question: 'How does the "Lawyer App" benefit legal practitioners?',
          answer: 'The Lawyer App serves as a digital organizer and workspace for lawyers. It allows them to record and track client cases, organize task timelines, and handle legal inquiries in a secure, intuitive digital format.'
        },
        {
          question: 'Is access to these platforms free?',
          answer: 'Yes! All core educational tools, guides, and portals created under Tech4law are open and free to use, supporting our mission of making legal knowledge universally accessible.'
        }
      ]
    },
    blog: {
      comingSoon: 'Coming Soon',
      title: 'Tech4law Blog',
      description: 'A dedicated space for deep dives into legal concepts, case studies, and the latest trends in Legal Tech. Stay tuned for insightful content designed to educate and inspire.',
      t1: 'Legal Articles',
      t2: 'Case Analysis',
      t3: 'Concept Explanations',
      t4: 'Legal Tech Insights',
      subscribe: 'Subscribe',
      subscribeDesc: 'Be the first to read new articles.',
    },
    contact: {
      sectionTitle: 'Get in Touch',
      description: 'Feel free to connect with me for collaborations, legal tech discussions, or just to say hello.',
      location: 'Location',
      locationValue: 'Djelfa, Algeria',
      social: 'Connect on Social Media',
      formTitle: 'Send a Message',
      name: 'Name',
      namePlaceholder: 'John Doe',
      email: 'Email',
      emailPlaceholder: 'john@example.com',
      message: 'Message',
      messagePlaceholder: 'How can I help you?',
      send: 'Send Message',
    },
    footer: {
      quote: '"Making law accessible through technology."',
      copyright: 'Tech4law Club © 2026 Created by Belkacem Hireche. All rights reserved.',
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من أنا',
      portfolio: 'أعمالي',
      services: 'الخدمات',
      blog: 'المدونة',
      contact: 'اتصل بي',
    },
    hero: {
      scrollDown: 'انزل للأسفل',
      initiative: 'مبادرة التقنية القانونية',
      title1: 'نادي Tech4law',
      title2: 'جسر بين القانون والتقنية',
      description: 'مساحة رقمية أنشأها بلقاسم حيرش لربط المعرفة القانونية بالتكنولوجيا الحديثة وتوجيه الطلاب في رحلتهم القانونية.',
      explore: 'استكشف المنصة',
      learnMore: 'اعرف المزيد',
    },
    about: {
      sectionTitle: 'من أنا',
      title: 'طالب حقوق ومهتم بالتقنية القانونية',
      p1: 'اسمي بلقاسم حيرش، طالب حقوق من الجلفة، الجزائر.',
      p2: 'أنا شغوف بالتقاطع بين القانون والتكنولوجيا (Legal Tech)، وأهدف إلى جعل المعرفة القانونية أكثر سهولة وعملية وجاذبية للطلاب والمبتدئين.',
      p3: 'من خلال Tech4law، أشارك المشاريع والموارد والرؤى التي تساعد الآخرين على فهم القانون بطريقة حديثة ومبسطة.',
      quote: '"جعل القانون في متناول الجميع من خلال التكنولوجيا."',
      visionTitle: 'رؤيتي',
      visionDesc: 'سد الفجوة بين التعليم القانوني والتكنولوجيا في العالم العربي.',
      missionTitle: 'مهمتي',
      missionDesc: 'تبسيط المفاهيم القانونية المعقدة من خلال حلول رقمية مبتكرة.',
    },
    portfolio: {
      sectionTitle: 'أعمالي',
      title: 'مشاريع مميزة',
      description: 'اكتشف المنصات والمبادرات الرقمية التي بنيتها لتحويل التعليم القانوني والعمل المهني.',
      visit: 'زيارة المشروع',
      featuresTitle: 'الميزات الرئيسية:',
      projects: [
        {
          id: 'dz-law-hub',
          badge: 'منصة تقنية قانونية للطلبة',
          name: 'DZ Law Hub',
          desc: 'منصة رقمية متكاملة تساعد الطلاب والمبتدئين على دراسة وفهم القانون من خلال موارد تعليمية منظمة ومنسقة ومبسطة للغاية ومصممة بعناية.',
          features: [
            'شروحات قانونية مبسطة وسلسة',
            'توجيه وإرشاد تعليمي متكامل',
            'موارد ومراجع قانونية منظمة وبسيطة'
          ],
          link: 'https://tech4law-mp8t.vercel.app/#',
          image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=1000'
        },
        {
          id: 'lawyer-app',
          badge: 'منصة ذكية للمحامين',
          name: 'تطبيق المحامي (Lawyer App)',
          desc: 'تطبيق ويب ذكي مصمم خصيصاً للمحامين لتنظيم استشاراتهم القانونية، وإدارة المهام اليومية، ومتابعة القضايا والملفات بسعة وسلاسة مطلقة.',
          features: [
            'إدارة وتنظيم الاستشارات القانونية والعملاء',
            'تنظيم المهام والملفات وتتبع القضايا',
            'مساحة عمل رقمية عصرية مخصصة للمحامين'
          ],
          link: 'https://lawyerapp-my9n.vercel.app/',
          image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000'
        }
      ]
    },
    services: {
      sectionTitle: 'آراء العملاء',
      title1: 'ماذا يقول الناس عن',
      title2: 'Tech4law',
      reviews: [
        { name: 'أحمد ك.', role: 'طالب حقوق', content: 'لقد غير Tech4law طريقة دراستي تمامًا. التفسيرات المبسطة تجعل المفاهيم القانونية المعقدة أسهل بكثير في الفهم.' },
        { name: 'سارة م.', role: 'مهتمة بالتقنية القانونية', content: 'رؤية بلقاسم لربط القانون والتكنولوجيا هي بالضبط ما يحتاجه العالم العربي الآن. مبادرة رائعة!' },
        { name: 'يوسف ر.', role: 'محام مبتدئ', content: 'الموارد المقدمة هنا لا تقدر بثمن. إنها نقطة انطلاق رائعة لأي شخص يتطلع إلى فهم المشهد القانوني الحديث.' },
        { name: 'فاطمة ز.', role: 'خريجة حقوق', content: 'أتمنى لو كان لدي هذه المنصة عندما بدأت دراستي. يتم شرح التقاطع بين القانون والتكنولوجيا بشكل جميل.' },
        { name: 'عمر ب.', role: 'مطور تقني', content: 'بصفتي مطورًا يتطلع إلى دخول مجال التقنية القانونية، وفر لي هذا المركز المعرفة الأساسية المثالية.' },
        { name: 'ليلى هـ.', role: 'طالبة', content: 'التوجيه المقدم عملي وسهل المتابعة. أوصي به بشدة لأي طالب حقوق يشعر بالإرهاق.' },
      ]
    },
    faq: {
      sectionTitle: 'الأسئلة الشائعة',
      title: 'لديك استفسارات؟ لدينا الإجابات',
      description: 'تعرف على إجابات الأسئلة الأكثر شيوعاً حول مبادرة ونادي Tech4law والمنصات التابعة لها لمساعدة الطلبة والمحترفين.',
      items: [
        {
          question: 'ما هو نادي ومبادرة Tech4law؟',
          answer: 'مبادرة ونادي Tech4law هو فضاء ونادي رقمي ابتكره بلقاسم حيرش يهدف إلى ردم الفجوة بين الدراسات والتعليم القانوني الكلاسيكي والتكنولوجيا الحديثة (Legal Tech) وتسهيل وصول المعرفة وتناقلها رقمياً.'
        },
        {
          question: 'من يمكنه الاستفادة من المنصة والمشاركة؟',
          answer: 'المنصة موجهة بالدرجة الأولى لطلبة الحقوق الباحثين عن تبسيط المناهج، والمحامين الجدد الراغبين في رقمنة أعمالهم بمرونة، وأيضاً المهتمين بالابتكارات التقنية في بيئة القانون.'
        },
        {
          question: 'ما هو مشروع "DZ Law Hub" المتاح بالمنصة؟',
          answer: 'بوابة DZ Law Hub هي مساحة تعليمية متكاملة تابعة للمبادرة، توفر مسارات تعليمية منظمة وشروحات مبسطة ومراجع قانونية منسقة بأسلوب يبتعد عن التعقيد ويجذب الدارسين.'
        },
        {
          question: 'كيف يفيد "تطبيق المحامي (Lawyer App)" الممارسين المهنيين؟',
          answer: 'هو بيئة عمل رقمية ذكية تتيح للمحامين تنظيم ملفات قضايا موكليهم، وجدولة وتتبع المهام اليومية، وإدارة وتوثيق الاستشارات والبيانات بنظم رقمية غاية في السهولة والتكامل.'
        },
        {
          question: 'هل المبادرة والمشاريع المطروحة مجانية الاستخدام؟',
          answer: 'نعم بالتأكيد! كافة شروحات وخدمات وقنوات التعلم الأساسية تتوفر مجاناً ومفتوحة للجميع دعماً لركائز نشر ثقافة القانون وتبسيط دراسته بأحدث الأطر العصرية.'
        }
      ]
    },
    blog: {
      comingSoon: 'قريباً',
      title: 'مدونة Tech4law',
      description: 'مساحة مخصصة للتعمق في المفاهيم القانونية ودراسات الحالة وأحدث الاتجاهات في التقنية القانونية. ترقبوا محتوى ثاقبًا مصممًا للتثقيف والإلهام.',
      t1: 'مقالات قانونية',
      t2: 'تحليل القضايا',
      t3: 'شرح المفاهيم',
      t4: 'رؤى التقنية القانونية',
      subscribe: 'اشترك',
      subscribeDesc: 'كن أول من يقرأ المقالات الجديدة.',
    },
    contact: {
      sectionTitle: 'تواصل معي',
      description: 'لا تتردد في التواصل معي للتعاون أو مناقشات التقنية القانونية أو لمجرد إلقاء التحية.',
      location: 'الموقع',
      locationValue: 'الجلفة، الجزائر',
      social: 'تواصل على وسائل التواصل الاجتماعي',
      formTitle: 'أرسل رسالة',
      name: 'الاسم',
      namePlaceholder: 'فلان الفلاني',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'flan@example.com',
      message: 'الرسالة',
      messagePlaceholder: 'كيف يمكنني مساعدتك؟',
      send: 'إرسال الرسالة',
    },
    footer: {
      quote: '"جعل القانون في متناول الجميع من خلال التكنولوجيا."',
      copyright: 'نادي Tech4law © 2026 تم إنشاؤه بواسطة بلقاسم حيرش. جميع الحقوق محفوظة.',
    }
  }
};
