/* ============================================================
   كل محتوى الموقع هنا. عدّلي هذا الملف فقط لإضافة مشروع أو شهادة.
   كل نص له نسختان:  {ar:'عربي', en:'English'}
   ============================================================ */
const t = (ar, en) => ({ ar, en });
const SOLO = [t('ريماس الربيعي', 'Remas Alroubie')];

window.PROJECTS = [
  { id: 'consulting', kind: 'group', year: '2026', bg: '#1f3d2b', ink: '#f3efe2', hi: '#e3c27a', img: 'images/projects/consulting.webp',
    title: t('مسابقة أرامكو للاستشارات 2026', 'Aramco Consulting Championship 2026'),
    type: t('الاستشارات الإدارية', 'Business consulting'),
    short: t('هل تستحق شركة لتأجير الشاحنات الكهربائية الاستثمار، وبأي شروط؟', 'Is an electric freight leasing company worth investing in, and on what terms?'),
    about: t('Charging the Long Haul: دراسة استثمارية في تأجير الشاحنات الكهربائية.', 'Charging the Long Haul: an investment case in electric freight leasing.'),
    mine: t('شاركت مع فريق CC-0785 في تقدير حجم السوق والتحليل المالي والتقييم والتوصيات الاستراتيجية.', 'Collaborated with team CC-0785 on market sizing, financial analysis, valuation and strategic recommendations.'),
    result: t('أوصلتنا التوصية إلى أفضل 10٪ في المسابقة، وشهادة تكريم في 15 ديسمبر 2026.', 'The recommendation took us to the top 10% of the competition, with a Certificate of Honor on 15 December 2026.'),
    note: t('هذه تقديرات دراسة الحالة وليست بيانات سوق فعلية.', 'These are competition case estimates, not actual market figures.'),
    team: [t('ريماس الربيعي', 'Remas Alroubie'), t('ريوف الثبيتي', 'Ryuf Al-Thubaiti'), t('ريوف الزهراني', 'Ryuf Alzahrani'), t('طيف الغامدي', 'Taif Alghamdi'), t('في الزهراني', 'Fai Alzahrani')],
    tools: ['Excel', 'Market sizing', 'Valuation', 'Business analysis'],
    links: [['docs/consulting-presentation.pdf', t('العرض التقديمي', 'Presentation'), 'PDF · 0.4 MB'], ['docs/consulting-analysis.xlsx', t('ملف تحليل Excel', 'Excel analysis'), 'XLSX · 0.2 MB']] },

  { id: 'waste', kind: 'group', year: '2026', bg: '#17302d', ink: '#eef3ea', hi: '#e0a84e', img: 'images/projects/waste.webp',
    title: t('تصنيف صور النفايات المنزلية', 'Household Waste Image Classification'),
    type: t('نمذجة البيانات', 'Data modeling'),
    short: t('ثلاثة نماذج تتنافس على تمييز 12 نوعًا من النفايات.', 'Three models compete to recognise 12 types of waste.'),
    about: t('مشروع رؤية حاسوبية يقارن CNN وMobileNetV2 وSVM لتصنيف النفايات إلى 12 فئة.', 'A computer vision project comparing CNN, MobileNetV2 and SVM on 12 waste categories.'),
    mine: t('ساهمت في معالجة الصور وإزالة التكرار والتطبيع والتقسيم الطبقي. واستخدم الفريق التقسيم نفسه لمقارنة النماذج.', 'Contributed to image preprocessing, duplicate removal, normalization and stratified splitting. The same split was used to compare the models.'),
    result: t('فاز MobileNetV2 بدقة 94.24% وMacro F1 يساوي 0.91. وتفوّق SVM البسيط على شبكة CNN الصغيرة: الأعمق ليس الأفضل دائمًا.', 'MobileNetV2 won with 94.24% accuracy and a macro F1 of 0.91. The simple SVM beat our small CNN: deeper is not always better.'),
    team: [t('داليا خالد السحار', 'Dalia Khalid Alsahar'), t('ريماس عبدالهادي الربيعي', 'Rimas Abdulhadi Alrabiei'), t('ريوف علي الزهراني', 'Ryuf Ali Alzahrani'), t('شوق ناصر البقمي', 'Shouq Nasser Albaqami')],
    tools: ['Python', 'CNN', 'MobileNetV2', 'SVM', 'Google Colab'],
    links: [['docs/waste-presentation.pdf', t('العرض التقديمي', 'Presentation'), 'PDF · 0.5 MB'], ['docs/waste-code.pdf', t('الأكواد', 'Code'), 'PDF · 3.2 MB'], ['docs/waste-report.docx', t('التقرير', 'Report'), 'DOCX · 7.2 MB']] },

  { id: 'laqeetah', kind: 'group', year: '2026', bg: '#041e49', ink: '#ffffff', hi: '#ff6a3d', img: 'images/projects/laqeetah.webp',
    title: t('لقيته', 'Laqeetah'),
    type: t('هاكاثون علم لضيوف الرحمن', 'Elm Hackathon for the Guests of Allah'),
    short: t('خدمة تعيد مفقودات ضيوف الرحمن إليهم بلغتهم.', 'A service that returns pilgrims’ lost belongings, in their own language.'),
    about: t('حقيبة تضيع في الزحام، وصاحبها لا يتحدث العربية. كيف تعود إليه قبل أن يسافر؟', 'A bag goes missing in the crowd, and its owner doesn’t speak Arabic. How does it get back before they fly home?'),
    mine: t('بنيت النموذج الأولي ولوحة المؤشرات، وشاركت في العرض.', 'I built the prototype and the indicators dashboard, and took part in the presentation.'),
    result: t('نموذج أولي يعمل بثماني لغات، فيه ثلاث واجهات: للضيف، ولموظف المفقودات، ولمسؤول الحملة.', 'A working prototype in eight languages, with three interfaces: for the pilgrim, the lost-and-found officer, and the campaign manager.'),
    note: t('تصوّر مفاهيمي لدمج الخدمة داخل تطبيق نسك، وليس التطبيق الرسمي. البيانات في الشاشات تجريبية.', 'A concept for integrating the service into the Nusuk app, not the official app. Data on the screens is sample data.'),
    shots: [['images/projects/laqeetah-app.webp', t('واجهة الضيف', 'The pilgrim’s view')], ['images/projects/laqeetah-staff.webp', t('لوحة موظف المفقودات', 'The officer’s dashboard')]],
    team: [t('ريوف خالد الثبيتي', 'Ryuf Khalid Al-Thubaiti'), t('طيف علي الغامدي', 'Taif Ali Alghamdi'), t('ريفال عايض عسيري', 'Rifal Ayed Asiri'), t('ريماس عبدالهادي الربيعي', 'Remas Abdulhadi Alroubie')],
    tools: ['HTML', 'CSS', 'JavaScript', 'Prototyping'], links: [] },

  { id: 'tourism', kind: 'group', year: '2026', bg: '#d9e6f2', ink: '#14263c', hi: '#2f5f97', img: 'images/projects/tourism.webp',
    title: t('السياحة المحلية السعودية', 'Saudi Domestic Tourism'),
    type: t('تصوير البيانات', 'Data visualization'),
    short: t('إلى أين يسافر السعوديون داخل بلدهم، ولماذا؟', 'Where do people travel inside Saudi Arabia, and why?'),
    about: t('تصوير تفاعلي لأنماط السياحة المحلية في السعودية بين 2018 و2023.', 'Interactive visualization of domestic tourism patterns in Saudi Arabia from 2018 to 2023.'),
    mine: t('تركزت مساهمتي على تصميم لوحة المعلومات والإجراءات التفاعلية والدمج والاختبار والمراجعة النهائية.', 'My contribution focused on dashboard design and interactive actions, integration, testing and final review.'),
    result: t('لوحة واحدة تجمع خريطة ومخطط أعمدة وخريطة شجرية وشبكة تفاعلية، تجيب عن الأسئلة الثلاثة: إلى أين، ولماذا، وبكم.', 'One dashboard with a map, bar chart, treemap and interactive network that answers three questions: where, why, and how much.'),
    team: [t('سلاف صالح الغامدي', 'Sulaf Saleh Alghamdi'), t('لمار عبدالعزيز القرشي', 'Lamar Abdel Aziz Alqurashi'), t('روابي أحمد القرشي', 'Rawabi Ahmed Alqurashi'), t('ريماس الربيعي', 'Remas Alroubie'), t('ريوف علي الزهراني', 'Ryuf Ali Alzahrani')],
    tools: ['Tableau', 'Flourish', 'Excel', 'Data visualization'],
    links: [['docs/tourism-report.pdf', t('التقرير', 'Report'), 'PDF · 1.3 MB'], ['docs/tourism-workbook.twbx', t('ملف Tableau', 'Tableau workbook'), 'TWBX · 3.4 MB']] },

  { id: 'mental', kind: 'group', year: '2026', bg: '#151d28', ink: '#e9eef4', hi: '#8fb7dd', img: 'images/projects/mental.webp',
    title: t('تكامل وتحليل بيانات الصحة النفسية', 'Mental Health Data Integration & Analytics'),
    type: t('تكامل ومستودعات البيانات', 'Data integration & warehousing'),
    short: t('ثلاثة مصادر متفرقة تجتمع في مستودع بيانات واحد.', 'Three separate sources, joined in one data warehouse.'),
    about: t('مشروع جامعي يدمج ثلاث مجموعات بيانات لاستكشاف الصحة النفسية والعلاج والتأمين.', 'University project integrating three datasets to explore mental health, treatment and insurance.'),
    mine: t('ساهمت في بناء جدول الحقائق وعملية ETL والمفاتيح الخارجية ضمن مستودع بيانات الفريق.', 'Contributed to the fact table, ETL process and foreign keys as part of the team’s data warehouse.'),
    result: t('مستودع بيانات بمخطط نجمي يجمع ثلاثة مصادر، ولوحات معلومات تجيب عن أسئلة لم يكن أي ملف يجيب عنها وحده.', 'A star-schema data warehouse joining three sources, with dashboards answering questions no single file could.'),
    team: [t('ريماس الربيعي', 'Remas Alroubie'), t('لجين القرني', 'Lujain Al-Qarni'), t('لمار مايت', 'Lamar Mohamed Mayet')],
    tools: ['Python', 'SQL', 'Excel', 'Power BI', 'ETL'],
    links: [['docs/healthcare-project.pdf', t('التقرير', 'Report'), 'PDF · 2.5 MB'], ['docs/healthcare-presentation.pdf', t('العرض التقديمي', 'Presentation'), 'PDF · 0.9 MB'], ['https://github.com/remasalroubie/Mental-Health-Analytics', t('المستودع على GitHub', 'GitHub repository'), 'GitHub']] },

  { id: 'churn', kind: 'group', year: '2026', bg: '#cbdde6', ink: '#12304a', hi: '#1f5b8c', img: 'images/projects/churn.webp',
    title: t('التنبؤ بتسرب العملاء', 'Customer Churn Prediction'),
    type: t('تعلم الآلة', 'Machine learning'),
    short: t('من سيغادر شركة الاتصالات قبل أن يغادر فعلًا؟', 'Who will leave the telecom company, before they do?'),
    about: t('تصنيف تسرب عملاء الاتصالات باستخدام تعلم الآلة ومجموعة بيانات Telco.', 'Machine learning classification of telecom customer churn using the Telco dataset.'),
    mine: t('مشروع جماعي يتناول تنظيف البيانات وهندسة الخصائص وتدريب النماذج وتقييمها.', 'Collaborative coursework covering data cleaning, feature engineering, model training and evaluation.'),
    result: t('اختار الفريق الانحدار اللوجستي بدقة 82.11% على بيانات الاختبار، متقدمًا على شجرة القرار بنحو عشر نقاط.', 'The team chose Logistic Regression, with 82.11% accuracy on the test set, about ten points ahead of the Decision Tree.'),
    team: [t('نور الهدى أبوشال', 'Noorulhuda Abushal'), t('ريماس الربيعي', 'Remas Alroubie'), t('نجود العتيبي', 'Njood Muhaya Alotaibi'), t('ميس الزهراني', 'Mais Alzahrani')],
    tools: ['Python', 'pandas', 'scikit-learn', 'Kaggle'],
    links: [['https://gist.github.com/remasalroubie/f843ad0e034ee94e96cc9d50263a7839', t('الدفتر البرمجي على GitHub', 'Notebook on GitHub'), 'GitHub'], ['docs/ml-project.ipynb', t('تحميل الدفتر', 'Download notebook'), 'IPYNB · 0.2 MB'], ['docs/ml-presentation.pdf', t('العرض التقديمي', 'Presentation'), 'PDF · 81.6 MB'], ['https://github.com/remasalroubie/Customer-Churn-Prediction', t('المستودع', 'Repository'), 'GitHub']] },

  { id: 'life', kind: 'solo', year: '2026', bg: '#4d3a54', ink: '#fbf3ea', hi: '#e6cdec', img: 'images/projects/life.svg',
    title: t('ريماس لايف', 'Remas Life'),
    type: t('تطبيق ويب', 'Web application'),
    short: t('تقويمي الشخصي، بنيته كما أحتاجه.', 'My own planner, built the way I need it.'),
    about: t('تقويم شخصي باللغة العربية مع تسجيل الدخول والمزامنة السحابية.', 'A personal Arabic calendar with cloud synchronization and authenticated access.'),
    mine: t('صممت وطورت تجربة تخطيط شخصية مع تسجيل الدخول باستخدام Firebase وحفظ البيانات بين الأجهزة وتصميم مناسب للجوال.', 'Designed and built a personal planning experience with Firebase authentication, cross-device data storage and a mobile-friendly layout.'),
    result: t('تقويم وواجهة متجاوبة ومزامنة سحابية. لا تُنشر بيانات المخطط الخاصة، والرابط يفتح شاشة تسجيل الدخول.', 'Calendar, responsive interface and cloud synchronization. Private planner data is not shared; the live link opens the sign-in screen.'),
    note: t('صورة الغلاف معاينة توضيحية.', 'The cover is an illustrative preview.'),
    team: SOLO, tools: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    links: [['https://remasalroubie.github.io/Remas-Life/', t('زيارة Remas Life', 'Visit Remas Life'), 'Web']] },

  { id: 'fit', kind: 'solo', year: '2026', bg: '#f1dedc', ink: '#3b3842', hi: '#874745', img: 'images/projects/fit.webp',
    title: t('ريماس فت', 'Remas Fit'),
    type: t('تطبيق ويب تقدمي', 'Progressive web app'),
    short: t('تطبيق لياقة عربي يُثبَّت على الجوال.', 'An Arabic fitness app you can install.'),
    about: t('تطبيق ويب تقدمي باللغة العربية لتتبع التمارين والتقدم.', 'An Arabic-language fitness PWA for tracking workouts and progress.'),
    mine: t('صممت وطورت التطبيق كمشروع فردي.', 'Designed and developed the application as an individual project.'),
    result: t('واجهة عربية وتتبع للتمارين وتجربة تطبيق قابل للتثبيت.', 'Arabic interface, workout tracking and an installable app experience.'),
    team: SOLO, tools: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    links: [['https://remasalroubie.github.io/Remas-Fitness/', t('زيارة التطبيق', 'Visit app'), 'Web']] },

  { id: 'portfolio', kind: 'solo', year: '2026', bg: '#2a2018', ink: '#eeddc7', hi: '#d6a65c', img: 'images/projects/portfolio.webp',
    title: t('الموقع الشخصي', 'Personal Portfolio Website'),
    type: t('تطوير الويب', 'Web development'),
    short: t('الموقع الذي تتصفحه الآن.', 'The site you are on right now.'),
    about: t('بورتفوليو ثنائي اللغة لعرض المشاريع والخبرات والشهادات والمهارات التقنية.', 'A bilingual portfolio showcasing projects, experience, certificates and technical skills.'),
    mine: t('أنشأت الموقع الأصلي بشكل فردي وطورت محتواه وهويته البصرية عبر تحديثات متتابعة، مع الاستعانة بالمساعدة في التصاميم الأخيرة.', 'Created the original website independently and developed its content and visual identity through successive revisions, with assistance on recent redesigns.'),
    result: t('موقع ثنائي اللغة يتضمن دراسات حالة للمشاريع وقصة تفاعلية وتصميمًا متجاوبًا.', 'A bilingual site with project case studies, an interactive story and responsive layouts.'),
    note: t('الغلاف من تصميم سابق للموقع.', 'The cover shows an earlier design of the site.'),
    team: SOLO, tools: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    links: [['https://github.com/remasalroubie/RemasAlroubie', t('عرض المستودع', 'View repository'), 'GitHub']] },

  { id: 'health', kind: 'group', year: '2024', bg: '#b7c592', ink: '#1f3324', hi: '#244a2f', img: 'images/projects/health.webp',
    title: t('الصحة والسعادة', 'Health and Happiness'),
    type: t('مشروع التخرج من الثانوية', 'High school graduation project'),
    short: t('أول مشروع، ومنه بدأت القصة.', 'The first project, where the story began.'),
    about: t('مشروع ويب عربي جماعي للتوعية الصحية وإيجاد الموارد ذات الصلة.', 'An Arabic-language collaborative website about health awareness and finding relevant resources.'),
    mine: t('شاركت أربع زميلات في تنفيذ مشروع التخرج من الثانوية.', 'Collaborated with four classmates on our high school graduation project.'),
    result: t('قدم الفريق موقعًا وتقريرًا بحثيًا وعرضًا تقديميًا.', 'The team delivered a website, research report and presentation.'),
    team: [t('ريماس الربيعي', 'Remas Alroubie'), t('جمانة السليماني', 'Jumana Al-Sulaimani'), t('دانة الريبقان', 'Dana Al-Ribqan'), t('ريوف الثبيتي', 'Ruyof Al-Thubaiti'), t('فاطمة القرني', 'Fatima Al-Qarni')],
    tools: ['WordPress', 'Canva', 'Adobe Color'],
    links: [['https://healthandhappinessesme.wordpress.com/', t('زيارة الموقع', 'Visit website'), 'Web'], ['docs/health-and-happiness-research.pdf', t('التقرير', 'Report'), 'PDF · 0.9 MB'], ['docs/health-and-happiness-presentation.pdf', t('العرض التقديمي', 'Presentation'), 'PDF · 15.8 MB']] }
];

