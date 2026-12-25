/* Public teaching summaries only. No student records or model parameters. */
const nabaCompare = (() => {
  'use strict';
  const summaries = [
 {
  "title": [
   "حقيبة الطاقة",
   "Energy portfolio"
  ],
  "question": [
   "من يختار الوزير، ومن يراقب تضارب المصالح؟",
   "Who picks the minister, and who checks for conflicts of interest?"
  ],
  "decisions": [
   [
    "منح شريكه الأكبر حقيبة الطاقة واشترط نشر إقرار المصالح ومراجعته.",
    "He awarded the energy ministry to his largest partner, requiring public disclosure and review."
   ],
   [
    "وزّع الوزارة والرقابة بين كتلتين ورفض الإحالة التلقائية للخلافات إلى البرلمان.",
    "He assigned oversight and energy to different blocs, declining automatic referral to parliament."
   ],
   [
    "أسند الطاقة إلى أكبر شركائه دون اشتراط نشر إقرار المصالح وفحصه.",
    "He awarded his largest partner the energy ministry without requiring public disclosure."
   ]
  ]
 },
 {
  "title": [
   "ميثاق الحكومة",
   "Coalition pledges"
  ],
  "question": [
   "كيف تتحوّل حماية الأسر إلى التزام قابل للمراجعة؟",
   "How can households tell whether the government kept its promise?"
  ],
  "decisions": [
   [
    "قدّم حماية الأسر والصيانة وأودع احتياطي الصيانة لدى لجنة مشتركة.",
    "He prioritized households and put a joint committee in charge of maintenance reserves."
   ],
   [
    "قدّم حماية الأسر وحصر التمويل بالصيانة دون إقرار احتياطي مشترك.",
    "He prioritized households and funded only maintenance, declining a joint reserve."
   ],
   [
    "اختار حماية الأسر وتمويل الصيانة وحدها ورفض تخصيص احتياطي مشترك.",
    "He put households first and funded maintenance alone, rejecting a joint reserve."
   ]
  ]
 },
 {
  "title": [
   "بلاغ القرابة",
   "A reported family tie"
  ],
  "question": [
   "ما الذي يبرّر إبعاد الوزير مؤقتًا قبل اكتمال الأدلة؟",
   "What warrants a temporary recusal while evidence is incomplete?"
  ],
  "decisions": [
   [
    "نحّى الوزير عن العطاء مؤقتًا وطلب تحقيقًا مستقلًا وحماية الوثائق والمبلّغ.",
    "He secured records, protected the whistleblower and sidelined the minister pending independent review."
   ],
   [
    "انتظر السجل الأصلي وأبقى صلاحيات الوزير دون تجميد إتلاف الوثائق.",
    "He kept the minister in office pending original records, declining a document preservation order."
   ],
   [
    "أبقى الوزير مسؤولًا عن العطاء ورفض منع إتلاف الوثائق أثناء الانتظار.",
    "He kept the minister in charge and declined a freeze on document destruction."
   ]
  ]
 },
 {
  "title": [
   "عقد المحطة الشمسية",
   "Solar plant contract"
  ],
  "question": [
   "كيف تحمي نزاهة العطاء وتضمن استمرار الكهرباء؟",
   "How would you protect the tender process and keep power flowing?"
  ],
  "decisions": [
   [
    "أجاز التنفيذ برقابة مهندس مستقل تختاره هيئة الشراء واشترط نشر شهادات الإنجاز.",
    "He continued work with independent engineering oversight and public completion certificates."
   ],
   [
    "عجّل التوريد ورفض احتجاز جزء من الدفعة ريثما تتّضح الملكية.",
    "He accelerated delivery without withholding payment pending the ownership report."
   ],
   [
    "علّق العقد وأعاد طرح العطاء دون نقل العمال إلى الصيانة.",
    "He suspended the contract and reopened bidding without reassigning workers to maintenance."
   ]
  ]
 },
 {
  "title": [
   "ذروة الطلب على الكهرباء",
   "Peak electricity demand"
  ],
  "question": [
   "من يتحمل كلفة خفض استهلاك الكهرباء؟",
   "Who bears the cost of cutting power use?"
  ],
  "decisions": [
   [
    "عوّض كبار المستهلكين عن خفض استهلاكهم طوعًا بعد تدقيق العدادات.",
    "He paid large users for voluntary cuts after checking their meters."
   ],
   [
    "عرض تعويض كبار المستهلكين عن التوفير الطوعي دون تدقيق العدادات مسبقًا.",
    "He offered to pay large users for voluntary cuts without checking meters first."
   ],
   [
    "فرض انقطاعات متناوبة تشمل المصانع دون ضمان نشر المواعيد والإنذار المبكر.",
    "He scheduled rolling outages including factories without guaranteeing published schedules or advance warnings."
   ]
  ]
 },
 {
  "title": [
   "المضخات والأحياء",
   "Pumps and households"
  ],
  "question": [
   "كيف يؤثر تخصيص الكهرباء للأحياء في كمية مياه الشرب؟",
   "How does supplying homes with electricity affect the water supply?"
  ],
  "decisions": [
   [
    "خصّص أربع وحدات للضخّ وثماني وحدات للأحياء وقبل توقفًا قصيرًا لصيانة الخط.",
    "He assigned four units to pumps and eight to homes, briefly pausing for repairs."
   ],
   [
    "منح المضخات أربع وحدات والأحياء ثماني وحدات وموّل الصيانة مع توقف قصير.",
    "He assigned pumps four units and homes eight, funding repairs during a brief shutdown."
   ],
   [
    "خصّص ثلاث وحدات للضخّ وتسع وحدات للأحياء ورفض استئجار صهاريج إضافية.",
    "He allocated three units to pumps and nine to homes, declining extra tankers."
   ]
  ]
 },
 {
  "title": [
   "حصص المياه",
   "Water allocations"
  ],
  "question": [
   "مَن يتحمل النقص الأكبر في مياه الجفاف؟",
   "Who takes the biggest cut during the drought?"
  ],
  "decisions": [
   [
    "منح الأسر 48 وحدة والري 22 وقيّد تجميع الحصص المتداولة وأتاح الطعن.",
    "He gave households 48 units and irrigation 22, limiting quota accumulation and allowing appeals."
   ],
   [
    "خصّص للأسر 42 وحدة وللري 28 وأقر تسجيل الحصص المستأجرة ونشر إجمالي السحب.",
    "He gave households 42 units and irrigation 28, registering leased quotas and publishing withdrawals."
   ],
   [
    "لبّى طلب الأسر بستين وحدة وترك عشرًا للمزارع ورفض منحة الري بالتنقيط.",
    "He gave households 60 units and farms 10, declining grants for drip irrigation."
   ]
  ]
 },
 {
  "title": [
   "تعرفة الخدمات",
   "Utility bills"
  ],
  "question": [
   "كيف يؤثر ردّ الرسوم للمستأجرين في تأييد الحكومة؟",
   "How do refunds for tenants affect support for the government?"
  ],
  "decisions": [
   [
    "اعتمد تعرفة تصاعدية وموّل عدادات فرعية لتصحيح فواتير المساكن المشتركة.",
    "He introduced tiered rates and funded submeters to correct shared housing bills."
   ],
   [
    "فرض رسمًا موحّدًا وأتاح للأسر المتضررة، ومنها المستأجرون، استرداد الرسوم.",
    "He charged a flat fee and offered refunds to affected households, including tenants."
   ],
   [
    "فرض رسمًا موحّدًا لتمويل الصيانة ورفض فتح باب الاسترداد للأسر المتضررة.",
    "He charged a flat maintenance fee and declined refunds for affected households."
   ]
  ]
 },
 {
  "title": [
   "فجوة الموازنة",
   "Budget shortfall"
  ],
  "question": [
   "من يدفع الآن، ومن يتحمل عبء السداد لاحقًا؟",
   "Who pays now, and who inherits the bill?"
  ],
  "decisions": [
   [
    "فرض رسمًا مؤقتًا على أرباح الشركات الكبرى ورفض تخفيضه بالاقتراض.",
    "He temporarily taxed large firms’ profits and declined to halve the levy through borrowing."
   ],
   [
    "اقترض ست وحدات دون ضرائب جديدة وحجز وحدتين لخدمة القرض.",
    "He borrowed six units without new taxes and reserved two for debt payments."
   ],
   [
    "سدّ الفجوة بضريبة استهلاك عامة ورفض إعفاء السلع الأساسية.",
    "He covered the gap with a consumption tax and declined exemptions for essentials."
   ]
  ]
 },
 {
  "title": [
   "فرص العمل",
   "Job creation"
  ],
  "question": [
   "من يستفيد من الحوافز وعقود الصيانة؟",
   "Who benefits from incentives and maintenance contracts?"
  ],
  "decisions": [
   [
    "استحدث عملًا بلديًا مؤقتًا لصيانة المياه وخصّص حصة مدقّقة للمشروعات الصغيرة.",
    "He created temporary water repair jobs and reserved audited contracts for small businesses."
   ],
   [
    "شغّل عمّالًا مؤقتين لإصلاح الشبكة وأتاح للمشروعات الصغيرة حصة تخضع للتدقيق.",
    "He hired temporary workers for pipe repairs, reserving audited contracts for small businesses."
   ],
   [
    "منح المصانع الموفّرة إعفاءات وراجع شروطها للسماح للورش بالتقدّم.",
    "He offered exemptions to efficient factories and revised eligibility so workshops could apply."
   ]
  ]
 },
 {
  "title": [
   "إضراب عمال الطاقة",
   "Energy workers’ strike"
  ],
  "question": [
   "أيّ عرض يضمن استمرار خدمات الطوارئ؟",
   "Which offer would keep emergency services running?"
  ],
  "decisions": [
   [
    "اقترح بدلًا مرحليًا ووساطة مستقلة وأودع ضمانًا ماليًا ونشر مواعيد الدفع.",
    "He proposed phased payments and independent mediation, securing funds and publishing payment dates."
   ],
   [
    "أجّل الزيادة حتى تتحسّن الإيرادات ورفض لجنة أجور تشارك فيها النقابة.",
    "He deferred raises until revenue improved and declined a wage committee with union participation."
   ],
   [
    "ربط زيادة الأجور بتحسّن الإيرادات دون تشكيل لجنة مشتركة مع النقابة.",
    "He tied raises to revenue recovery without forming a joint union committee."
   ]
  ]
 },
 {
  "title": [
   "حق الاحتجاج",
   "The right to protest"
  ],
  "question": [
   "كيف يستمع المسؤولون إلى المحتجين ويحمون وصول الخدمات؟",
   "How can officials hear protesters and maintain access to services?"
  ],
  "decisions": [
   [
    "عقد جلسة علنية في الساحة ووثّق مطالب الأقاليم في محضر مشترك.",
    "He held a public hearing and recorded regional demands in joint minutes."
   ],
   [
    "تفاوض على ممرّ للخدمات وقبل مراقبًا مدنيًا وطعنًا سريعًا بقيود المسار.",
    "He negotiated a service corridor with civilian oversight and rapid appeals against restrictions."
   ],
   [
    "يسّر التجمّع وفتح ترشيح أعضاء الوفد للقاء البرلمان وأضاف جلسة ثانية.",
    "He facilitated the protest, invited nominations for delegates and added a second parliamentary meeting."
   ]
  ]
 },
 {
  "title": [
   "عودة ملف الطاقة",
   "The contract revisited"
  ],
  "question": [
   "ثبتت القرابة دون إثبات رشوة. ما الذي ينبغي تغييره؟",
   "Kinship is confirmed. Bribery remains unproven. What should change?"
  ],
  "decisions": [
   [
    "أحال الملف لهيئة مستقلة وعيّن بديلًا مؤقتًا ونشر معايير العطاء ومحضرًا منقّحًا.",
    "He commissioned independent review, appointed a substitute and released criteria and redacted minutes."
   ],
   [
    "أبعد الوزير عن الملف واستمع للأطراف دون تكليف خبير مستقل.",
    "He removed the minister from the case and heard all parties without outside experts."
   ],
   [
    "طلب رأيًا عاجلًا من جهة الفصل دون اشتراط توقيع رقابي للصرف.",
    "He requested an urgent ruling without requiring separate oversight approval for payments."
   ]
  ]
 },
 {
  "title": [
   "حكم المحكمة",
   "The court ruling"
  ],
  "question": [
   "كيف تخضع تمديدات العقود لرقابة البرلمان؟",
   "How should parliament oversee contract extensions?"
  ],
  "decisions": [
   [
    "أحال التمديدات منفردة للبرلمان وأعلن أولوية المرافق الأكثر اعتمادًا على الكهرباء.",
    "He referred extensions individually to parliament, publicly prioritizing facilities most reliant on electricity."
   ],
   [
    "طلب تصويت البرلمان على كل تمديد دون نشر معيار أولوية المرافق.",
    "He submitted each extension to parliament without publishing criteria for prioritizing facilities."
   ],
   [
    "عرض كل تمديد على البرلمان ونشر معيارًا يقدّم المرافق شديدة الاعتماد على الكهرباء.",
    "He sought separate parliamentary reviews and published priority criteria for power-dependent facilities."
   ]
  ]
 },
 {
  "title": [
   "التسجيل المجتزأ",
   "The edited recording"
  ],
  "question": [
   "ماذا يمكن قوله للجمهور قبل التحقق من التسجيل الكامل؟",
   "What can officials say before verifying the full recording?"
  ],
  "decisions": [
   [
    "حدّد موعدًا للتحديث وطلب فاحصًا مستقلًا يتفق عليه مجلس الصحافة وهيئة النزاهة.",
    "He set an update date and sought independent review with press and integrity officials."
   ],
   [
    "أصدر بيانًا مؤقتًا وطلب اتفاق جهتي الصحافة والنزاهة على فاحص مستقل.",
    "He issued an interim statement and sought a jointly appointed independent reviewer."
   ],
   [
    "دعا الصحفيين لجلسة الإفادات ورفض توفير شهادات محمية ومحضر منقّح.",
    "He invited reporters to the hearing but declined protected testimony and redacted transcripts."
   ]
  ]
 },
 {
  "title": [
   "إتاحة الوثائق",
   "Access to records"
  ],
  "question": [
   "من يقرر ما يُنشر وما يبقى محجوبًا؟",
   "Who decides what is published and what stays confidential?"
  ],
  "decisions": [
   [
    "نشر العقود ومحاضر التقييم بعد التنقيح دون تمويل هيئة طعن مستقلة.",
    "He released redacted contracts and evaluation records without funding an independent appeals body."
   ],
   [
    "أقرّ مهلة لتسليم الوثائق عند الطلب دون مراجعة آلية للتأخير.",
    "He set a deadline for records requests without automatic reviews of delays."
   ],
   [
    "أتاح الوثائق بالطلب ضمن مهلة ورفض نشر سجلّ الاستجابة ومراجعة التأخير تلقائيًا.",
    "He set disclosure deadlines but declined public response logs and automatic delay reviews."
   ]
  ]
 },
 {
  "title": [
   "خدمات الوافدين",
   "Services for new arrivals"
  ],
  "question": [
   "من يراقب وصول الأموال إلى البلديات الأشد حاجة؟",
   "Who checks that funding reaches the municipalities most in need?"
  ],
  "decisions": [
   [
    "موّل الخدمات بحسب الحاجة وأشرك ممثلين محليين منتخبين في متابعة المنح.",
    "He funded services by need and involved elected local representatives in grant oversight."
   ],
   [
    "ربط منح الصندوق بحاجات البلديات وقبل رقابة ممثليها المنتخبين على التمويل.",
    "He tied grants to municipal needs and accepted oversight by elected local representatives."
   ],
   [
    "موّل الخدمات بحسب الحاجة دون إشراك ممثلي البلديات المنتخبين في الرقابة.",
    "He funded services according to need but declined oversight by elected local representatives."
   ]
  ]
 },
 {
  "title": [
   "سدّ الوادي",
   "The upstream dam"
  ],
  "question": [
   "من يضمن إمدادات المياه أثناء ملء الخزان؟",
   "Who safeguards water supplies while the reservoir fills?"
  ],
  "decisions": [
   [
    "طلب وساطة وجدول ملء مشتركًا وموّل محطتي قياس مع نشر القراءات.",
    "He sought mediation and joint scheduling, funding two monitoring stations with public readings."
   ],
   [
    "دعا إلى وسيط إقليمي وخطة مشتركة لملء السد دون تمويل محطتي قياس.",
    "He sought regional mediation and a joint reservoir schedule without funding monitoring stations."
   ],
   [
    "موّل مصدر مياه بديلًا وأمهل لجنة مشتركة أسبوعين قبل حسم التحكيم.",
    "He funded an alternative supply and gave negotiators two weeks before deciding on arbitration."
   ]
  ]
 },
 {
  "title": [
   "الامتياز الاستثماري",
   "A 30-year concession"
  ],
  "question": [
   "ما الذي يمكن أن تخسره الحكومة مقابل دفعة أكبر اليوم؟",
   "What might the government give up for a larger payment today?"
  ],
  "decisions": [
   [
    "احتفظ بملكية الدولة وقبل دفعة أصغر مقابل مراجعة الأسعار وتعويض الخروج.",
    "He retained state ownership and traded upfront revenue for price reviews and exit compensation."
   ],
   [
    "طرح لكل من الميناء والطاقة والاتصالات عطاءً مستقلًا ورفض تحمّل كلفة الضمان.",
    "He separated port, energy and telecom tenders and declined the proposed guarantee costs."
   ],
   [
    "قبل الامتياز الموحّد مع ملكية الدولة ورفض تقليص الدفعة لإضافة ضمانات.",
    "He kept state ownership and accepted one concession without trading upfront revenue for safeguards."
   ]
  ]
 },
 {
  "title": [
   "اتفاق حوض الوادي",
   "River basin agreement"
  ],
  "question": [
   "كيف يعرف الطرفان أن المياه المتفق عليها وصلت؟",
   "How can both sides verify that the agreed water arrived?"
  ],
  "decisions": [
   [
    "اعتمد حصصًا موسمية وبيانات يومية وموّل خبيرًا مستقلًا لتسوية اختلاف القياسات.",
    "He set seasonal quotas, shared daily data and funded independent review of conflicting measurements."
   ],
   [
    "ضمن حدًا أدنى للشرب وحصة للجريان البيئي وسجلًا أسبوعيًا للقياس.",
    "He protected drinking water and environmental flows and required weekly measurement records."
   ],
   [
    "طلب وقف الملء مؤقتًا ومراجعة إقليمية ورفض تمويل طاقة بديلة لدولة المنبع.",
    "He sought a filling pause and regional review, declining to fund alternative energy upstream."
   ]
  ]
 },
 {
  "title": [
   "التصويت على الثقة",
   "Confidence vote"
  ],
  "question": [
   "أيّ كتلة ستنضم إلى الحكومة، وأيّها قد تنسحب؟",
   "Which bloc might join the government, and which might leave?"
  ],
  "decisions": [
   [
    "عرض ميثاقًا لحماية النهر ورقابة مستقلة دون تخصيص أموال إضافية.",
    "He proposed a river protection charter and independent oversight without additional funding."
   ],
   [
    "اتفق مع كتلة التنمية على التشغيل وتجميد الإنفاق دون استثناء برنامج الشباب.",
    "He secured a jobs pact with Development and froze spending without a youth exemption."
   ],
   [
    "عرض دعمًا اجتماعيًا بضريبة أرباح مؤقتة ورفض تقصير مدّتها بتمويل من الخزينة.",
    "He proposed a temporary tax on profits to fund benefits without a treasury contribution."
   ]
  ]
 },
 {
  "title": [
   "الحساب الختامي",
   "Closing the books"
  ],
  "question": [
   "ما الالتزامات التي يحقّ لحكومة تصريف الأعمال أن تقطعها؟",
   "What commitments can a caretaker government make?"
  ],
  "decisions": [
   [
    "أقرّ خطة سداد وإصلاح للشبكات لثلاث سنوات دون تأجيل التوسعة.",
    "He approved a three-year repayment and network repair plan without postponing expansion."
   ],
   [
    "أعلن نتائج التدقيق وميّز الوعود التي تفتقر للتمويل دون عقد جلسة إضافية.",
    "He published audited accounts and identified unfunded pledges without an additional hearing."
   ],
   [
    "قدّم تقريرًا مرحليًا وراجع التزاماته مع الأقاليم دون نشر كشوف المصروفات المثبتة.",
    "He reviewed existing regional commitments in an interim report without releasing verified spending statements."
   ]
  ]
 },
 {
  "title": [
   "المناظرة",
   "Closing debate"
  ],
  "question": [
   "أيّ وعد حكومي يمكن اختباره بالأرقام؟",
   "Which government promise can be checked against the figures?"
  ],
  "decisions": [
   [
    "قارن حصيلته ببديل محدود الكلفة وفصل الافتراضات عن نتائج التنفيذ.",
    "He compared outcomes with a low-cost alternative, separating assumptions from actual results."
   ],
   [
    "وقّع ميثاقًا لقياس الخدمات وخصّص موارد للتحقق ونشر النتائج حسب الإقليم.",
    "He signed a service quality pact, funding verification and regional reporting."
   ],
   [
    "عرض حصيلته وأقرّ بالتقصير ورفض التحقق المباشر وتخصيص وقت متساوٍ للرد.",
    "He acknowledged shortcomings but declined live verification and equal response time."
   ]
  ]
 },
 {
  "title": [
   "الاقتراع",
   "Election day"
  ],
  "question": [
   "كيف تحمي كل حكومة استقلال البتّ في الشكاوى؟",
   "How does each government safeguard independent review of complaints?"
  ],
  "decisions": [
   [
    "موّل وحدة شكاوى مستقلة لسنوات وقدّم نقاط المراجعة على شراء التجهيزات.",
    "He funded an independent complaints unit for several years, prioritizing review desks over equipment."
   ],
   [
    "دعم مدقّقي الهيئة لوجستيًا وأتاح منصة إحاطات تديرها وفق جدول معلن.",
    "He supported election auditors and provided a commission-led briefing platform with a public schedule."
   ],
   [
    "وفّر التجهيزات والنقل للمدقّقين ورفض إضافة منصة للإحاطات المجدولة.",
    "He provided equipment and transport for auditors but declined a scheduled briefing platform."
   ]
  ]
 }
];
  // End of each week: parliamentary support, public trust and public debt.
  const series = [[[63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 75, 75, 75, 75], [65, 69, 71, 71, 71, 73, 73, 73, 75, 75, 75, 76, 71, 71, 72, 79, 79, 81, 83, 83, 80, 80, 83, 87], [45, 45, 45, 45, 45, 45, 45, 46, 48, 55, 59, 62, 64, 65, 68, 71, 75, 77, 79, 79, 79, 80, 80, 84]], [[63, 63, 63, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 80, 55, 55, 55, 55, 60, 60, 60, 60], [65, 69, 65, 65, 65, 65, 65, 63, 66, 64, 61, 55, 46, 46, 44, 46, 46, 48, 48, 48, 45, 43, 47, 49], [45, 45, 45, 45, 45, 45, 45, 45, 51, 55, 55, 58, 58, 60, 63, 64, 67, 67, 71, 71, 71, 71, 76, 78]], [[63, 63, 55, 55, 55, 55, 55, 55, 35, 35, 35, 35, 35, 35, 35, 35, 35, 35, 60, 60, 35, 35, 35, 35], [65, 66, 62, 62, 60, 60, 57, 50, 43, 41, 38, 33, 21, 18, 12, 10, 10, 10, 10, 10, 3, 0, 3, 0], [45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 48, 48, 48, 48, 48, 48, 48]]];
  const names = [['أحمد','Ahmed'],['نضال','Nidal'],['سامر','Samer']];
  const measures = [
    ['تأييد البرلمان','MPs in support'],
    ['الثقة الشعبية','Public trust'],
    ['الدين العام','Public debt']
  ];
  const unit = [['نائبًا','MPs'],['من 100','out of 100'],['مؤشر الدين','debt index']];
  const moments = [[1,'التشكيل','Coalition'],[3,'البلاغ','Allegation'],[8,'التعرفة','Fees'],[13,'التحقيق','Inquiry'],[21,'الثقة','Confidence'],[24,'الانتخابات','Election']];
  const colors = ['#00766e','#3f59a0','#b04926'];
  const explanation = [
    ['احتفظ بالعدالة الاجتماعية والمستقلين، وانضمّت كتلة البيئة. فاز حزبه بأغلبية منفردة، مع أعلى دين ختامي بين الحكومات الثلاث.','He kept Social Justice and the Independents, then gained the Greens. His party won a majority, with the highest closing debt of the three.'],
    ['كسب 25 صوتًا من التنمية وخسر 20 من العدالة الاجتماعية. احتفظ بالثقة، ثم عجز حزبه عن بلوغ الأغلبية بمقعد واحد.','He gained 25 Development votes and lost 20 from Social Justice. He survived the vote, but his party finished one seat short of a majority.'],
    ['دخل الجلسة بـ60 صوتًا، فخسر دعم التنمية ولم يستعد العدالة الاجتماعية. أكمل الأسابيع الثلاثة الأخيرة بصلاحيات تصريف الأعمال.','He entered with 60 votes, lost Development and failed to win back Social Justice. He spent the last three weeks in a caretaker role.']
  ];
  const fate = [['أغلبية منفردة','Outright majority'],['يحتاج إلى شريك','Needs a partner'],['حكومة تصريف أعمال','Caretaker government']];
  const election = [75,50,21];
  const originals = series.map((s,i)=>[s[0][20], election[i], s[1][23],s[2][23]]);
  const outcomes = [['أصوات الثقة','Confidence votes'],['مقاعد الحزب','Party seats'],['الثقة الشعبية','Public trust'],['الدين العام','Public debt']];
  // Illustrative single-decision replays. Only the four final indicators are shown.
  const alternatives = [
    {leader:2, week:8, action:['استرداد الرسم للأسر المتضررة','Refund affected households'], values:[55,30,8,51],
     reading:['أبقى سامر الرسم الموحّد وأتاح الاسترداد. استعاد عشرين صوتًا من العدالة الاجتماعية فنجت حكومته، وبقي الحزب دون أغلبية انتخابية.','Samer kept the flat fee but allowed refunds. The 20 Social Justice votes saved his government, though his party still fell short of an electoral majority.']},
    {leader:2, week:21, action:['ميثاق تشغيل مع التنمية','Jobs pact with Development'], values:[60,29,0,48],
     reading:['لو اختار سامر ميثاق التشغيل دون تعديل بدلًا من ضريبة الأرباح، لاحتفظ بدعم التنمية. تبقى الثقة الشعبية عند الصفر رغم نجاة الحكومة.','A jobs pact without an amendment in place of the profits levy would retain Development’s support. Samer would survive the vote, yet public trust would end at zero.']},
    {leader:1,week:8,action:['تعرفة تصاعدية وعدادات فرعية','Tiered fees and submeters'],values:[80,54,55,79],
     reading:['استبدل نضال الرسم الموحّد بتعرفة تحمي الشريحة الأولى وتمويل عدادات فرعية. يتجاوز حزبه عتبة الأغلبية بأربعة وخمسين مقعدًا، مع زيادة نقطة في الدين.','Replacing the refundable flat fee with a protected first tier and submeters gives Nidal’s party 54 seats, enough to govern alone. Debt rises by one point.']},
    {leader:0,week:8,action:['رسم موحّد بلا استرداد','Flat fee without refunds'],values:[55,69,76,80],
     reading:['يخفض الرسم الموحّد بلا استرداد دين أحمد مقارنةً بالتعرفة التصاعدية، لكنه يكلّفه عشرين صوتًا في البرلمان وستة مقاعد انتخابية. تبقى لديه أغلبية.','A flat fee without refunds reduces debt compared with Ahmed’s original tiered pricing. He loses 20 parliamentary votes and six election seats but retains a majority.']}
  ];
  const id = key => document.getElementById(key);
  const selectWeek = id('weekList'), slider = id('weekSlider'), scenario=id('scenario');
  const params = new URLSearchParams(location.search);
  const valid = Number(params.get('week'));
  let w = Number.isInteger(valid) && valid>0 && valid<=24 ? valid : 21;
  const keys=['support','trust','debt'];
  let metric=Math.max(0,keys.indexOf(params.get('metric')));
  const cases=['refund','jobs','meters','flat'];
  let alternative=Math.max(0,cases.indexOf(params.get('case')));
  let english=false;
  const t=pair=>pair[english?1:0];
  const weekLabel=n=>t(['الأسبوع ','Week '])+n;
  const seats=n=>t([n+' مقعدًا',n+' seats']);
  const badges=i=>'<span aria-hidden="true" class="shape s'+i+'"></span>';
  function remember(){
    if(!/^https?:$/.test(location.protocol)) return;
    const loc=new URL(location.href);
    loc.searchParams.set('week',w);
    if(metric)loc.searchParams.set('metric',keys[metric]);else loc.searchParams.delete('metric');
    if(alternative)loc.searchParams.set('case',cases[alternative]);else loc.searchParams.delete('case');
    history.replaceState(null,'',loc);
  }
  function switchWeek(n,save=true){
    w=Math.min(24,Math.max(1,n));
    const data=summaries[w-1];
    slider.value=selectWeek.value=String(w);
    const title=weekLabel(w)+' · '+t(data.title);
    id('weekTitle').textContent=title;
    id('question').textContent=t(data.question);
    id('earlier').disabled=w===1;
    id('later').disabled=w===24;
    id('jumps').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.value===w)));
    id('metricTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(+b.value===metric)));
    id('paths').innerHTML=names.map((nm,i)=>{
      const current=series[i][metric][w-1];
      return '<article style="--gov:'+colors[i]+'"><div class="path-head"><h4>'+badges(i)+t(nm)+'</h4><div class="metric-value"><b>'+current+'</b><span>'+t(unit[metric])+'</span></div></div><p>'+t(data.decisions[i])+'</p></article>';
    }).join('');
    slider.setAttribute('aria-valuetext',title+' · '+t(measures[metric])+' · '+names.map((pair,i)=>t(pair)+' '+series[i][metric][w-1]).join(', '));
    id('plotNote').textContent=t([
      ['عدد النواب المؤيدين عند إقفال الأسبوع. الخط المنقّط عند 51، عتبة الأغلبية.','Support at each week’s close. The dotted line marks the 51-vote majority.'],
      ['الثقة الشعبية عند إقفال كل أسبوع، من صفر إلى مئة.','Public trust at the end of each week, on a scale of 0 to 100.'],
      ['مؤشر الدين العام عند إقفال كل أسبوع. ارتفاع الخط يعني مديونية أكبر.','Closing public debt index each week. A higher line means more debt.']
    ][metric]);
    plot();
    if(save) remember();
  }
  function marker(i,x,y,r){
    const base=' fill="'+colors[i]+'" stroke="#fffefa" stroke-width="1.8"';
    if(i===0) return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+base+'/>';
    return '<rect x="'+(x-r*.85)+'" y="'+(y-r*.85)+'" width="'+1.7*r+'" height="'+1.7*r+'" transform="rotate('+(i===2?45:0)+' '+x+' '+y+')"'+base+'/>';
  }
  function plot(){
    const svg=id('lines'), W=svg.clientWidth, H=svg.clientHeight;
    if(!W || !H)return;
    const hi=metric===1?100:90, lo=metric===0?30:metric===2?30:0;
    const ticks=metric===1?[0,25,50,75,100]:metric===0?[30,51,70,90]:[30,50,70,90];
    const x=n=>(english?(n-1)/23:1-(n-1)/23)*W;
    const y=v=>10+(hi-v)/(hi-lo)*(H-32);
    const labels=W<480?[1,6,12,18,24]:[1,3,5,8,10,13,16,18,21,24];
    let out='';
    for(const v of ticks){
      const special=metric===0 && v===51;
      out+='<path d="M0 '+y(v)+'H'+W+'" stroke="'+(special?'#947038':'#d5dfdc')+'" '+(special?'stroke-dasharray="4 4"':'')+'/>';
      out+='<text x="'+(english?-10:W+10)+'" text-anchor="'+(english?'end':'start')+'" y="'+(y(v)+4)+'" fill="'+(special?'#865b18':'#536872')+'">'+v+'</text>';
    }
    for(const n of labels)if(Math.abs(x(n)-x(w))>22)out+='<text x="'+x(n)+'" y="'+(H-1)+'" text-anchor="middle" fill="#526972">'+n+'</text>';
    out+='<path d="M'+x(w)+' 3 V'+(H-16)+'" stroke="#1e414a" opacity=".55" stroke-width="1.4"/><rect x="'+(x(w)-14)+'" y="'+(H-15)+'" width="28" height="21" rx="6" fill="#143844"/><text x="'+x(w)+'" y="'+(H-1)+'" fill="#fff" font-weight="bold" text-anchor="middle">'+w+'</text>';
    const pts=series.map(s=>s[metric]);
    for(let i=0;i<3;i++){
      const points=pts[i].map((v,j)=>x(j+1)+','+y(v)).join(' ');
      out+='<polyline points="'+points+'" stroke="'+colors[i]+'" fill="none" stroke-width="2.7" stroke-dasharray="'+['none','9 4','2 4'][i]+'"/>';
    }
    pts.forEach((s,i)=>{
      const v=s[w-1],others=pts.filter(a=>a[w-1]===v).length;
      const r=others>1 ? 9.4-pts.slice(0,i).filter(a=>a[w-1]===v).length*2.9 : 6;
      out+=marker(i,x(w),y(v),r);
    });
    svg.innerHTML=out;
  }
  function parliament(n){
    const dots=[];
    [14,17,20,23,26].forEach((size,row)=>{
      const r=43+row*10;
      for(let i=0;i<size;i++){
        const rad=(i+.5)/size*Math.PI;
        dots.push({x:90+r*Math.cos(rad)*(english?1:-1),y:89-r*Math.sin(rad),rad});
      }
    });
    dots.sort((a,b)=>b.rad-a.rad);
    return '<svg class="parliament" aria-hidden="true" viewBox="0 0 180 98">'+dots.map((d,i)=>'<circle cx="'+d.x.toFixed(2)+'" cy="'+d.y.toFixed(2)+'" r="3.5" fill="'+(i<n?'var(--tint)':'#40606b')+'"/>').join('')+'<text x="90" y="85" text-anchor="middle" fill="white">'+n+'</text></svg>';
  }
  function results(){
    id('outcomeCards').innerHTML=names.map((nm,i)=>'<article style="--tint:'+['#69e0c7','#aabefe','#ffa989'][i]+'"><h3>'+t(nm)+'</h3>'+parliament(election[i])+'<div class="chamber-label">'+t(['مقاعد الحزب من 100','Party seats out of 100'])+'</div><div class="mandate">'+t(fate[i])+'</div><div class="final-stats">'+[0,2,3].map(k=>'<div><strong>'+originals[i][k]+'</strong><span>'+t(outcomes[k])+'</span></div>').join('')+'</div><p>'+t(explanation[i])+'</p></article>').join('');
  }
  function replay(){
    const a=alternatives[alternative], orig=originals[a.leader];
    scenario.value=String(alternative);
    id('changeResult').innerHTML='<table><caption>'+t(names[a.leader])+' · '+weekLabel(a.week)+'</caption><thead><tr><th scope="col">'+t(['المؤشر','Indicator'])+'</th><th scope="col">'+t(['الأصلي','Original'])+'</th><th scope="col">'+t(['البديل','Alternative'])+'</th><th scope="col">'+t(['الفرق','Change'])+'</th></tr></thead><tbody>'+a.values.map((v,k)=>{
      const change=v-orig[k];
      return '<tr><th scope="row">'+t(outcomes[k])+'</th><td>'+orig[k]+'</td><td>'+v+'</td><td><bdi dir="ltr">'+(change>0?'+':'')+change+'</bdi></td></tr>';
    }).join('')+'</tbody></table><p>'+t(a.reading)+'</p>';
  }
  function language(isEnglish){
    english=isEnglish;
    selectWeek.replaceChildren(...summaries.map((s,i)=>new Option(weekLabel(i+1)+' · '+t(s.title),i+1)));
    id('jumps').innerHTML=moments.map(([n,...title])=>'<button value="'+n+'"><span>'+n+'</span>'+t(title)+'</button>').join('');
    id('metricTabs').innerHTML=measures.map((m,i)=>'<button value="'+i+'">'+t(m)+'</button>').join('');
    scenario.replaceChildren(...alternatives.map((a,i)=>new Option(t(names[a.leader])+' · '+weekLabel(a.week)+' · '+t(a.action),i)));
    switchWeek(w,false);results();replay();
  }
  id('earlier').onclick=()=>switchWeek(w-1);
  id('later').onclick=()=>switchWeek(w+1);
  selectWeek.onchange=()=>switchWeek(+selectWeek.value);
  slider.oninput=()=>switchWeek(+slider.value,false);
  slider.onchange=remember;
  id('jumps').onclick=e=>{const b=e.target.closest('button');if(b)switchWeek(+b.value)};
  id('metricTabs').onclick=e=>{const b=e.target.closest('button');if(b){metric=+b.value;switchWeek(w)}};
  scenario.onchange=()=>{alternative=+scenario.value;replay();remember()};
  if(window.ResizeObserver)new ResizeObserver(plot).observe(id('lines'));
  else window.addEventListener('resize', plot);
  return {language};
})();