/* in: المشاريع التي تثبت المهارة  ·  cert: شهادة تثبتها */
window.SKILLS = [
  { name: t('Python', 'Python'), in: ['waste', 'mental', 'churn'], d: t('أستخدم Python لتنظيف البيانات وتحليلها وبناء نماذج تعلم الآلة باستخدام pandas وNumPy وscikit-learn.', 'I use Python for data cleaning, analysis, and building ML models with pandas, NumPy and scikit-learn.') },
  { name: t('تعلم الآلة', 'Machine learning'), in: ['waste', 'churn'], d: t('أبني وأقيّم نماذج تصنيف مثل الانحدار اللوجستي وأشجار القرار والغابات العشوائية.', 'I build and evaluate classification models like Logistic Regression, Decision Trees and Random Forests.') },
  { name: t('Tableau', 'Tableau'), in: ['tourism'], d: t('أنشئ لوحات معلومات تفاعلية تساعد على فهم الاتجاهات واتخاذ قرارات مبنية على البيانات.', 'I create interactive dashboards that help people understand trends and make data-driven decisions.') },
  { name: t('SQL', 'SQL'), in: ['mental'], d: t('أكتب استعلامات لاستخراج البيانات وتصفيتها وتجميعها من قواعد البيانات العلائقية.', 'I write queries to extract, filter and aggregate data from relational databases.') },
  { name: t('Power BI', 'Power BI'), in: ['mental'], d: t('استخدمته في تحليل بيانات مستودع الصحة النفسية مع فريقي.', 'Used with my team to analyse the mental health data warehouse.') },
  { name: t('Excel', 'Excel'), in: ['consulting', 'tourism', 'mental'], d: t('للاستكشاف والجداول المحورية والتحليل السريع قبل الانتقال لأدوات أكثر تقدمًا.', 'For exploration, pivot tables and quick analysis before moving to more advanced tools.') },
  { name: t('تنظيف البيانات', 'Data cleaning'), in: ['waste', 'mental', 'churn'], d: t('أتعامل مع القيم المفقودة والمكررة والتناقضات لإعداد بيانات موثوقة للتحليل.', 'I handle missing values, duplicates and inconsistencies to prepare reliable data for analysis.') },
  { name: t('pandas', 'pandas'), in: ['churn'], d: t('أحمّل البيانات وأنظفها وأدمجها وأعيد تشكيلها لتصبح جداول جاهزة للتحليل.', 'I load, clean, merge, group and reshape datasets into analysis-ready tables.') },
  { name: t('scikit-learn', 'scikit-learn'), in: ['churn'], d: t('أعالج الخصائص وأدرب النماذج وأضبطها وأقيّمها بمقاييس مثل الدقة والاسترجاع.', 'I preprocess features, train and tune models, and evaluate them with accuracy, precision and recall.') },
  { name: t('NumPy', 'NumPy'), in: [], d: t('للعمليات على المصفوفات والجبر الخطي والحسابات العددية السريعة.', 'For array operations, linear algebra and fast numerical computation.') },
  { name: t('الإحصاء', 'Statistics'), in: [], d: t('أطبق الإحصاء الوصفي والاستنتاجي لفهم الأنماط والارتباطات والتوزيعات.', 'I apply descriptive and inferential statistics to understand patterns, correlations and distributions.') },
  { name: t('Java', 'Java'), in: [], cert: 'java', d: t('للبرمجة الكائنية: الوراثة والتغليف وتعدد الأشكال.', 'For object-oriented programming: inheritance, encapsulation and polymorphism.') },
  { name: t('HTML وCSS وJavaScript', 'HTML, CSS & JavaScript'), in: ['laqeetah', 'life', 'fit', 'portfolio'], d: t('أبني مواقع وتطبيقات متجاوبة وثنائية اللغة من الصفر.', 'I build responsive, bilingual sites and apps from scratch.') },
  { name: t('GitHub', 'GitHub'), in: ['portfolio', 'life', 'fit'], d: t('لإدارة إصدارات الكود والتعاون ونشر المواقع عبر GitHub Pages.', 'To manage code versions, collaborate, and deploy sites on GitHub Pages.') },
  { soft: 1, name: t('حل المشكلات', 'Problem solving'), in: ['laqeetah', 'consulting'], d: t('أقسّم المشكلة المعقدة إلى أجزاء أصغر وأتعامل معها بشكل منهجي، في الكود وفي الحياة.', 'I break complex problems into smaller pieces and approach them systematically, in code and in life.') },
  { soft: 1, name: t('العمل الجماعي', 'Teamwork'), in: ['laqeetah', 'consulting', 'waste', 'tourism', 'mental', 'churn', 'health'], d: t('سبعة من مشاريعي جماعية: أفكار مشتركة وتقسيم واضح للمهام ونتيجة نسلّمها معًا.', 'Seven of my projects were team work: shared ideas, divided tasks, and a result delivered together.') },
  { soft: 1, name: t('التقديم', 'Presenting'), in: ['laqeetah', 'consulting', 'waste', 'mental', 'churn', 'health'], d: t('أقدم نتائج البيانات بوضوح وثقة، وأحوّل الأرقام إلى قصص مقنعة.', 'I present findings clearly and confidently, turning numbers into compelling stories.') }
];

/* cat: award | data | career   ·   h: الساعات التدريبية   ·   org: مفتاح لعدّ الجهات */
const DOROOB = t('هدف · دروب', 'HRDF · Doroob');
window.CERTS = [
  { id: 'elm-hackathon', cat: 'award', org: 'elm', by: t('نادي علم الطلابي · شركة علم', 'Elm Student Club · Elm'), title: t('هاكاثون علم لضيوف الرحمن', 'Elm Hackathon for the Guests of Allah'), d: t('شهادة مشاركة، وحقق فريقي المركز الأول.', 'Certificate of participation. My team took first place.'), date: t('ديسمبر 2026', 'December 2026') },
  { id: 'consulting-championship-2026', cat: 'award', org: 'sg', h: 8, by: t('أرامكو · أكاديمية Strategic Gears', 'Aramco · Strategic Gears Academy'), title: t('مسابقة الاستشارات: شهادة تكريم', 'Consulting Championship: Certificate of Honor'), d: t('للتأهل إلى أفضل 200 فريق. 8 ساعات CPD.', 'For advancing to the top 200 teams. 8 CPD hours.'), date: t('15 ديسمبر 2026', '15 December 2026') },
  { id: 'ey-interview-skills', cat: 'career', org: 'ey', by: t('EY', 'EY'), title: t('مهارات المقابلة الشخصية', 'Interview skills workshop'), d: t('ورشة عمل ضمن EY Ripples.', 'An EY Ripples professional development workshop.'), date: t('نوفمبر 2026', 'November 2026') },
  { id: 'uqu-financial-culture', cat: 'career', org: 'uqu', h: 3, by: t('جامعة أم القرى', 'Umm Al-Qura University'), title: t('الثقافة المالية والميزانية الشخصية', 'Financial Literacy & Personal Budgeting'), d: t('دورة من عمادة شؤون الطلاب. 3 ساعات.', 'Deanship of Student Affairs course. 3 hours.'), date: t('نوفمبر 2026', 'November 2026') },
  { id: 'ey-cv-linkedin', cat: 'career', org: 'ey', by: t('EY', 'EY'), title: t('السيرة الذاتية وملف LinkedIn', 'CV & LinkedIn profile workshop'), d: t('ورشة عمل ضمن EY Ripples.', 'An EY Ripples professional development workshop.'), date: t('نوفمبر 2026', 'November 2026') },
  { id: 'microsoft-fabric', cat: 'data', org: 'ms', by: t('مايكروسوفت', 'Microsoft'), title: t('مستودعات البيانات في Microsoft Fabric', 'Get Started with Data Warehouses in Microsoft Fabric'), d: t('دورة مايكروسوفت الرسمية في مستودعات البيانات.', 'Microsoft’s official course on data warehousing.'), date: t('يونيو 2026', 'June 2026') },
  { id: 'data-structures', cat: 'data', org: 'kc', by: t('كورسات كود', 'KorsatCode'), title: t('دورة هياكل البيانات الكاملة', 'Data Structures Full Course'), d: t('دورة كاملة باللغة العربية.', 'A full Arabic-language course.'), date: t('2025', '2025') },
  { id: 'java', cat: 'data', org: 'satr', h: 7, by: t('منصة سطر · أكاديمية طويق', 'Satr · Tuwaiq Academy'), title: t('جافا 103: المستوى المتقدم', 'Java 103: Advanced Level'), d: t('البرمجة الكائنية وحل المشكلات. 7 ساعات.', 'OOP concepts and problem solving. 7 hours.'), date: t('2025', '2025') },
  { id: 'digital-design', cat: 'data', org: 'moe', by: t('وزارة التعليم', 'Ministry of Education'), title: t('التصميم الرقمي', 'Digital Design'), d: t('برنامج اختياري، الفصل الثالث 1445هـ.', 'Elective program, third semester 1445H.'), date: t('2024', '2024') },
  { id: 'hr', cat: 'career', org: 'doroob', h: 4, by: DOROOB, title: t('مقدمة في مهام الموارد البشرية', 'Introduction to Human Resources Functions'), d: t('وظائف الموارد البشرية الأساسية. 4 ساعات.', 'Core HR functions and workplace practices. 4 hours.'), date: t('2024', '2024') },
  { id: '3d', cat: 'career', org: 'doroob', h: 2, by: DOROOB, title: t('الطباعة ثلاثية الأبعاد في سوق العمل', '3D Printing in the Labor Market'), d: t('تطبيقات التقنية ومستقبلها. ساعتان.', 'Applications and future of the technology. 2 hours.'), date: t('2024', '2024') },
  { id: 'accounting', cat: 'career', org: 'doroob', h: 5, by: DOROOB, title: t('معايير المحاسبة الدولية في القطاع العام', 'International Accounting Standards in the Public Sector'), d: t('مبادئ المعايير وتطبيقها. 5 ساعات.', 'IPSAS principles and their application. 5 hours.'), date: t('2023', '2023') },
  { id: 'linkedin', cat: 'career', org: 'doroob', h: 1, by: DOROOB, title: t('استقطاب المواهب عبر LinkedIn', 'Talent Acquisition via LinkedIn'), d: t('استراتيجيات الاستقطاب. ساعة.', 'Sourcing and attracting talent. 1 hour.'), date: t('2023', '2023') },
  { id: 'tech', cat: 'career', org: 'doroob', h: 1, by: DOROOB, title: t('التقنيات الحديثة وأثرها على وظائف المستقبل', 'New Technologies and Their Impact on Future Jobs'), d: t('كيف تعيد التقنية تشكيل سوق العمل. ساعة.', 'How technology reshapes the job market. 1 hour.'), date: t('2023', '2023') },
  { id: 'partnerships', cat: 'career', org: 'doroob', h: 2, by: DOROOB, title: t('تفعيل الشراكات', 'Partnerships Activation'), d: t('بناء الشراكات الفعّالة. ساعتان.', 'Building effective partnerships. 2 hours.'), date: t('2023', '2023') }
];

/* ============================================================
   محطات الرحلة في الصفحة الرئيسية، بالترتيب.
   لإضافة إنجاز جديد: انسخي سطرًا كاملًا وضعيه قبل سطر «التدريب التعاوني» وغيّري نصوصه.
   shape هو ما ترسمه النقاط. الجاهز منها:
     health bell star truck rings cap briefcase first bag phone match bottle pin window
     heart door lens calendar cloud lock dumbbell logo
     أو أعمدة بأرقامك:  { bars: [[94, t('الأول','First'), '94%'], [60, t('الثاني','Second'), '60%']] }
     أو عدد من عدد:     { grid: [20, 10] }
   ============================================================ */
window.STORY = [
  { shape: 'health', when: t('2024', '2024'), title: t('أول نقطة', 'The first point'), d: t('مشروع التخرج من الثانوية: موقع عربي للتوعية الصحية بنيته مع أربع زميلات. وشعاره، مثل هذه القصة، مرسوم بالنقاط.', 'My high school graduation project: an Arabic health awareness website, built with four classmates. Its logo, like this story, was drawn in dots.'), href: 'health.html', go: t('قصة الصحة والسعادة', 'The Health and Happiness story') },
  { shape: 'bell', when: t('جامعة أم القرى', 'Umm Al-Qura University'), title: t('النقاط تصير نمطًا', 'Points become a pattern'), d: t('اخترت علم البيانات في كلية الحاسبات. هنا تعلمت أن ما يبدو فوضى له شكل، إذا عرفت كيف تنظر إليه.', 'I chose Data Science at the College of Computing. Here I learned that what looks like chaos has a shape, once you know how to look.'), href: 'skills.html', go: t('مهاراتي', 'My skills') },
  { shape: 'star', when: t('2026', '2026'), title: t('ثلاثة مصادر، مستودع واحد', 'Three sources, one warehouse'), d: t('أكثر من 11,800 سجل عن الصحة النفسية، جمعها فريقي في مخطط نجمي. ساهمت في جدول الحقائق وعملية ETL والمفاتيح الخارجية.', 'More than 11,800 mental health records, joined by my team in a star schema. I worked on the fact table, the ETL process and the foreign keys.'), href: 'mental.html', go: t('قصة المشروع', 'The project story') },
  { shape: { bars: [[94.24, t('MobileNetV2', 'MobileNetV2'), '94.24%'], [69.85, t('SVM', 'SVM'), '69.85%'], [60.13, t('CNN', 'CNN'), '60.13%']] }, when: t('2026', '2026'), title: t('علّمنا الآلة أن ترى', 'We taught a machine to see'), d: t('15,496 صورة نفايات في 12 فئة، وثلاثة نماذج تتنافس. جهزت مع فريقي الصور وقسمناها بعدل بين النماذج، وتفوّق MobileNetV2.', '15,496 waste images in 12 categories, and three competing models. We prepared the images and gave every model the same split. MobileNetV2 came out ahead.'), href: 'waste.html', go: t('قصة المشروع', 'The project story') },
  { shape: 'truck', when: t('ديسمبر 2026', 'December 2026'), title: t('من النموذج إلى القرار', 'From model to decision'), d: t('مسابقة أرامكو للاستشارات: هل نستثمر في الشاحنات الكهربائية؟ حللنا السوق وقيّمنا الشركة، ووصلنا إلى أفضل 10٪.', 'The Aramco Consulting Championship: should we invest in electric trucks? We sized the market, valued the company, and reached the top 10%.'), href: 'consulting.html', go: t('قصة المشروع', 'The project story') },
  { shape: 'rings', when: t('22 إلى 24 ديسمبر 2026', '22 to 24 December 2026'), title: t('المركز الأول في هاكاثون علم', 'First place at the Elm Hackathon'), d: t('ثلاثة أيام لخدمة ضيوف الرحمن، خرجت منها مع فريقي بـ«لقيته»: خدمة تعيد المفقودات إلى أصحابها بلغتهم.', 'Three days in service of the Guests of Allah. My team and I came out with Laqeetah, a service that returns lost belongings to pilgrims in their own language.'), href: 'laqeetah.html', go: t('قصة لقيته', 'The Laqeetah story') },
  /* ← الإنجازات الجديدة هنا */
  { shape: 'briefcase', when: t('القادم · 2027', 'Next · 2027'), title: t('التدريب التعاوني', 'Cooperative training'), d: t('من مشاريع الجامعة إلى بيئة العمل، بإذن الله.', 'From university projects to the workplace, God willing.') },
  { shape: 'cap', when: t('2028', '2028'), title: t('التخرج', 'Graduation'), d: t('بكالوريوس علم البيانات من جامعة أم القرى، بإذن الله. والرحلة مستمرة.', 'A B.Sc. in Data Science from Umm Al-Qura University, God willing. And the journey goes on.'), href: 'index.html#contact', go: t('كن جزءًا من المحطة التالية', 'Be part of the next stop') }
];

/* ============================================================
   قصص المشاريع: كل مشروع فصول، وكل فصل شكل ترسمه النقاط + عنوان + نص
   ============================================================ */
window.CHAPTERS = {
  laqeetah: [
    { shape: { grid: [100, 32] }, title: t('غرض من كل ثلاثة لا يعود', 'One in three never comes back'), d: t('في حج 1439هـ لم تُعَد 32% من المفقودات إلى أصحابها. كل نقطة ملونة هنا غرض لم يصل إلى صاحبه.', 'In Hajj 1439 AH, 32% of lost items were never returned. Every coloured dot here is something that didn’t reach its owner.'), src: t('المصدر: وزارة الحج', 'Source: Ministry of Hajj') },
    { shape: 'bag', title: t('ليست مشكلة بحث، بل مشكلة لغة', 'Not a search problem, a language problem'), d: t('يصف الضيف حقيبته بلغته، بينما الموجودات مسجلة بالعربية في مكاتب متفرقة. ولا أحد يربط بينهما.', 'The pilgrim describes the bag in their own language, while found items are logged in Arabic across scattered offices. Nobody connects the two.') },
    { shape: 'phone', title: t('صوّر غرضك، وبلّغ بلغتك', 'Take a photo, report in your language'), d: t('هذه فكرة «لقيته». يملأ الذكاء الاصطناعي نوع الغرض ولونه ووصفه من الصورة، بثماني لغات ودون تسجيل جديد.', 'That is the idea of Laqeetah. AI fills in the item’s type, colour and description from a photo, in eight languages, with no new sign-up.') },
    { shape: 'match', title: t('حيث يلتقي البلاغان', 'Where two reports meet'), d: t('بلاغ من فقد، وبلاغ من وجد. نطابقهما بالصورة والوصف والمكان والوقت، ثم يتحقق موظف قبل التسليم.', 'One report from whoever lost it, one from whoever found it. We match them by image, description, place and time, then a person verifies before handover.') }
  ],
  consulting: [
    { shape: 'truck', title: t('عرض يبدو مغريًا', 'An offer that looks tempting'), d: t('شركة «ركيزة» تؤجر شاحنات كهربائية وتطلب 120 مليون دولار مقابل 20%. السوق كبير: 3.29 مليار دولار سنويًا في تقديرنا. هل توافق؟', 'Rakiza leases electric trucks and asks for $120m in return for 20%. The market is large: $3.29bn a year by our estimate. Would you say yes?') },
    { shape: { grid: [20, 10] }, title: t('ثم نظرنا إلى المحطات', 'Then we looked at the hubs'), d: t('من 20 محطة شحن في العينة، عشر تخسر المال. والمحطة لا تبدأ بالربح إلا عند تشغيل 60% من طاقتها تقريبًا.', 'Of the 20 charging hubs in the sample, ten lose money. A hub only starts to profit at about 60% utilisation.') },
    { shape: { bars: [[480, t('طلب الشركة', 'Their ask'), '$480M'], [336, t('تقييمنا', 'Our value'), '$336M']] }, title: t('السعر أعلى من القيمة', 'The price is above the value'), d: t('أعدنا حساب قيمة الشركة بافتراضات أكثر واقعية، فوجدناها أقل بنحو 30% مما يطلبون.', 'We rebuilt the valuation on more realistic assumptions, and it came out about 30% below what they asked.') },
    { shape: { bars: [[40, t('الدفعة 1', 'Tranche 1'), '$40M'], [40, t('الدفعة 2', 'Tranche 2'), '$40M'], [40, t('الدفعة 3', 'Tranche 3'), '$40M']], flat: 1 }, title: t('استثمر، لكن بشروطنا', 'Invest, but on our terms'), d: t('المبلغ نفسه على ثلاث دفعات، لا تُصرف كل واحدة إلا بعد أن تثبت المحطات نجاحها. والحصة 26.3% بدلًا من 20%.', 'The same amount in three tranches, each released only once the hubs prove themselves. And a 26.3% stake instead of 20%.') }
  ],
  waste: [
    { shape: 'bottle', title: t('زجاج أم بلاستيك؟', 'Glass or plastic?'), d: t('تعرف الفرق بلمسة. لكن الآلة لا ترى إلا صورة، والبلاستيك الشفاف يشبه الزجاج الأبيض كثيرًا.', 'You can tell by touch. A machine only sees a picture, and clear plastic looks a lot like white glass.') },
    { shape: { bars: [[5325, t('ملابس', 'Clothes'), '5,325'], [607, t('زجاج بني', 'Brown glass'), '607']] }, title: t('بيانات غير متوازنة', 'Unbalanced data'), d: t('لدينا 15,515 صورة في 12 فئة، لكن صور الملابس تقارب تسعة أضعاف صور الزجاج البني. نموذج كسول سيقول «ملابس» ويرتاح.', 'We had 15,515 images in 12 categories, but almost nine times more clothes than brown glass. A lazy model would just keep saying “clothes”.') },
    { shape: { bars: [[70, t('تدريب', 'Training'), '70%'], [15, t('تحقق', 'Validation'), '15%'], [15, t('اختبار', 'Test'), '15%']] }, title: t('سباق عادل', 'A fair race'), d: t('هنا كانت مساهمتي: معالجة الصور، وحذف 19 صورة مكررة، وتقسيم البيانات بحيث يُختبر كل نموذج على الصور نفسها.', 'I contributed here: preprocessing the images, removing 19 duplicates, and splitting the data so every model is tested on the same images.') },
    { shape: { bars: [[94.24, t('MobileNetV2', 'MobileNetV2'), '94.24%'], [69.85, t('SVM', 'SVM'), '69.85%'], [60.13, t('CNN', 'CNN'), '60.13%']] }, title: t('الخبرة السابقة تفوز', 'Prior experience wins'), d: t('تقدّم MobileNetV2 لأنه تعلّم من مكتبة صور ضخمة (ImageNet) قبل أن يرى صورنا.', 'MobileNetV2 came out ahead because it had learned from a huge image library before it ever saw ours.') }
  ],
  tourism: [
    { shape: 'pin', title: t('إلى أين نسافر داخل بلدنا؟', 'Where do we travel in our own country?'), d: t('ست سنوات، و13 منطقة، و30,850 سجلًا. الجواب موجود، لكنه مدفون في جدول لا يقرؤه أحد.', 'Six years, 13 provinces, 30,850 records. The answer was there, buried in a table nobody reads.') },
    { shape: { bars: [[105.2, t('مكة', 'Makkah'), t('105.2 مليون', '105.2M')], [61.2, t('الرياض', 'Riyadh'), t('61.2 مليون', '61.2M')], [46.8, t('الشرقية', 'Eastern'), t('46.8 مليون', '46.8M')]] }, title: t('مكة أولًا', 'Makkah comes first'), d: t('ثلاث مناطق تستقبل نحو 60% من الرحلات المحلية، ومكة وحدها قرابة 30%.', 'Three provinces receive about 60% of domestic trips, and Makkah alone close to 30%.') },
    { shape: { bars: [[144.5, t('ترفيه', 'Leisure'), '144.5'], [126.2, t('زيارات', 'Visits'), '126.2'], [50.2, t('دينية', 'Religious'), '50.2'], [22.7, t('أعمال', 'Business'), '22.7'], [13.2, t('أخرى', 'Other'), '13.2']] }, title: t('نسافر للمتعة وللأحبة', 'We travel for joy and for family'), d: t('الترفيه وزيارة الأهل والأصدقاء يشكلان ثلاث رحلات من كل أربع. الأرقام بملايين الرحلات.', 'Leisure and visiting friends and relatives make up three of every four trips. Figures are in millions of trips.') },
    { shape: { bars: [[1617.2, t('الرياض', 'Riyadh'), '1,617'], [1318.9, t('مكة', 'Makkah'), '1,319'], [977.3, t('المدينة', 'Madinah'), '977']] }, title: t('الأكثر زيارة ليست الأعلى إنفاقًا', 'Most visited is not most spent'), d: t('مكة تتصدر بعدد الرحلات، لكن المسافر ينفق في الرياض أكثر في الرحلة الواحدة. الأرقام بالريال.', 'Makkah leads on trips, yet travellers spend more per trip in Riyadh. Figures are in Saudi riyals.') },
    { shape: 'window', title: t('لوحة تجيب بضغطة', 'A dashboard that answers in one click'), d: t('هنا كان دوري: صممت لوحة المعلومات وتفاعلها. تضغط على منطقة في الخريطة، فتتغير بقية الرسوم لتحكي قصتها.', 'This was my part: designing the dashboard and its interactions. Click a province on the map and the other charts change to tell its story.') }
  ],
  mental: [
    { shape: { bars: [[10000, t('الصحة النفسية', 'Mental health'), '10,000'], [1338, t('التأمين', 'Insurance'), '1,338'], [500, t('العلاج', 'Treatment'), '500']] }, title: t('ثلاثة ملفات لا تتحدث معًا', 'Three files that don’t talk'), d: t('ملف عن التوتر والقلق والنوم، وآخر عن التشخيص والعلاج، وثالث عن تكاليف التأمين. كل واحد يعرف جزءًا من القصة.', 'One file on stress, anxiety and sleep, another on diagnosis and treatment, a third on insurance costs. Each knows part of the story.') },
    { shape: { grid: [17, 2] }, title: t('عمودان فقط مشتركان', 'Only two columns in common'), d: t('قارنّا 17 خاصية بين ملفي التشخيص والتأمين، فلم يتطابق منها سوى العمر والجنس. والباقي يحتاج إلى جسر.', 'We compared 17 attributes between the diagnosis and insurance files. Only age and sex matched. The rest needed a bridge.') },
    { shape: 'star', title: t('الجسر: مخطط نجمي', 'The bridge: a star schema'), d: t('هنا كانت مساهمتي: جدول حقائق في المركز، وعملية ETL تنقل البيانات إليه، ومفاتيح خارجية تربطه بما حوله.', 'I contributed here: a fact table at the centre, an ETL process that feeds it, and foreign keys that connect it to everything around it.') },
    { shape: 'heart', title: t('وبدأت البيانات تجيب', 'And the data began to answer'), d: t('ارتبط انخفاض الاكتئاب بتقدم أفضل في العلاج، وسجّل العلاج القائم على اليقظة الذهنية أعلى تقدم في بياناتنا.', 'Lower depression went with better treatment progress, and mindfulness-based therapy showed the highest progress in our data.'), src: t('نتائج وصفية لمشروع جامعي، وليست توصية طبية.', 'Descriptive findings from a university project, not medical advice.') }
  ],
  churn: [
    { shape: 'door', title: t('العميل لا يودّعك', 'Customers don’t say goodbye'), d: t('يلغي اشتراكه ويمضي. لدينا بيانات 7,043 عميلًا لشركة اتصالات، وسؤال واحد: من التالي؟', 'They cancel and move on. We had data on 7,043 telecom customers and one question: who is next?') },
    { shape: 'lens', title: t('الفراغ الذي يختبئ', 'The blanks in hiding'), d: t('قال الفحص الأول إن البيانات كاملة. ثم وجدنا مسافات فارغة متنكرة كنص في عمود التكاليف الكلية، فحوّلناها إلى أرقام وعالجناها.', 'The first check said the data was complete. Then we found blank spaces disguised as text in the total charges column, and converted and handled them.') },
    { shape: { bars: [[82.11, t('الانحدار اللوجستي', 'Logistic reg.'), '82.11%'], [72.18, t('شجرة القرار', 'Decision tree'), '72.18%']] }, title: t('الأبسط كان الأدق', 'The simpler one was sharper'), d: t('دربنا النموذجين على 80% من العملاء، واختبرناهما على من لم يروهم من قبل.', 'We trained both models on 80% of customers and tested them on people they had never seen.') },
    { shape: { bars: [[.64, t('الانحدار اللوجستي', 'Logistic reg.'), '0.64'], [.47, t('شجرة القرار', 'Decision tree'), '0.47']], max: 1 }, title: t('الاختبار الأصعب', 'The harder test'), d: t('معرفة من سيبقى سهلة. لكن حين سألنا عمن سيغادر فعلًا، انخفض مقياس F1 لكليهما، وبقي الانحدار اللوجستي في المقدمة.', 'Knowing who stays is easy. When we asked who would actually leave, the F1 score dropped for both, and logistic regression stayed ahead.') }
  ],
  life: [
    { shape: 'calendar', title: t('تقويم يتحدث لغتي', 'A calendar that speaks my language'), d: t('صممت تقويمًا شخصيًا بالعربية من الصفر، بواجهة تناسب الجوال.', 'I designed a personal calendar in Arabic from scratch, with an interface made for the phone.') },
    { shape: 'cloud', title: t('يومي يتبعني', 'My day follows me'), d: t('أكتب الموعد على جهاز فأجده على الآخر، بفضل المزامنة السحابية.', 'I add an event on one device and find it on another, thanks to cloud sync.') },
    { shape: 'lock', title: t('ولا يراه غيري', 'And nobody else sees it'), d: t('تسجيل الدخول عبر Firebase يحمي المخطط. لذلك يفتح الرابط شاشة الدخول، لا يومياتي.', 'Firebase sign-in protects the planner. That’s why the link opens a login screen, not my diary.') }
  ],
  fit: [
    { shape: 'dumbbell', title: t('التمرين يستحق سجلًا', 'Training deserves a record'), d: t('تطبيق لياقة بالعربية يتتبع التمارين، ويريك تقدمك بدل أن تخمّنه.', 'An Arabic fitness app that tracks workouts and shows your progress, so you don’t have to guess it.') },
    { shape: 'phone', title: t('تطبيق بلا متجر', 'An app without a store'), d: t('بنيته كتطبيق ويب تقدمي: تفتح الرابط، وتثبته على شاشتك الرئيسية، وتبدأ.', 'I built it as a progressive web app: open the link, install it on your home screen, and start.') }
  ],
  portfolio: [
    { shape: 'window', title: t('بدأ بصفحة', 'It started with a page'), d: t('أنشأت النسخة الأولى وحدي بـHTML وCSS وJavaScript، وكبر الموقع مع كل مشروع جديد.', 'I built the first version on my own with HTML, CSS and JavaScript, and it grew with every new project.') },
    { shape: 'logo', title: t('ثم صارت له هوية', 'Then it found an identity'), d: t('شعار وألوان ولغتان. تطورت هويته عبر تحديثات متتابعة، مع الاستعانة بالمساعدة في التصاميم الأخيرة.', 'A logo, a palette and two languages. Its identity evolved over successive revisions, with assistance on the recent redesigns.') }
  ],
  health: [
    { shape: { grid: [5, 1] }, title: t('خمس طالبات وسؤال', 'Five students and a question'), d: t('كيف نجعل التوعية الصحية قريبة من الناس؟ كان هذا مشروع تخرجنا من الثانوية.', 'How do we bring health awareness closer to people? This was our high school graduation project.') },
    { shape: 'health', title: t('حرف واحد لكلمتين', 'One letter for two words'), d: t('Health وHappiness. حرف H واحد مرسوم بالنقاط يجمع الصحة والسعادة في شعار.', 'Health and Happiness. A single H drawn in dots joins both in one logo.') },
    { shape: 'window', title: t('من الفكرة إلى موقع', 'From idea to website'), d: t('سلّمنا موقعًا عربيًا وتقريرًا بحثيًا وعرضًا تقديميًا. ومن هنا بدأت رحلتي مع بناء الأشياء.', 'We delivered an Arabic website, a research report and a presentation. This is where my journey of building things began.') }
  ]
};

/* لعبة «خمّن الرقم» في الصفحة الرئيسية */
window.GUESS = [
  { n: 100, a: 30, show: t('29.5%', '29.5%'), id: 'tourism', q: t('من كل 100 رحلة سياحية داخل السعودية، كم رحلة وجهتها مكة؟', 'Out of every 100 domestic trips in Saudi Arabia, how many go to Makkah?'), d: t('مكة أكثر منطقة استقبلت رحلات محلية بين 2018 و2023.', 'Makkah received more domestic trips than any other province from 2018 to 2023.') },
  { n: 20, a: 10, show: t('10 من 20', '10 of 20'), id: 'consulting', q: t('فحصنا 20 محطة لشحن الشاحنات الكهربائية. كم محطة منها تخسر المال؟', 'We examined 20 charging hubs for electric trucks. How many lose money?'), d: t('النصف تمامًا. لهذا لم نقبل السعر المطلوب.', 'Exactly half. That’s why we didn’t accept the asking price.') },
  { n: 100, a: 94, show: t('94.24%', '94.24%'), id: 'waste', q: t('عرضنا على الذكاء الاصطناعي 100 صورة نفايات. كم صورة عرفها صح؟', 'We show our AI 100 pictures of waste. How many does it get right?'), d: t('هذه دقة أفضل نموذج لنا في التمييز بين 12 نوعًا من النفايات.', 'That’s the accuracy of our best model at telling 12 types of waste apart.') }
];
window.t = t;
