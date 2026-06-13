// ============================================================
// COMPUTER NETWORKS QUIZ DATA - ALL 4 ASSESSMENTS
// Each question has: id, question, options, correct answer,
// Arabic explanation, and why each wrong answer is wrong
// ============================================================

const QUIZ_DATA = {

// =====================================================
// ASSESSMENT 1 - 19/02/2026 - OSI Model & Basics
// =====================================================
assessment1: {
  title: "Assessment 1",
  subtitle: "OSI Model, Network Basics & Components",
  date: "19/02/2026",
  color: "#6366f1",
  mcq: [
    {
      id: "1.1", q: "TCP and UDP are ........................ layer protocols",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 3,
      exp: "بروتوكولات TCP و UDP بيشتغلوا في <strong>طبقة النقل (Transport Layer)</strong> - Layer 4. دي الطبقة المسؤولة عن نقل البيانات بين الأجهزة من طرف لطرف.",
      wrongExp: {0:"Data Link (Layer 2) مسؤولة عن نقل الفريمات بين أجهزة متجاورة مباشرة زي السويتش والكمبيوتر",1:"Network (Layer 3) مسؤولة عن التوجيه (Routing) وبتستخدم IP مش TCP/UDP",2:"Application (Layer 7) دي طبقة التطبيقات زي HTTP و FTP"}
    },
    {
      id: "1.2", q: "IPv4, ICMP and IPv6 are ....................... layer protocols",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 1,
      exp: "IPv4 و ICMP و IPv6 كلهم بروتوكولات <strong>طبقة الشبكة (Network Layer)</strong> - Layer 3. دي الطبقة المسؤولة عن العنونة المنطقية والتوجيه.",
      wrongExp: {0:"Data Link بتستخدم بروتوكولات زي Ethernet مش IP",2:"Application بتستخدم HTTP, FTP, SMTP",3:"Transport بتستخدم TCP و UDP"}
    },
    {
      id: "1.3", q: "FTP, HTTP and SMTP are ........................ layer protocols",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 2,
      exp: "FTP (نقل ملفات) و HTTP (تصفح ويب) و SMTP (إيميل) كلهم بروتوكولات <strong>طبقة التطبيقات (Application Layer)</strong> - Layer 7. دي الطبقة اللي بتتعامل مع المستخدم مباشرة.",
      wrongExp: {0:"Data Link مش بتتعامل مع تطبيقات المستخدم",1:"Network مسؤولة عن IP و التوجيه",3:"Transport مسؤولة عن TCP و UDP"}
    },
    {
      id: "1.4", q: "Ethernet, FDDI are ........................ layer protocols",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 0,
      exp: "Ethernet و FDDI بروتوكولات <strong>طبقة ربط البيانات (Data Link Layer)</strong> - Layer 2. دي الطبقة اللي بتتحكم في كيفية وضع البيانات على الوسط المادي.",
      wrongExp: {1:"Network بتستخدم IP مش Ethernet",2:"Application بتستخدم HTTP و FTP",3:"Transport بتستخدم TCP و UDP"}
    },
    {
      id: "1.5", q: "Frame is the general term for the PDU used at the ....................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 0,
      exp: "الـ <strong>Frame</strong> هو اسم وحدة البيانات (PDU) في <strong>طبقة Data Link</strong> - Layer 2. كل طبقة ليها اسم مختلف لوحدة البيانات.",
      wrongExp: {1:"في Network الـ PDU اسمه Packet",2:"في Application الـ PDU اسمه Data/PDU",3:"في Transport الـ PDU اسمه Segment"}
    },
    {
      id: "1.6", q: "Packet is the general term for the PDU used at the ...................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 1,
      exp: "الـ <strong>Packet</strong> هو اسم وحدة البيانات في <strong>طبقة الشبكة (Network)</strong> - Layer 3. يعني لما البيانات تتغلف بـ IP Header بتبقى Packet.",
      wrongExp: {0:"في Data Link اسمه Frame",2:"في Application اسمه Data/PDU",3:"في Transport اسمه Segment"}
    },
    {
      id: "1.7", q: "Segment is the general term for the PDU used at the ...................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 3,
      exp: "الـ <strong>Segment</strong> هو اسم وحدة البيانات في <strong>طبقة النقل (Transport)</strong> - Layer 4. لما البيانات تتغلف بـ TCP/UDP Header بتبقى Segment.",
      wrongExp: {0:"في Data Link اسمه Frame",1:"في Network اسمه Packet",2:"في Application اسمه Data/PDU"}
    },
    {
      id: "1.8", q: "Data is the general term for the PDU used at the ...................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 2,
      exp: "الـ <strong>Data (أو PDU)</strong> هو اسم وحدة البيانات في <strong>طبقة التطبيقات (Application)</strong> - Layer 7. دي البيانات الأصلية قبل ما تتغلف بأي Header.",
      wrongExp: {0:"في Data Link اسمه Frame",1:"في Network اسمه Packet",3:"في Transport اسمه Segment"}
    },
    {
      id: "1.9", q: "Hub is working in the ...................... layer.",
      opts: ["Data link", "Network", "Physical", "Transport"], correct: 2,
      exp: "الـ <strong>Hub</strong> بيشتغل في <strong>الطبقة الفيزيائية (Physical Layer)</strong> - Layer 1. لأنه بس بيعمل تكرار للإشارة الكهربائية لكل البورتات من غير ما يفهم أي حاجة عن البيانات.",
      wrongExp: {0:"Data Link دي طبقة السويتش اللي بيفهم MAC addresses",1:"Network دي طبقة الراوتر",3:"Transport دي طبقة TCP و UDP"}
    },
    {
      id: "1.10", q: "Switch is working in the ...................... layer.",
      opts: ["Data link", "Network", "Physical", "Transport"], correct: 0,
      exp: "الـ <strong>Switch</strong> بيشتغل في <strong>طبقة ربط البيانات (Data Link)</strong> - Layer 2. بيستخدم MAC Address عشان يعرف يوجه الفريم للبورت الصح.",
      wrongExp: {1:"Network دي طبقة الراوتر اللي بيستخدم IP",2:"Physical دي طبقة الهب اللي بس بيكرر الإشارة",3:"Transport دي طبقة TCP/UDP"}
    },
    {
      id: "1.11", q: "Router is working in the ...................... layer.",
      opts: ["Data link", "Network", "Physical", "Transport"], correct: 1,
      exp: "الـ <strong>Router</strong> بيشتغل في <strong>طبقة الشبكة (Network)</strong> - Layer 3. بيستخدم IP Address عشان يعرف يوجه الباكت لأحسن مسار.",
      wrongExp: {0:"Data Link دي طبقة السويتش",2:"Physical دي طبقة الهب",3:"Transport دي طبقة بروتوكولات النقل"}
    },
    {
      id: "1.12", q: "Wired and wireless communications is working in the ...................... layer.",
      opts: ["Data link", "Network", "Physical", "Transport"], correct: 2,
      exp: "الاتصالات السلكية واللاسلكية بتشتغل في <strong>الطبقة الفيزيائية (Physical)</strong> - Layer 1. دي الطبقة المسؤولة عن نقل الإشارات الكهربائية أو الضوئية أو اللاسلكية.",
      wrongExp: {0:"Data Link بتتعامل مع الفريمات مش الإشارات الفيزيائية",1:"Network بتتعامل مع التوجيه والعنونة المنطقية",3:"Transport بتتعامل مع نقل البيانات من طرف لطرف"}
    },
    {
      id: "1.13", q: "The IP address is a ....................... address.",
      opts: ["correlation", "logical", "Physical", "bridge"], correct: 1,
      exp: "عنوان الـ <strong>IP</strong> هو عنوان <strong>منطقي (Logical)</strong> لأنه بيتغير حسب الشبكة اللي الجهاز متوصل بيها. ممكن تغيره يدوي أو يتعين تلقائي عن طريق DHCP.",
      wrongExp: {0:"correlation مش مصطلح صحيح للعنونة",2:"Physical ده عنوان MAC اللي بيبقى ثابت في كارت الشبكة",3:"bridge مش نوع عنوان"}
    },
    {
      id: "1.14", q: "The MAC address is a ....................... address.",
      opts: ["correlation", "logical", "Physical", "bridge"], correct: 2,
      exp: "عنوان الـ <strong>MAC</strong> هو عنوان <strong>فيزيائي (Physical)</strong> لأنه بيتحرق في كارت الشبكة (NIC) من المصنع ومش بيتغير. طوله 48 بت وبيتكتب بالـ Hexadecimal.",
      wrongExp: {0:"correlation مش مصطلح صحيح",1:"Logical ده عنوان IP اللي ممكن يتغير",3:"bridge مش نوع عنوان"}
    },
    {
      id: "1.15", q: "The encapsulation process is done during ......................... data",
      opts: ["receiving", "Sending", "clearing", "setting"], correct: 1,
      exp: "عملية <strong>التغليف (Encapsulation)</strong> بتتم عند <strong>الإرسال (Sending)</strong>. كل طبقة بتضيف Header خاص بيها على البيانات قبل ما تنزل للطبقة اللي تحتها.",
      wrongExp: {0:"عند الاستقبال بيحصل Decapsulation (فك التغليف) مش تغليف",2:"clearing مش عملية متعلقة بالتغليف",3:"setting مش عملية متعلقة بالتغليف"}
    },
    {
      id: "1.16", q: "The decapsulation process is done during ......................... data",
      opts: ["receiving", "Sending", "clearing", "setting"], correct: 0,
      exp: "عملية <strong>فك التغليف (Decapsulation)</strong> بتتم عند <strong>الاستقبال (Receiving)</strong>. كل طبقة بتشيل الـ Header الخاص بيها وتطلع البيانات للطبقة اللي فوقها.",
      wrongExp: {1:"عند الإرسال بيحصل Encapsulation (تغليف)",2:"clearing مش عملية متعلقة",3:"setting مش عملية متعلقة"}
    },
    {
      id: "1.17", q: "Each web browser should use ...................... in Application layer.",
      opts: ["FTP", "HTTP", "SMTP", "TELNET"], correct: 1,
      exp: "كل متصفح ويب لازم يستخدم بروتوكول <strong>HTTP (HyperText Transfer Protocol)</strong>. ده البروتوكول المسؤول عن نقل صفحات الويب بين السيرفر والمتصفح.",
      wrongExp: {0:"FTP لنقل الملفات مش لتصفح الويب",2:"SMTP لإرسال الإيميلات",3:"TELNET للدخول عن بعد على جهاز تاني"}
    },
    {
      id: "1.18", q: "To send or receive mail, you should use ....................... in Application layer.",
      opts: ["FTP", "HTTP", "SMTP", "TELNET"], correct: 2,
      exp: "لإرسال أو استقبال البريد الإلكتروني بنستخدم <strong>SMTP (Simple Mail Transfer Protocol)</strong>. ده البروتوكول المخصص لنقل رسائل الإيميل.",
      wrongExp: {0:"FTP لنقل الملفات",1:"HTTP لتصفح الويب",3:"TELNET للدخول عن بعد"}
    },
    {
      id: "1.19", q: "To remote login to another host, you should use ....................in Application layer.",
      opts: ["FTP", "HTTP", "SMTP", "TELNET"], correct: 3,
      exp: "للدخول عن بعد على جهاز تاني بنستخدم <strong>TELNET</strong>. ده البروتوكول اللي بيسمحلك تتحكم في جهاز من بعيد عن طريق سطر الأوامر.",
      wrongExp: {0:"FTP لنقل الملفات",1:"HTTP لتصفح الويب",2:"SMTP للإيميل"}
    },
    {
      id: "1.20", q: "To upload or download file, you should use ....................... in Application layer.",
      opts: ["FTP", "HTTP", "SMTP", "TELNET"], correct: 0,
      exp: "لرفع أو تحميل الملفات بنستخدم <strong>FTP (File Transfer Protocol)</strong>. ده البروتوكول المخصص لنقل الملفات بين الأجهزة.",
      wrongExp: {1:"HTTP لتصفح الويب (ممكن ينقل ملفات بس مش متخصص زي FTP)",2:"SMTP للإيميل",3:"TELNET للدخول عن بعد"}
    },
    {
      id: "1.21", q: "Computer ______ is a group of components or devices which are connected together to give the user a certain service",
      opts: ["graphics", "vision", "Network", "architecture"], correct: 2,
      exp: "<strong>شبكة الحاسوب (Computer Network)</strong> هي مجموعة من الأجهزة المتصلة ببعضها عشان تقدم خدمة معينة للمستخدم.",
      wrongExp: {0:"Computer graphics متعلقة بالرسومات مش الشبكات",1:"Computer vision متعلقة بالذكاء الاصطناعي",3:"Computer architecture متعلقة بتصميم المعالجات والأجهزة"}
    },
    {
      id: "1.22", q: "The routers, switches, hubs, NICs are ______",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 2,
      exp: "الراوترات والسويتشات والهبات وكروت الشبكة كلها <strong>أجهزة شبكة (Network Devices)</strong>. دي الأجهزة اللي بتربط الأجهزة ببعضها وبتوجه البيانات.",
      wrongExp: {0:"End devices هي أجهزة المستخدم النهائي زي الكمبيوتر والموبايل",1:"Connectivity هي الوسائط زي الكابلات والواي فاي",3:"الإجابة موجودة"}
    },
    {
      id: "1.23", q: "The source of application, such 'HTTP, SMTP, Telnet' is working at ______",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 0,
      exp: "مصدر التطبيقات زي HTTP و SMTP بيشتغل على <strong>أجهزة المستخدم النهائي (End Devices)</strong>. لأن المستخدم هو اللي بيفتح المتصفح أو الإيميل على جهازه.",
      wrongExp: {1:"Connectivity هي الوسائط مش مصدر التطبيقات",2:"Network devices بتوجه البيانات مش بتشغل التطبيقات",3:"الإجابة موجودة"}
    },
    {
      id: "1.24", q: "The Wireless and cables are ______",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 1,
      exp: "الاتصالات اللاسلكية والكابلات هي <strong>وسائل الاتصال (Connectivity)</strong>. دي الوسائط اللي بتنقل البيانات بين الأجهزة.",
      wrongExp: {0:"End devices هي أجهزة المستخدم",2:"Network devices هي أجهزة الشبكة زي الراوتر",3:"الإجابة موجودة"}
    },
    {
      id: "1.25", q: "..................... is used to interconnect different computers together.",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 2,
      exp: "<strong>أجهزة الشبكة (Network Devices)</strong> هي اللي بتربط الكمبيوترات ببعضها. زي السويتش والراوتر والهب.",
      wrongExp: {0:"End devices هي الأجهزة نفسها مش اللي بتربطها",1:"Connectivity هي الوسائط (الكابلات) مش الأجهزة اللي بتربط",3:"الإجابة موجودة"}
    },
    {
      id: "1.26", q: "Computers, Network printers, VoIP phones and PDAs are ______",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 0,
      exp: "الكمبيوترات والطابعات وتليفونات VoIP والـ PDAs كلها <strong>أجهزة مستخدم نهائي (End Devices)</strong>. دي الأجهزة اللي بيستخدمها الناس مباشرة.",
      wrongExp: {1:"Connectivity هي الكابلات والوسائط",2:"Network devices هي أجهزة التوجيه والربط",3:"الإجابة موجودة"}
    },
    {
      id: "1.27", q: "................. is the media that physically connect the computers and network devices.",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 1,
      exp: "<strong>Connectivity (وسائل الاتصال)</strong> هي الوسائط اللي بتربط الأجهزة فيزيائياً ببعضها. زي الكابلات والواي فاي.",
      wrongExp: {0:"End devices هي أجهزة المستخدم",2:"Network devices هي أجهزة الشبكة مش الوسائط",3:"الإجابة موجودة"}
    },
    {
      id: "1.28", q: "Metallic wires, Fiber optics, and Wireless are ______",
      opts: ["End devices", "Connectivity", "Network devices", "Non is correct"], correct: 1,
      exp: "الأسلاك المعدنية والألياف البصرية واللاسلكي كلهم <strong>وسائل اتصال (Connectivity)</strong>. دي الوسائط اللي بتنقل الإشارات بين الأجهزة.",
      wrongExp: {0:"End devices هي أجهزة المستخدم",2:"Network devices هي أجهزة زي الراوتر والسويتش",3:"الإجابة موجودة"}
    },
    {
      id: "1.29", q: "The way of connecting devices together is the network ...................",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 2,
      exp: "طريقة ربط الأجهزة ببعضها اسمها <strong>topology (التوبولوجيا)</strong>. يعني الشكل أو التصميم اللي الأجهزة متوصلة بيه زي Star أو Bus أو Ring.",
      wrongExp: {0:"devices هي الأجهزة نفسها",1:"Type هو نوع الشبكة (LAN, WAN)",3:"Protocol هو قواعد الاتصال"}
    },
    {
      id: "1.30", q: "Network ..................... that interconnect different computers together.",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 0,
      exp: "<strong>أجهزة الشبكة (Network Devices)</strong> هي اللي بتربط الكمبيوترات المختلفة ببعضها.",
      wrongExp: {1:"Type يعني نوع الشبكة",2:"topology يعني شكل الشبكة",3:"Protocol يعني قواعد الاتصال"}
    },
    {
      id: "1.31", q: "Network ..................... is the geographic area of the network.",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 1,
      exp: "<strong>نوع الشبكة (Network Type)</strong> بيحدد المنطقة الجغرافية للشبكة. زي LAN (شبكة محلية) و WAN (شبكة واسعة) و MAN (شبكة مدنية).",
      wrongExp: {0:"devices هي الأجهزة مش المنطقة الجغرافية",2:"topology هو شكل التوصيل مش المساحة",3:"Protocol هو قواعد الاتصال"}
    },
    {
      id: "1.32", q: "Network ..................... is how devices are communicated together.",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 3,
      exp: "<strong>البروتوكول (Protocol)</strong> بيحدد كيف الأجهزة بتتواصل مع بعض. يعني القواعد والمعايير اللي لازم تتبعها.",
      wrongExp: {0:"devices هي الأجهزة نفسها",1:"Type هو نوع الشبكة",2:"topology هو شكل التوصيل"}
    },
    {
      id: "1.33", q: "OSI and TCP/IP are Network ..................",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 3,
      exp: "OSI و TCP/IP هم <strong>بروتوكولات (Protocols)</strong> أو نماذج بروتوكولات. بيحددوا القواعد والطبقات اللي الشبكة بتشتغل بيها.",
      wrongExp: {0:"devices هي أجهزة مادية مش نماذج",1:"Type هو تصنيف جغرافي",2:"topology هو شكل التوصيل الفيزيائي"}
    },
    {
      id: "1.34", q: "Routers, Switches, Hubs, and bridges are Network ..................",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 0,
      exp: "الراوترات والسويتشات والهبات والبريدجات كلها <strong>أجهزة شبكة (Network Devices)</strong>.",
      wrongExp: {1:"Type يعني نوع الشبكة جغرافياً",2:"topology يعني شكل التوصيل",3:"Protocol يعني قواعد الاتصال"}
    },
    {
      id: "1.35", q: "LAN, WAN and MAN are Network ..................",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 1,
      exp: "LAN و WAN و MAN هم <strong>أنواع شبكات (Network Types)</strong> بيتصنفوا حسب المنطقة الجغرافية. LAN=محلية، MAN=مدنية، WAN=واسعة.",
      wrongExp: {0:"devices هي أجهزة مش أنواع",2:"topology هو شكل التوصيل",3:"Protocol هو قواعد الاتصال"}
    },
    {
      id: "1.36", q: "Bus, Star, Ring and Mesh are Network ..................",
      opts: ["devices", "Type", "topology", "Protocol"], correct: 2,
      exp: "Bus و Star و Ring و Mesh هم <strong>توبولوجيات شبكة (Network Topologies)</strong>. يعني أشكال مختلفة لطريقة توصيل الأجهزة.",
      wrongExp: {0:"devices هي أجهزة مش أشكال توصيل",1:"Type هو تصنيف جغرافي",3:"Protocol هو قواعد اتصال"}
    },
    {
      id: "1.37", q: "The layer 7 of the OSI model is the ................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 2,
      exp: "الطبقة السابعة (Layer 7) في نموذج OSI هي <strong>طبقة التطبيقات (Application)</strong>. ترتيب الطبقات من تحت لفوق: Physical(1), Data Link(2), Network(3), Transport(4), Session(5), Presentation(6), Application(7).",
      wrongExp: {0:"Data Link هي Layer 2",1:"Network هي Layer 3",3:"Transport هي Layer 4"}
    },
    {
      id: "1.38", q: "The layer 4 of the OSI model is the ................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 3,
      exp: "الطبقة الرابعة (Layer 4) في نموذج OSI هي <strong>طبقة النقل (Transport)</strong>.",
      wrongExp: {0:"Data Link هي Layer 2",1:"Network هي Layer 3",2:"Application هي Layer 7"}
    },
    {
      id: "1.39", q: "The layer 2 of the OSI model is the ................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 0,
      exp: "الطبقة الثانية (Layer 2) في نموذج OSI هي <strong>طبقة ربط البيانات (Data Link)</strong>.",
      wrongExp: {1:"Network هي Layer 3",2:"Application هي Layer 7",3:"Transport هي Layer 4"}
    },
    {
      id: "1.40", q: "The layer 3 of the OSI model is the ................... layer",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 1,
      exp: "الطبقة الثالثة (Layer 3) في نموذج OSI هي <strong>طبقة الشبكة (Network)</strong>.",
      wrongExp: {0:"Data Link هي Layer 2",2:"Application هي Layer 7",3:"Transport هي Layer 4"}
    },
    {
      id: "1.41", q: "Hubs, switches, and wireless access points are ..................... Devices",
      opts: ["End", "Access", "Internetworking", "Security"], correct: 1,
      exp: "الهبات والسويتشات ونقاط الوصول اللاسلكية كلها <strong>أجهزة وصول (Access Devices)</strong>. لأنها بتسمح للأجهزة إنها توصل للشبكة.",
      wrongExp: {0:"End Devices هي أجهزة المستخدم النهائي زي الكمبيوتر",2:"Internetworking Devices هي الراوترات اللي بتربط شبكات مختلفة",3:"Security Devices هي أجهزة الحماية زي الفايروول"}
    },
    {
      id: "1.42", q: "Routers are ..................... Devices",
      opts: ["End", "Access", "Internetworking", "Security"], correct: 2,
      exp: "الراوترات هي <strong>أجهزة ربط شبكات (Internetworking Devices)</strong>. لأنها بتربط شبكات مختلفة ببعضها وبتوجه البيانات بينهم.",
      wrongExp: {0:"End Devices أجهزة المستخدم",1:"Access Devices أجهزة الوصول المحلي",3:"Security Devices أجهزة الحماية"}
    },
    {
      id: "1.43", q: "Computer, VoIP phones, Security cameras are ..................... Devices",
      opts: ["End", "Access", "Internetworking", "Security"], correct: 0,
      exp: "الكمبيوترات وتليفونات VoIP وكاميرات المراقبة كلها <strong>أجهزة مستخدم نهائي (End Devices)</strong>. هي المصدر أو الوجهة النهائية للبيانات.",
      wrongExp: {1:"Access Devices هي أجهزة الوصول للشبكة",2:"Internetworking Devices هي الراوترات",3:"Security Devices هي أجهزة الحماية"}
    },
    {
      id: "1.44", q: "Firewalls are ..................... Devices",
      opts: ["End", "Access", "Internetworking", "Security"], correct: 3,
      exp: "الفايروول هو <strong>جهاز حماية (Security Device)</strong>. بيحمي الشبكة من الهجمات والدخول غير المصرح بيه.",
      wrongExp: {0:"End Devices أجهزة المستخدم",1:"Access Devices أجهزة الوصول",2:"Internetworking Devices أجهزة ربط الشبكات"}
    },
    {
      id: "1.45", q: ".................... are rules that govern communications",
      opts: ["Application", "Protocol", "Presentation", "Session"], correct: 1,
      exp: "<strong>البروتوكولات (Protocols)</strong> هي القواعد اللي بتحكم عملية الاتصال بين الأجهزة. زي قوانين المرور للبيانات.",
      wrongExp: {0:"Application هي طبقة مش قواعد",2:"Presentation طبقة مسؤولة عن تنسيق البيانات",3:"Session طبقة مسؤولة عن إدارة الجلسات"}
    },
    {
      id: "1.46", q: "................ ensure that all information required for opening a session is available",
      opts: ["Application", "Protocol", "Presentation", "Session"], correct: 3,
      exp: "طبقة <strong>الجلسة (Session Layer)</strong> بتتأكد إن كل المعلومات المطلوبة لفتح جلسة اتصال متوفرة.",
      wrongExp: {0:"Application بتتعامل مع المستخدم مش الجلسات",1:"Protocol قواعد عامة مش طبقة",2:"Presentation بتنسق البيانات"}
    },
    {
      id: "1.47", q: "................... is used to represent a user interface to the network & aids the user to make applications",
      opts: ["Application", "Protocol", "Presentation", "Session"], correct: 0,
      exp: "طبقة <strong>التطبيقات (Application Layer)</strong> بتمثل واجهة المستخدم للشبكة وبتساعده يعمل التطبيقات.",
      wrongExp: {1:"Protocol قواعد اتصال مش واجهة مستخدم",2:"Presentation بتنسق شكل البيانات",3:"Session بتدير الجلسات"}
    },
    {
      id: "1.48", q: "................... layer is responsible for presenting the data in the proper format",
      opts: ["Application", "Protocol", "Presentation", "Session"], correct: 2,
      exp: "طبقة <strong>العرض (Presentation Layer)</strong> مسؤولة عن عرض البيانات بالتنسيق الصحيح. بتعمل encryption و compression و translation.",
      wrongExp: {0:"Application بتتعامل مع المستخدم",1:"Protocol مش طبقة",3:"Session بتدير الجلسات"}
    },
    {
      id: "1.49", q: ".................. layer responsible for hop-to-hop data delivery",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 0,
      exp: "طبقة <strong>ربط البيانات (Data Link)</strong> مسؤولة عن نقل البيانات <strong>hop-to-hop</strong> (من جهاز للجهاز المجاور ليه مباشرة). يعني من كمبيوتر لسويتش أو من سويتش لراوتر.",
      wrongExp: {1:"Network بتوصل الباكت من المصدر للوجهة عبر شبكات مختلفة",2:"Application بتتعامل مع التطبيقات",3:"Transport مسؤولة عن end-to-end delivery"}
    },
    {
      id: "1.50", q: "................... layer responsible for end-to-end data delivery",
      opts: ["Data link", "Network", "Application", "Transport"], correct: 3,
      exp: "طبقة <strong>النقل (Transport Layer)</strong> مسؤولة عن نقل البيانات <strong>end-to-end</strong> (من المصدر للوجهة النهائية). بتضمن إن البيانات توصل كاملة وصحيحة.",
      wrongExp: {0:"Data Link مسؤولة عن hop-to-hop مش end-to-end",1:"Network بتوصل الباكت بس مش بتضمن التوصيل",2:"Application بتتعامل مع التطبيقات"}
    }
  ],
  essay: [
    {
      q: "Write the OSI layers and the function of each layer",
      answer: `<h4>طبقات نموذج OSI السبعة ووظيفة كل طبقة:</h4>
<table><tr><th>Layer</th><th>الاسم</th><th>الوظيفة</th></tr>
<tr><td>7</td><td>Application</td><td>واجهة المستخدم للشبكة - بتشغل التطبيقات زي HTTP و FTP</td></tr>
<tr><td>6</td><td>Presentation</td><td>تنسيق البيانات - Encryption و Compression</td></tr>
<tr><td>5</td><td>Session</td><td>إدارة الجلسات - فتح وقفل الاتصال</td></tr>
<tr><td>4</td><td>Transport</td><td>نقل البيانات end-to-end - TCP و UDP</td></tr>
<tr><td>3</td><td>Network</td><td>التوجيه والعنونة المنطقية - IP</td></tr>
<tr><td>2</td><td>Data Link</td><td>نقل الفريمات hop-to-hop - MAC Address</td></tr>
<tr><td>1</td><td>Physical</td><td>نقل الإشارات الكهربائية/الضوئية</td></tr></table>`
    },
    {
      q: "Write with graphs the different Network topologies",
      answer: `<h4>أنواع الـ Topologies:</h4>
<ul>
<li><strong>Bus:</strong> كل الأجهزة متوصلة بكابل واحد مشترك</li>
<li><strong>Star:</strong> كل الأجهزة متوصلة بجهاز مركزي (Hub/Switch)</li>
<li><strong>Ring:</strong> كل جهاز متوصل باللي قبله واللي بعده في شكل حلقة</li>
<li><strong>Mesh:</strong> كل جهاز متوصل بكل الأجهزة التانية - أعلى reliability</li>
</ul>`
    },
    {
      q: "Write the differences between Network types",
      answer: `<h4>الفرق بين أنواع الشبكات:</h4>
<table><tr><th>النوع</th><th>المساحة</th><th>مثال</th></tr>
<tr><td>LAN</td><td>شبكة محلية - مبنى أو مكتب</td><td>شبكة شركة صغيرة</td></tr>
<tr><td>MAN</td><td>شبكة مدنية - مدينة</td><td>شبكة جامعة بفروعها</td></tr>
<tr><td>WAN</td><td>شبكة واسعة - دول وقارات</td><td>الإنترنت</td></tr></table>`
    },
    {
      q: "What is the name of data in different TCP/IP layers?",
      answer: `<h4>أسماء البيانات في كل طبقة:</h4>
<ul>
<li><strong>Application Layer:</strong> Data / PDU</li>
<li><strong>Transport Layer:</strong> Segment</li>
<li><strong>Network Layer:</strong> Packet</li>
<li><strong>Data Link Layer:</strong> Frame</li>
<li><strong>Physical Layer:</strong> Bits</li>
</ul>`
    },
    {
      q: "What is the difference between logical address and physical address?",
      answer: `<h4>الفرق بين العنوان المنطقي والفيزيائي:</h4>
<table><tr><th>العنوان المنطقي (IP)</th><th>العنوان الفيزيائي (MAC)</th></tr>
<tr><td>بيتغير حسب الشبكة</td><td>ثابت - محروق في كارت الشبكة</td></tr>
<tr><td>بيشتغل في Layer 3</td><td>بيشتغل في Layer 2</td></tr>
<tr><td>32 بت (IPv4)</td><td>48 بت</td></tr>
<tr><td>بيتكتب Decimal</td><td>بيتكتب Hexadecimal</td></tr>
<tr><td>بيستخدمه الراوتر</td><td>بيستخدمه السويتش</td></tr></table>`
    }
  ]
},

// =====================================================
// ASSESSMENT 2 - 11/03/2026 - Transport & Application
// =====================================================
assessment2: {
  title: "Assessment 2",
  subtitle: "Transport Layer, Application Layer & DNS",
  date: "11/03/2026",
  color: "#8b5cf6",
  mcq: [
    {
      id: "1.1", q: "The flow control is a function of ........................... protocol",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 2,
      exp: "الـ <strong>Flow Control</strong> من وظائف بروتوكول <strong>TCP</strong>. بيتحكم في سرعة إرسال البيانات عشان المستقبل مايتشلش ببيانات أكتر من اللي يقدر يعالجها.",
      wrongExp: {0:"UDP مابيعملش Flow Control - بيبعت وخلاص",1:"IP بروتوكول شبكة مش نقل",3:"UDP و IP مفيهمش Flow Control"}
    },
    {
      id: "1.2", q: "The........................... protocol is connectionless.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 3,
      exp: "كل من <strong>UDP و IP</strong> بروتوكولات <strong>Connectionless</strong>. يعني بيبعتوا البيانات من غير ما يعملوا اتصال مسبق. UDP في طبقة النقل و IP في طبقة الشبكة.",
      wrongExp: {0:"UDP لوحده connectionless بس IP كمان connectionless",1:"IP لوحده connectionless بس UDP كمان",2:"TCP هو connection-oriented - بيعمل اتصال الأول"}
    },
    {
      id: "1.3", q: "The........................... protocol is connection oriented.",
      opts: ["UDP", "IP", "TCP", "b & c"], correct: 2,
      exp: "بروتوكول <strong>TCP</strong> هو <strong>Connection-Oriented</strong>. يعني لازم يعمل اتصال الأول (3-way handshake) قبل ما يبدأ يبعت بيانات.",
      wrongExp: {0:"UDP هو connectionless",1:"IP هو connectionless",3:"IP مش connection-oriented"}
    },
    {
      id: "1.4", q: "Video Streaming and VoIP are using______ protocol in the transport layer",
      opts: ["UDP", "IP", "TCP", "b & c"], correct: 0,
      exp: "الفيديو والمكالمات الصوتية بيستخدموا <strong>UDP</strong> لأنهم محتاجين سرعة وأقل تأخير. لو حصل فقدان بسيط في البيانات مش هيأثر كتير.",
      wrongExp: {1:"IP بروتوكول شبكة مش نقل",2:"TCP أبطأ بسبب الـ error checking والـ retransmission",3:"IP مش بروتوكول نقل"}
    },
    {
      id: "1.5", q: "E-mail and File transfer are using______ protocol in the transport layer",
      opts: ["UDP", "IP", "TCP", "b & c"], correct: 2,
      exp: "الإيميل ونقل الملفات بيستخدموا <strong>TCP</strong> لأنهم محتاجين <strong>reliability (موثوقية)</strong>. لازم كل البيانات توصل كاملة وصحيحة.",
      wrongExp: {0:"UDP مش بيضمن وصول البيانات كاملة",1:"IP بروتوكول شبكة مش نقل",3:"IP مش بروتوكول نقل"}
    },
    {
      id: "1.6", q: "In TCP protocol, the communication is starting with ......... way handshaking",
      opts: ["2", "3", "4", "7"], correct: 1,
      exp: "بروتوكول TCP بيبدأ الاتصال بـ <strong>3-Way Handshake</strong>: الخطوات هي SYN → SYN-ACK → ACK. ده بيضمن إن الطرفين جاهزين للاتصال.",
      wrongExp: {0:"2-way مش كافي لتأكيد الاتصال",2:"4-way بيستخدم لإنهاء الاتصال مش بدءه",3:"7 مش موجود في TCP"}
    },
    {
      id: "1.7", q: "In TCP protocol, the communication is ending with ......... way handshaking",
      opts: ["2", "3", "4", "7"], correct: 2,
      exp: "بروتوكول TCP بينهي الاتصال بـ <strong>4-Way Handshake</strong>: FIN → ACK → FIN → ACK. كل طرف بيبعت FIN والتاني بيرد بـ ACK.",
      wrongExp: {0:"2-way مش كافي",1:"3-way بيستخدم لبدء الاتصال مش إنهائه",3:"7 مش موجود"}
    },
    {
      id: "1.8", q: "The HTTP uses port number ........... at the transport layer",
      opts: ["21,22", "23", "25", "80"], correct: 3,
      exp: "بروتوكول <strong>HTTP</strong> بيستخدم <strong>Port 80</strong>. ده رقم ثابت لازم تحفظه. لما بتفتح موقع في المتصفح، بيتوصل على Port 80.",
      wrongExp: {0:"21,22 خاصين ببروتوكول FTP",1:"23 خاص ببروتوكول Telnet",2:"25 خاص ببروتوكول SMTP"}
    },
    {
      id: "1.9", q: "The FTP uses port number ........... at the transport layer",
      opts: ["21,22", "23", "25", "80"], correct: 0,
      exp: "بروتوكول <strong>FTP</strong> بيستخدم <strong>Port 21 و 22</strong>. Port 21 للأوامر (Control) و Port 22 للبيانات (Data). بعض المراجع بتقول 20 و 21.",
      wrongExp: {1:"23 خاص بـ Telnet",2:"25 خاص بـ SMTP",3:"80 خاص بـ HTTP"}
    },
    {
      id: "1.10", q: "The Telnet uses port number ........... at the transport layer",
      opts: ["21,22", "23", "25", "80"], correct: 1,
      exp: "بروتوكول <strong>Telnet</strong> بيستخدم <strong>Port 23</strong>. ده بيستخدم للدخول عن بعد على الأجهزة.",
      wrongExp: {0:"21,22 خاصين بـ FTP",2:"25 خاص بـ SMTP",3:"80 خاص بـ HTTP"}
    },
    {
      id: "1.11", q: "The SMTP uses port number ........... at the transport layer",
      opts: ["21,22", "23", "25", "80"], correct: 2,
      exp: "بروتوكول <strong>SMTP</strong> بيستخدم <strong>Port 25</strong>. ده البروتوكول المسؤول عن إرسال الإيميلات.",
      wrongExp: {0:"21,22 خاصين بـ FTP",1:"23 خاص بـ Telnet",3:"80 خاص بـ HTTP"}
    },
    {
      id: "1.12", q: "The communication between two end hosts uses............... address",
      opts: ["Port", "IP", "MAC", "Socket"], correct: 1,
      exp: "الاتصال بين جهازين (host-to-host) بيستخدم عنوان <strong>IP</strong>. لأن IP بيحدد هوية الجهاز في الشبكة.",
      wrongExp: {0:"Port بيحدد العملية/التطبيق داخل الجهاز مش الجهاز نفسه",2:"MAC بيستخدم للاتصال بين أجهزة متجاورة فقط (hop-to-hop)",3:"Socket هو مزيج من IP + Port مش مجرد عنوان جهاز"}
    },
    {
      id: "1.13", q: "The socket address is the concatenation of ................................addresses",
      opts: ["Port & MAC", "IP & Port", "MAC & IP", "Non"], correct: 1,
      exp: "عنوان الـ <strong>Socket = IP + Port</strong>. ده بيحدد بالظبط أي تطبيق على أي جهاز. مثلاً 192.168.1.1:80 يعني سيرفر الويب على الجهاز ده.",
      wrongExp: {0:"MAC مش جزء من Socket address",2:"MAC مش جزء من Socket",3:"الإجابة موجودة"}
    },
    {
      id: "1.14", q: "The TCP header has .............. bytes long",
      opts: ["2", "4", "8", "20"], correct: 3,
      exp: "هيدر الـ <strong>TCP</strong> طوله <strong>20 bytes</strong> كحد أدنى. بيحتوي على Source Port, Destination Port, Sequence Number, Acknowledgment Number, وغيرهم.",
      wrongExp: {0:"2 bytes ده حجم عنوان البورت بس",1:"4 bytes ده حجم Sequence Number بس",2:"8 bytes ده حجم هيدر UDP"}
    },
    {
      id: "1.15", q: "The UDP header has .............. bytes long",
      opts: ["2", "4", "8", "20"], correct: 2,
      exp: "هيدر الـ <strong>UDP</strong> طوله <strong>8 bytes</strong> بس. ده اللي بيخليه أسرع من TCP. بيحتوي على Source Port, Destination Port, Length, Checksum.",
      wrongExp: {0:"2 bytes حجم عنوان البورت بس",1:"4 bytes أصغر من الحجم الفعلي",3:"20 bytes ده حجم هيدر TCP"}
    },
    {
      id: "1.16", q: "The port address has .............. bytes long",
      opts: ["2", "4", "8", "20"], correct: 0,
      exp: "عنوان الـ <strong>Port</strong> طوله <strong>2 bytes (16 bits)</strong>. ده بيسمح بـ 65,536 بورت مختلف (من 0 لـ 65535).",
      wrongExp: {1:"4 bytes ده حجم IP address أو Sequence number",2:"8 bytes ده حجم هيدر UDP كامل",3:"20 bytes ده حجم هيدر TCP كامل"}
    },
    {
      id: "1.17", q: "The Sequence and Acknowledge values has .............. bytes each long",
      opts: ["2", "4", "8", "20"], correct: 1,
      exp: "قيم الـ <strong>Sequence Number و Acknowledgment Number</strong> كل واحد فيهم <strong>4 bytes (32 bits)</strong>. بيستخدموا لتتبع ترتيب البيانات والتأكيد على استلامها.",
      wrongExp: {0:"2 bytes ده حجم البورت",2:"8 bytes أكبر من الحجم الفعلي",3:"20 bytes ده حجم الهيدر كله"}
    },
    {
      id: "1.18", q: "The TCP and UDP are working in the .................. layer",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "TCP و UDP بيشتغلوا في <strong>طبقة النقل (Transport Layer)</strong> - Layer 4.",
      wrongExp: {0:"Application بتستخدم HTTP و FTP",2:"Network بتستخدم IP",3:"Data link بتستخدم Ethernet"}
    },
    {
      id: "1.19", q: "The error correction is a function of ........................... protocol",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 2,
      exp: "<strong>TCP</strong> هو اللي بيعمل <strong>Error Correction</strong>. لو لقى غلطة بيطلب إعادة إرسال البيانات (Retransmission).",
      wrongExp: {0:"UDP مابيعملش error correction",1:"IP مابيعملش error correction",3:"لا UDP ولا IP بيعملوا error correction"}
    },
    {
      id: "1.20", q: "The........................... protocol is communicating with low overhead.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 0,
      exp: "بروتوكول <strong>UDP</strong> بيتواصل بـ <strong>overhead قليل</strong> لأن هيدره 8 bytes بس ومابيعملش handshake ولا error correction. ده بيخليه أسرع.",
      wrongExp: {1:"IP بروتوكول شبكة مش نقل",2:"TCP عنده overhead عالي بسبب الـ error checking والـ flow control",3:"IP مش بروتوكول نقل"}
    },
    {
      id: "1.21", q: "The data in layer 3 is named .....................",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 2,
      exp: "البيانات في <strong>Layer 3 (Network)</strong> اسمها <strong>Packet</strong>. يعني البيانات + IP Header.",
      wrongExp: {0:"Segment في Layer 4 (Transport)",1:"Frame في Layer 2 (Data Link)",3:"PDU في Layer 7 (Application)"}
    },
    {
      id: "1.22", q: "The data in layer 4 is named .....................",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 0,
      exp: "البيانات في <strong>Layer 4 (Transport)</strong> اسمها <strong>Segment</strong>. يعني البيانات + TCP/UDP Header.",
      wrongExp: {1:"Frame في Layer 2",2:"Packet في Layer 3",3:"PDU في Layer 7"}
    },
    {
      id: "1.23", q: "The data in layer 2 is named .....................",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 1,
      exp: "البيانات في <strong>Layer 2 (Data Link)</strong> اسمها <strong>Frame</strong>. يعني الباكت + MAC Header + Trailer.",
      wrongExp: {0:"Segment في Layer 4",2:"Packet في Layer 3",3:"PDU في Layer 7"}
    },
    {
      id: "1.24", q: "The data in layer 7 is named .....................",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 3,
      exp: "البيانات في <strong>Layer 7 (Application)</strong> اسمها <strong>PDU (Protocol Data Unit)</strong> أو Data. دي البيانات الأصلية.",
      wrongExp: {0:"Segment في Layer 4",1:"Frame في Layer 2",2:"Packet في Layer 3"}
    },
    {
      id: "1.25", q: "The PDU is constructed at layer .....................",
      opts: ["2", "3", "4", "7"], correct: 3,
      exp: "الـ <strong>PDU</strong> بيتكون في <strong>Layer 7 (Application)</strong>. ده أول شكل للبيانات قبل ما تبدأ تنزل للطبقات اللي تحت.",
      wrongExp: {0:"Layer 2 بيتكون فيها الـ Frame",1:"Layer 3 بيتكون فيها الـ Packet",2:"Layer 4 بيتكون فيها الـ Segment"}
    },
    {
      id: "1.26", q: "The Segment is constructed at layer .....................",
      opts: ["2", "3", "4", "7"], correct: 2,
      exp: "الـ <strong>Segment</strong> بيتكون في <strong>Layer 4 (Transport)</strong>. لما طبقة النقل تضيف TCP/UDP Header على البيانات.",
      wrongExp: {0:"Layer 2 بيتكون فيها الـ Frame",1:"Layer 3 بيتكون فيها الـ Packet",3:"Layer 7 بيتكون فيها الـ PDU"}
    },
    {
      id: "1.27", q: "The Frame is constructed at layer .....................",
      opts: ["2", "3", "4", "7"], correct: 0,
      exp: "الـ <strong>Frame</strong> بيتكون في <strong>Layer 2 (Data Link)</strong>. لما طبقة ربط البيانات تضيف MAC Header و Trailer على الباكت.",
      wrongExp: {1:"Layer 3 بيتكون فيها الـ Packet",2:"Layer 4 بيتكون فيها الـ Segment",3:"Layer 7 بيتكون فيها الـ PDU"}
    },
    {
      id: "1.28", q: "The Packet is constructed at layer .....................",
      opts: ["2", "3", "4", "7"], correct: 1,
      exp: "الـ <strong>Packet</strong> بيتكون في <strong>Layer 3 (Network)</strong>. لما طبقة الشبكة تضيف IP Header على الـ Segment.",
      wrongExp: {0:"Layer 2 بيتكون فيها الـ Frame",2:"Layer 4 بيتكون فيها الـ Segment",3:"Layer 7 بيتكون فيها الـ PDU"}
    },
    {
      id: "1.29", q: "The Segmentation and Multiplexing of data is done in layer .....................",
      opts: ["2", "3", "4", "7"], correct: 2,
      exp: "الـ <strong>Segmentation والـ Multiplexing</strong> بيحصلوا في <strong>Layer 4 (Transport)</strong>. Segmentation = تقسيم البيانات لأجزاء، Multiplexing = دمج بيانات تطبيقات مختلفة.",
      wrongExp: {0:"Layer 2 مش مسؤولة عن التقسيم",1:"Layer 3 مسؤولة عن التوجيه",3:"Layer 7 مسؤولة عن التطبيقات"}
    },
    {
      id: "1.30", q: "The Segmentation and Multiplexing of data is done in ..................... layer",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "الـ Segmentation والـ Multiplexing بيحصلوا في <strong>طبقة النقل (Transport)</strong>.",
      wrongExp: {0:"Application مش مسؤولة عن تقسيم البيانات",2:"Network مسؤولة عن التوجيه",3:"Data Link مسؤولة عن hop-to-hop"}
    },
    {
      id: "1.31", q: "The Port address is added at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "عنوان الـ <strong>Port</strong> بيتضاف في <strong>طبقة النقل (Transport)</strong>. لأن البورت بيحدد أي تطبيق/عملية داخل الجهاز.",
      wrongExp: {0:"Application بتستخدم البورت بس مش بتضيفه في الهيدر",2:"Network بتضيف IP address",3:"Data Link بتضيف MAC address"}
    },
    {
      id: "1.32", q: "The IP address is added at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 2,
      exp: "عنوان الـ <strong>IP</strong> بيتضاف في <strong>طبقة الشبكة (Network)</strong> - Layer 3.",
      wrongExp: {0:"Application مش بتضيف IP",1:"Transport بتضيف Port",3:"Data Link بتضيف MAC"}
    },
    {
      id: "1.33", q: "The MAC address is added at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 3,
      exp: "عنوان الـ <strong>MAC</strong> بيتضاف في <strong>طبقة ربط البيانات (Data Link)</strong> - Layer 2.",
      wrongExp: {0:"Application مش بتتعامل مع MAC",1:"Transport بتضيف Port",2:"Network بتضيف IP"}
    },
    {
      id: "1.34", q: "The TCP protocol is working at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "<strong>TCP</strong> بيشتغل في <strong>طبقة النقل (Transport)</strong>.",
      wrongExp: {0:"Application بتستخدم HTTP و FTP",2:"Network بتستخدم IP",3:"Data Link بتستخدم Ethernet"}
    },
    {
      id: "1.35", q: "The UDP protocol is working at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "<strong>UDP</strong> بيشتغل في <strong>طبقة النقل (Transport)</strong> زي TCP بالظبط بس من غير reliability.",
      wrongExp: {0:"Application فيها HTTP",2:"Network فيها IP",3:"Data Link فيها Ethernet"}
    },
    {
      id: "1.36", q: "The IPv4 protocol is working at........................... layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 2,
      exp: "<strong>IPv4</strong> بيشتغل في <strong>طبقة الشبكة (Network)</strong> - Layer 3.",
      wrongExp: {0:"Application فيها HTTP",1:"Transport فيها TCP/UDP",3:"Data Link فيها Ethernet"}
    },
    {
      id: "1.37", q: "The........................... protocol is communicating with reliability.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 2,
      exp: "<strong>TCP</strong> بيتواصل بـ <strong>reliability (موثوقية)</strong>. بيضمن إن البيانات توصل كاملة وبالترتيب الصح.",
      wrongExp: {0:"UDP مش reliable - best effort بس",1:"IP مش reliable",3:"لا UDP ولا IP reliable"}
    },
    {
      id: "1.38", q: "The........................... protocol is communicating with non reliability.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 0,
      exp: "<strong>UDP</strong> بيتواصل <strong>بدون موثوقية (non-reliable)</strong>. بيبعت البيانات ومش بيتأكد إنها وصلت.",
      wrongExp: {1:"IP بروتوكول شبكة",2:"TCP هو الـ reliable",3:"IP مش بروتوكول نقل في السياق ده"}
    },
    {
      id: "1.39", q: "The........................... protocol is connectionless.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 3,
      exp: "كل من <strong>UDP و IP</strong> بروتوكولات <strong>connectionless</strong>. مابيعملوش اتصال مسبق قبل إرسال البيانات.",
      wrongExp: {0:"UDP لوحده connectionless بس IP كمان",1:"IP لوحده connectionless بس UDP كمان",2:"TCP هو connection-oriented"}
    },
    {
      id: "1.40", q: "The........................... protocol is connection oriented.",
      opts: ["UDP", "IP", "TCP", "a & b"], correct: 2,
      exp: "<strong>TCP</strong> هو البروتوكول الوحيد اللي <strong>connection-oriented</strong>. بيعمل 3-way handshake قبل ما يبدأ يبعت بيانات.",
      wrongExp: {0:"UDP هو connectionless",1:"IP هو connectionless",3:"UDP و IP الاتنين connectionless"}
    },
    {
      id: "1.41", q: "IPV4, IPV6, IPX, and Apple talk are protocols in ______ layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 2,
      exp: "IPv4, IPv6, IPX, و AppleTalk كلهم بروتوكولات <strong>طبقة الشبكة (Network Layer)</strong>.",
      wrongExp: {0:"Application فيها HTTP",1:"Transport فيها TCP/UDP",3:"Data Link فيها Ethernet"}
    },
    {
      id: "1.42", q: "TCP and UDP are protocols in ______ layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 1,
      exp: "TCP و UDP بروتوكولات <strong>طبقة النقل (Transport Layer)</strong>.",
      wrongExp: {0:"Application فيها HTTP و FTP",2:"Network فيها IP",3:"Data Link فيها Ethernet"}
    },
    {
      id: "1.43", q: "HTTP, SMTP and Telnet are protocols in ______ layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 0,
      exp: "HTTP, SMTP و Telnet بروتوكولات <strong>طبقة التطبيقات (Application Layer)</strong>.",
      wrongExp: {1:"Transport فيها TCP/UDP",2:"Network فيها IP",3:"Data Link فيها Ethernet"}
    },
    {
      id: "1.44", q: "IEEE 802.2, IEEE 802.3 are protocols in ______ layer.",
      opts: ["Application", "Transport", "Network", "Data link"], correct: 3,
      exp: "IEEE 802.2 (LLC) و IEEE 802.3 (Ethernet) بروتوكولات <strong>طبقة ربط البيانات (Data Link Layer)</strong>.",
      wrongExp: {0:"Application فيها HTTP",1:"Transport فيها TCP",2:"Network فيها IP"}
    },
    {
      id: "1.45", q: "______ are used in transport layer.",
      opts: ["IPV4, IPV6", "HTTP, SMTP", "TCP & UDP", "IEEE 802.2, IEEE 802.3"], correct: 2,
      exp: "<strong>TCP و UDP</strong> هم البروتوكولات اللي بتشتغل في طبقة النقل (Transport Layer).",
      wrongExp: {0:"IPV4, IPV6 في طبقة الشبكة",1:"HTTP, SMTP في طبقة التطبيقات",3:"IEEE 802.2, 802.3 في طبقة ربط البيانات"}
    },
    {
      id: "1.46", q: "______ are used in Application layer.",
      opts: ["IPV4, IPV6", "HTTP, SMTP", "TCP & UDP", "IEEE 802.2, IEEE 802.3"], correct: 1,
      exp: "<strong>HTTP و SMTP</strong> بروتوكولات طبقة التطبيقات.",
      wrongExp: {0:"IPV4, IPV6 في طبقة الشبكة",2:"TCP & UDP في طبقة النقل",3:"IEEE في طبقة ربط البيانات"}
    },
    {
      id: "1.47", q: "______ are used in Network layer.",
      opts: ["IPV4, IPV6", "HTTP, SMTP", "TCP & UDP", "IEEE 802.2, IEEE 802.3"], correct: 0,
      exp: "<strong>IPv4 و IPv6</strong> بروتوكولات طبقة الشبكة.",
      wrongExp: {1:"HTTP, SMTP في طبقة التطبيقات",2:"TCP & UDP في طبقة النقل",3:"IEEE في طبقة ربط البيانات"}
    },
    {
      id: "1.48", q: "______ are used in Data link layer.",
      opts: ["IPV4, IPV6", "HTTP, SMTP", "TCP & UDP", "IEEE 802.2, IEEE 802.3"], correct: 3,
      exp: "<strong>IEEE 802.2 و IEEE 802.3</strong> بروتوكولات طبقة ربط البيانات.",
      wrongExp: {0:"IPV4, IPV6 في طبقة الشبكة",1:"HTTP, SMTP في طبقة التطبيقات",2:"TCP & UDP في طبقة النقل"}
    },
    {
      id: "1.49", q: "Packet is a combination between ...................header and segment.",
      opts: ["TCP", "IP", "Data link", "Application"], correct: 1,
      exp: "الـ <strong>Packet = IP Header + Segment</strong>. يعني لما طبقة الشبكة تضيف هيدر IP على الـ Segment بيبقى اسمه Packet.",
      wrongExp: {0:"TCP Header بيعمل Segment مش Packet",2:"Data Link Header بيعمل Frame",3:"Application مالهاش Header خاص بالتغليف"}
    },
    {
      id: "1.50", q: "Segment is a combination between ...................header and PDU.",
      opts: ["TCP", "IP", "Data link", "Application"], correct: 0,
      exp: "الـ <strong>Segment = TCP Header + PDU</strong>. يعني لما طبقة النقل تضيف هيدر TCP على البيانات (PDU) بيبقى اسمه Segment.",
      wrongExp: {1:"IP Header بيعمل Packet",2:"Data Link Header بيعمل Frame",3:"Application مالهاش Header خاص"}
    },
    {
      id: "1.51", q: "Frame is a combination between ...................header, trailer and packet.",
      opts: ["TCP", "IP", "Data link", "Application"], correct: 2,
      exp: "الـ <strong>Frame = Data Link Header + Packet + Trailer</strong>. طبقة ربط البيانات بتضيف Header و Trailer على الـ Packet.",
      wrongExp: {0:"TCP بيعمل Segment",1:"IP بيعمل Packet",3:"Application مالهاش Header"}
    },
    {
      id: "1.52", q: "PDU is a combination between ...................header and data.",
      opts: ["TCP", "IP", "Data link", "Application"], correct: 3,
      exp: "الـ <strong>PDU = Application Header + Data</strong>. طبقة التطبيقات بتضيف معلوماتها على البيانات الأصلية.",
      wrongExp: {0:"TCP بيعمل Segment",1:"IP بيعمل Packet",2:"Data Link بيعمل Frame"}
    },
    {
      id: "1.53", q: "The TCP protocol is ..............................",
      opts: ["connection-oriented", "best effort", "media independent", "Non is correct"], correct: 0,
      exp: "بروتوكول <strong>TCP</strong> هو <strong>connection-oriented</strong>. بيعمل اتصال (3-way handshake) قبل ما يبدأ يبعت بيانات.",
      wrongExp: {1:"best effort ده وصف IP مش TCP",2:"media independent ده كمان وصف IP",3:"الإجابة موجودة - TCP هو connection-oriented"}
    },
    {
      id: "1.54", q: "........... is used to transfer files that make up the Web pages of the World Wide Web",
      opts: ["HTTP", "SMTP", "DNS", "FTP"], correct: 0,
      exp: "<strong>HTTP</strong> بيستخدم لنقل ملفات صفحات الويب. لما بتفتح أي موقع المتصفح بيستخدم HTTP عشان يجيب الصفحة من السيرفر.",
      wrongExp: {1:"SMTP للإيميل",2:"DNS لتحويل أسماء المواقع لـ IP",3:"FTP لنقل الملفات عموماً مش صفحات الويب"}
    },
    {
      id: "1.55", q: ".............................. is used to resolve Internet names to IP addresses",
      opts: ["HTTP", "SMTP", "DNS", "FTP"], correct: 2,
      exp: "<strong>DNS (Domain Name System)</strong> بيحول أسماء المواقع لعناوين IP. مثلاً google.com → 142.250.185.78",
      wrongExp: {0:"HTTP لنقل صفحات الويب",1:"SMTP للإيميل",3:"FTP لنقل الملفات"}
    },
    {
      id: "1.55b", q: "______ is used for the transfer of mail messages and attachments",
      opts: ["HTTP", "SMTP", "DNS", "FTP"], correct: 1,
      exp: "<strong>SMTP (Simple Mail Transfer Protocol)</strong> بيستخدم لنقل رسائل البريد الإلكتروني والمرفقات.",
      wrongExp: {0:"HTTP لصفحات الويب",2:"DNS لتحويل الأسماء لـ IP",3:"FTP لنقل الملفات العامة"}
    },
    {
      id: "1.56", q: ".............................. is used for interactive file transfer between systems",
      opts: ["HTTP", "SMTP", "DNS", "FTP"], correct: 3,
      exp: "<strong>FTP (File Transfer Protocol)</strong> بيستخدم للنقل التفاعلي للملفات بين الأنظمة. بيسمحلك ترفع وتحمل ملفات.",
      wrongExp: {0:"HTTP لصفحات الويب",1:"SMTP للإيميل",2:"DNS لتحويل الأسماء"}
    },
    {
      id: "1.57", q: "Two or more computers are connected via a network and can share resources",
      opts: ["Client", "Server", "P2P", "Switch"], correct: 2,
      exp: "<strong>P2P (Peer-to-Peer)</strong> يعني كمبيوترين أو أكتر متوصلين بشبكة وبيتشاركوا الموارد. كل جهاز ممكن يكون client و server في نفس الوقت.",
      wrongExp: {0:"Client هو الجهاز اللي بيطلب خدمة بس",1:"Server هو الجهاز اللي بيقدم خدمة بس",3:"Switch جهاز شبكة مش نوع اتصال"}
    },
    {
      id: "1.58", q: ".............................. is the device requesting the information",
      opts: ["Client", "Server", "P2P", "Switch"], correct: 0,
      exp: "الـ <strong>Client</strong> هو الجهاز اللي بيطلب المعلومات أو الخدمة. زي لما المتصفح بتاعك يطلب صفحة ويب من السيرفر.",
      wrongExp: {1:"Server هو اللي بيرد على الطلب",2:"P2P نموذج شبكة مش جهاز",3:"Switch جهاز شبكة بيوصل أجهزة"}
    },
    {
      id: "1.59", q: ".............................. is the device responding to the request",
      opts: ["Client", "Server", "P2P", "Switch"], correct: 1,
      exp: "الـ <strong>Server</strong> هو الجهاز اللي بيرد على الطلب ويقدم الخدمة أو المعلومات المطلوبة.",
      wrongExp: {0:"Client هو اللي بيطلب",2:"P2P نموذج شبكة",3:"Switch جهاز توصيل"}
    },
    {
      id: "1.60", q: "______ server is responsible for domains such as .com, .edu, .org, .net, .uk, .jp, .fr",
      opts: ["Root DNS", "TLD", "Local DNS", "Switch"], correct: 1,
      exp: "سيرفر <strong>TLD (Top-Level Domain)</strong> مسؤول عن النطاقات العليا زي .com, .edu, .org. كل TLD server بيعرف السيرفرات المسؤولة عن الدومينات تحته.",
      wrongExp: {0:"Root DNS بيوجهك للـ TLD المناسب بس",2:"Local DNS هو أول سيرفر بتتصل بيه",3:"Switch جهاز شبكة مش DNS"}
    },
    {
      id: "1.61", q: "There are only 13 .............................. around the world",
      opts: ["Root DNS", "TLD", "Local DNS", "Switch"], correct: 0,
      exp: "في <strong>13 Root DNS Server</strong> بس في العالم كله. دول هم الأساس اللي منظومة DNS كلها بتبنى عليهم.",
      wrongExp: {1:"TLD servers كتير مش 13",2:"Local DNS servers كتير جداً",3:"Switches ملايين في العالم"}
    },
    {
      id: "1.62", q: "The first step in the DNS is connecting with ______",
      opts: ["Root DNS", "TLD", "Local DNS", "Switch"], correct: 2,
      exp: "أول خطوة في DNS هي الاتصال بـ <strong>Local DNS Server</strong>. ده السيرفر المحلي بتاع مزود الإنترنت اللي بيحاول يلاقي العنوان في الكاش الأول.",
      wrongExp: {0:"Root DNS بنروحله لو Local DNS معرفش الإجابة",1:"TLD بيجي بعد الـ Root DNS",3:"Switch ملوش علاقة بـ DNS"}
    },
    {
      id: "1.63", q: "The default TTL for positive DNS responses is ______",
      opts: ["5 minutes", "24 hours", "5 Hours", "24 Minutes"], correct: 1,
      exp: "الـ TTL الافتراضي للردود الإيجابية في DNS هو <strong>24 ساعة</strong>. يعني لو عرف عنوان IP لموقع معين، هيفضل فاكره 24 ساعة قبل ما يسأل تاني.",
      wrongExp: {0:"5 دقائق ده TTL للردود السلبية",2:"5 ساعات مش القيمة الافتراضية",3:"24 دقيقة مش القيمة الافتراضية"}
    },
    {
      id: "1.64", q: "The default TTL for negative DNS responses is ______",
      opts: ["5 minutes", "24 hours", "5 Hours", "24 Minutes"], correct: 0,
      exp: "الـ TTL الافتراضي للردود السلبية في DNS هو <strong>5 دقائق</strong>. يعني لو الموقع مش موجود، هيفضل فاكر إنه مش موجود 5 دقائق بس.",
      wrongExp: {1:"24 ساعة ده TTL للردود الإيجابية",2:"5 ساعات مش القيمة الصح",3:"24 دقيقة مش القيمة الصح"}
    },
    {
      id: "1.65", q: "The TLD of the url www.mail.horus.edu.eg is",
      opts: ["mail", "horus", "edu", "eg"], correct: 3,
      exp: "الـ <strong>TLD (Top-Level Domain)</strong> للـ URL ده هو <strong>.eg</strong>. الـ TLD هو آخر جزء في الدومين (أقصى اليمين). .eg يعني مصر.",
      wrongExp: {0:"mail ده subdomain",1:"horus ده اسم المؤسسة",2:"edu ده second-level domain"}
    },
    {
      id: "1.66", q: "SSH is better than Telnet because it has______",
      opts: ["Stronger authentication", "Encrypts data", "both a and b", "Neither a or b"], correct: 2,
      exp: "<strong>SSH أفضل من Telnet</strong> لأنه عنده <strong>الاتنين: تشفير بيانات + مصادقة أقوى</strong>. Telnet بيبعت كل حاجة plain text (من غير تشفير).",
      wrongExp: {0:"صح بس مش الإجابة الكاملة",1:"صح بس مش الإجابة الكاملة",3:"غلط - SSH فعلاً أفضل"}
    }
  ],
  essay: [
    {
      q: "Compare between TCP and UDP",
      answer: `<h4>مقارنة بين TCP و UDP:</h4>
<table><tr><th>TCP</th><th>UDP</th></tr>
<tr><td>Connection-oriented (بيعمل اتصال الأول)</td><td>Connectionless (بيبعت مباشرة)</td></tr>
<tr><td>Reliable (موثوق - بيتأكد من الوصول)</td><td>Unreliable (مش موثوق)</td></tr>
<tr><td>Header = 20 bytes</td><td>Header = 8 bytes</td></tr>
<tr><td>Flow Control ✓</td><td>Flow Control ✗</td></tr>
<tr><td>Error Correction ✓</td><td>Error Correction ✗</td></tr>
<tr><td>أبطأ (overhead عالي)</td><td>أسرع (overhead قليل)</td></tr>
<tr><td>استخدامه: Email, File Transfer, Web</td><td>استخدامه: Video Streaming, VoIP, Gaming</td></tr>
<tr><td>3-way handshake للبدء</td><td>مفيش handshake</td></tr></table>`
    },
    {
      q: "Show in steps how DNS is working to solve the URL www.mail.horus.edu.eg",
      answer: `<h4>خطوات عمل DNS لحل www.mail.horus.edu.eg:</h4>
<ul>
<li><strong>الخطوة 1:</strong> المستخدم بيكتب www.mail.horus.edu.eg في المتصفح</li>
<li><strong>الخطوة 2:</strong> الجهاز بيبعت طلب لـ <strong>Local DNS Server</strong></li>
<li><strong>الخطوة 3:</strong> لو مش عنده الإجابة، بيبعت طلب لـ <strong>Root DNS Server</strong></li>
<li><strong>الخطوة 4:</strong> Root DNS بيرد ويقوله روح لـ <strong>TLD Server (.eg)</strong></li>
<li><strong>الخطوة 5:</strong> TLD Server بيرد ويقوله روح لـ <strong>edu.eg DNS Server</strong></li>
<li><strong>الخطوة 6:</strong> edu.eg DNS بيرد ويقوله روح لـ <strong>horus.edu.eg DNS Server</strong></li>
<li><strong>الخطوة 7:</strong> horus.edu.eg DNS بيرد بالـ <strong>IP address</strong> الخاص بـ www.mail.horus.edu.eg</li>
<li><strong>الخطوة 8:</strong> Local DNS بيحفظ الإجابة في الكاش ويبعتها للمستخدم</li>
</ul>`
    }
  ]
},

// =====================================================
// ASSESSMENT 3 - 08/04/2026 - IP Addressing & Subnetting
// =====================================================
assessment3: {
  title: "Assessment 3",
  subtitle: "IP Addressing, Subnetting & Routing",
  date: "08/04/2026",
  color: "#a78bfa",
  mcq: [
    {
      id: "1.1", q: "The subnet mask determines the network portion and the host portion in ______ addressing.",
      opts: ["classless", "classful", "Private", "All are correct"], correct: 0,
      exp: "في <strong>Classless Addressing</strong>، الـ Subnet Mask هو اللي بيحدد الجزء الخاص بالشبكة والجزء الخاص بالهوست. في Classful، الـ Class نفسها بتحدد.",
      wrongExp: {1:"في classful الـ class (أول octet) هو اللي بيحدد مش الـ subnet mask",2:"Private مش نوع عنونة",3:"مش كلهم صح - في classful الـ class بتحدد"}
    },
    {
      id: "1.2", q: "Class A, B, C, D, E are used by ______",
      opts: ["classless", "classful", "Private", "Public"], correct: 1,
      exp: "الـ Classes (A, B, C, D, E) بتستخدم في <strong>Classful Addressing</strong>. ده النظام القديم اللي بيقسم العناوين حسب أول octet.",
      wrongExp: {0:"Classless بيستخدم CIDR notation (مثلاً /24) مش classes",2:"Private نوع عنوان مش نظام عنونة",3:"Public نوع عنوان مش نظام عنونة"}
    },
    {
      id: "1.3", q: "The first octet values in the class B addressing in the range ______",
      opts: ["1-127", "128-191", "192-223", "224-239"], correct: 1,
      exp: "<strong>Class B</strong> أول octet من <strong>128 لـ 191</strong>. افتكر: A(1-127), B(128-191), C(192-223), D(224-239), E(240-255).",
      wrongExp: {0:"1-127 ده Class A",2:"192-223 ده Class C",3:"224-239 ده Class D (Multicast)"}
    },
    {
      id: "1.4", q: "The first octet values in the class D addressing in the range ______",
      opts: ["1-127", "128-191", "192-223", "224-239"], correct: 3,
      exp: "<strong>Class D</strong> أول octet من <strong>224 لـ 239</strong>. Class D مخصصة للـ Multicast.",
      wrongExp: {0:"1-127 ده Class A",1:"128-191 ده Class B",2:"192-223 ده Class C"}
    },
    {
      id: "1.5", q: "The first octet values in the class A addressing in the range ______",
      opts: ["1-127", "128-191", "192-223", "224-239"], correct: 0,
      exp: "<strong>Class A</strong> أول octet من <strong>1 لـ 127</strong>. (127 محجوز للـ Loopback).",
      wrongExp: {1:"128-191 ده Class B",2:"192-223 ده Class C",3:"224-239 ده Class D"}
    },
    {
      id: "1.6", q: "The first octet values in the class C addressing in the range ______",
      opts: ["240-255", "128-191", "192-223", "224-239"], correct: 2,
      exp: "<strong>Class C</strong> أول octet من <strong>192 لـ 223</strong>.",
      wrongExp: {0:"240-255 ده Class E",1:"128-191 ده Class B",3:"224-239 ده Class D"}
    },
    {
      id: "1.7", q: "The first octet values in the class E addressing in the range ______",
      opts: ["240-255", "128-191", "192-223", "224-239"], correct: 0,
      exp: "<strong>Class E</strong> أول octet من <strong>240 لـ 255</strong>. Class E محجوزة للتجارب والأبحاث.",
      wrongExp: {1:"128-191 ده Class B",2:"192-223 ده Class C",3:"224-239 ده Class D"}
    },
    {
      id: "1.8", q: "In classful addressing, the Small LANs uses Class ______",
      opts: ["A", "B", "C", "D"], correct: 2,
      exp: "الشبكات المحلية الصغيرة بتستخدم <strong>Class C</strong> لأنها بتوفر 254 هوست بس. مناسبة للشبكات الصغيرة.",
      wrongExp: {0:"Class A للمؤسسات الكبيرة جداً (ملايين هوست)",1:"Class B للشركات المتوسطة",3:"Class D للـ Multicast مش للشبكات العادية"}
    },
    {
      id: "1.9", q: "In classful addressing, the large organization uses Class ______",
      opts: ["A", "B", "C", "D"], correct: 0,
      exp: "المؤسسات الكبيرة بتستخدم <strong>Class A</strong> لأنها بتوفر أكتر من 16 مليون هوست. مناسبة للشركات العملاقة.",
      wrongExp: {1:"Class B للشركات المتوسطة",2:"Class C للشبكات الصغيرة",3:"Class D للـ Multicast"}
    },
    {
      id: "1.10", q: "In classful addressing, the medium companies uses Class ______",
      opts: ["A", "B", "C", "D"], correct: 1,
      exp: "الشركات المتوسطة بتستخدم <strong>Class B</strong> لأنها بتوفر حوالي 65,534 هوست.",
      wrongExp: {0:"Class A للمؤسسات العملاقة",2:"Class C للشبكات الصغيرة",3:"Class D للـ Multicast"}
    },
    {
      id: "1.11", q: "In classful addressing, the experiments uses Class ______",
      opts: ["A", "B", "D", "E"], correct: 3,
      exp: "<strong>Class E (240-255)</strong> محجوزة للتجارب والأبحاث العلمية. مش بتستخدم في الشبكات العادية.",
      wrongExp: {0:"Class A للمؤسسات الكبيرة",1:"Class B للشركات المتوسطة",2:"Class D للـ Multicast"}
    },
    {
      id: "1.12", q: "In classful addressing, the multicast uses Class ______",
      opts: ["A", "B", "D", "E"], correct: 2,
      exp: "<strong>Class D (224-239)</strong> مخصصة للـ <strong>Multicast</strong>. يعني إرسال رسالة لمجموعة معينة من الأجهزة.",
      wrongExp: {0:"Class A للـ Unicast",1:"Class B للـ Unicast",3:"Class E للتجارب"}
    },
    {
      id: "1.13", q: "Value of first octet determines the network portion and the host portion in ______ addressing.",
      opts: ["classless", "classful", "Private", "Public"], correct: 1,
      exp: "في <strong>Classful Addressing</strong>، قيمة أول octet هي اللي بتحدد الجزء الخاص بالشبكة والهوست. مثلاً لو أول octet 10 → Class A → أول octet للشبكة.",
      wrongExp: {0:"في Classless الـ subnet mask/prefix بيحدد",2:"Private نوع عنوان",3:"Public نوع عنوان"}
    },
    {
      id: "1.14", q: "______ address is designed to be used in the hosts that are accessible from the Internet.",
      opts: ["classless", "classful", "Private", "Public"], correct: 3,
      exp: "العنوان <strong>Public</strong> مصمم للأجهزة اللي ممكن توصلها من الإنترنت. ده العنوان اللي بيبقى فريد عالمياً.",
      wrongExp: {0:"classless نظام عنونة مش نوع عنوان",1:"classful نظام عنونة مش نوع",2:"Private للشبكات الداخلية ومش ممكن توصله من الإنترنت"}
    },
    {
      id: "1.15", q: "The IP 120.12.100.3/8, the broadcast address is ______",
      opts: ["120.0.0.0", "120.0.0.1", "120.255.255.254", "120.255.255.255"], correct: 3,
      exp: "عنوان البرودكاست لـ 120.12.100.3/8 هو <strong>120.255.255.255</strong>. الـ /8 يعني أول octet للشبكة والباقي للهوست. البرودكاست = كل بتات الهوست = 1.",
      wrongExp: {0:"120.0.0.0 ده عنوان الشبكة",1:"120.0.0.1 ده أول عنوان هوست",2:"120.255.255.254 ده آخر عنوان هوست صالح"}
    },
    {
      id: "1.16", q: "The subnet mask in class A is ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 1,
      exp: "الـ Subnet Mask في <strong>Class A = 255.0.0.0 (/8)</strong>. أول octet للشبكة و 3 octets للهوست.",
      wrongExp: {0:"255.255.0.0 ده Subnet Mask لـ Class B",2:"255.255.255.0 ده Subnet Mask لـ Class C",3:"255.255.255.255 ده مش subnet mask لأي class"}
    },
    {
      id: "1.17", q: "The subnet mask in class B is ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 0,
      exp: "الـ Subnet Mask في <strong>Class B = 255.255.0.0 (/16)</strong>. أول 2 octets للشبكة و 2 للهوست.",
      wrongExp: {1:"255.0.0.0 ده Class A",2:"255.255.255.0 ده Class C",3:"255.255.255.255 مش subnet mask لأي class"}
    },
    {
      id: "1.18", q: "The subnet mask in class C is ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 2,
      exp: "الـ Subnet Mask في <strong>Class C = 255.255.255.0 (/24)</strong>. أول 3 octets للشبكة وآخر octet للهوست.",
      wrongExp: {0:"255.255.0.0 ده Class B",1:"255.0.0.0 ده Class A",3:"255.255.255.255 مش subnet mask لأي class"}
    },
    {
      id: "1.19", q: "In classful addressing The IP 195.168.1.3 has subnet mask ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 2,
      exp: "الـ IP 195.168.1.3: أول octet = 195 → <strong>Class C (192-223)</strong> → Subnet Mask = <strong>255.255.255.0</strong>",
      wrongExp: {0:"255.255.0.0 ده Class B بس 195 في نطاق Class C",1:"255.0.0.0 ده Class A",3:"255.255.255.255 مش subnet mask"}
    },
    {
      id: "1.20", q: "In classful addressing The IP 100.12.100.31 has subnet mask ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 1,
      exp: "الـ IP 100.12.100.31: أول octet = 100 → <strong>Class A (1-127)</strong> → Subnet Mask = <strong>255.0.0.0</strong>",
      wrongExp: {0:"255.255.0.0 ده Class B",2:"255.255.255.0 ده Class C",3:"255.255.255.255 مش subnet mask"}
    },
    {
      id: "1.21", q: "In classful addressing The IP 150.168.1.3, the Network address is ______",
      opts: ["150.0.0.0", "150.168.0.0", "150.168.1.0", "0.0.0.0"], correct: 1,
      exp: "الـ IP 150.168.1.3: أول octet = 150 → <strong>Class B</strong> → Subnet Mask = 255.255.0.0 → Network = <strong>150.168.0.0</strong> (أول 2 octets للشبكة).",
      wrongExp: {0:"150.0.0.0 ده لو كان Class A",2:"150.168.1.0 ده لو كان Class C",3:"0.0.0.0 ده default route"}
    },
    {
      id: "1.22", q: "In classful addressing The IP 195.168.1.5, the Network address is ______",
      opts: ["195.0.0.0", "195.168.0.0", "195.168.1.0", "0.0.0.0"], correct: 2,
      exp: "الـ IP 195.168.1.5: أول octet = 195 → <strong>Class C</strong> → Subnet Mask = 255.255.255.0 → Network = <strong>195.168.1.0</strong> (أول 3 octets للشبكة).",
      wrongExp: {0:"195.0.0.0 ده لو كان Class A",1:"195.168.0.0 ده لو كان Class B",3:"0.0.0.0 ده default route"}
    },
    {
      id: "1.23", q: "The IP 120.12.100.3/8, the Network address is ______",
      opts: ["120.0.0.0", "120.0.0.1", "120.255.255.254", "120.255.255.255"], correct: 0,
      exp: "الـ IP 120.12.100.3/8 → Network = <strong>120.0.0.0</strong>. عنوان الشبكة = كل بتات الهوست = 0.",
      wrongExp: {1:"120.0.0.1 ده أول عنوان هوست",2:"120.255.255.254 ده آخر عنوان هوست",3:"120.255.255.255 ده البرودكاست"}
    },
    {
      id: "1.24", q: "The IP 120.12.100.3/8, the broadcast address is ______",
      opts: ["120.0.0.0", "120.0.0.1", "120.255.255.254", "120.255.255.255"], correct: 3,
      exp: "البرودكاست لـ 120.12.100.3/8 = <strong>120.255.255.255</strong>. كل بتات الهوست = 1.",
      wrongExp: {0:"ده عنوان الشبكة",1:"ده أول عنوان هوست",2:"ده آخر عنوان هوست صالح"}
    },
    {
      id: "1.25", q: "The IP 120.12.100.3/8, the first address is ______",
      opts: ["120.0.0.0", "120.0.0.1", "120.255.255.254", "120.255.255.255"], correct: 1,
      exp: "أول عنوان هوست صالح = <strong>120.0.0.1</strong> = عنوان الشبكة + 1.",
      wrongExp: {0:"120.0.0.0 ده عنوان الشبكة نفسه (مش هوست)",2:"ده آخر عنوان هوست",3:"ده البرودكاست"}
    },
    {
      id: "1.26", q: "The IP 120.12.100.3/8, the last address is ______",
      opts: ["120.0.0.0", "120.0.0.1", "120.255.255.254", "120.255.255.255"], correct: 2,
      exp: "آخر عنوان هوست صالح = <strong>120.255.255.254</strong> = البرودكاست - 1.",
      wrongExp: {0:"ده عنوان الشبكة",1:"ده أول عنوان هوست",3:"ده البرودكاست (مش هوست صالح)"}
    },
    {
      id: "1.27", q: "The IP 192.168.1.10/24, the first address is ______",
      opts: ["192.168.1.0", "192.168.1.1", "192.168.1.254", "192.168.1.255"], correct: 1,
      exp: "أول عنوان هوست = <strong>192.168.1.1</strong> = عنوان الشبكة (192.168.1.0) + 1.",
      wrongExp: {0:"ده عنوان الشبكة",2:"ده آخر عنوان هوست",3:"ده البرودكاست"}
    },
    {
      id: "1.28", q: "The IP 192.168.1.10/24, the broadcast address is ______",
      opts: ["192.168.1.0", "192.168.1.1", "192.168.1.254", "192.168.1.255"], correct: 3,
      exp: "البرودكاست = <strong>192.168.1.255</strong>. آخر عنوان في الشبكة (كل بتات الهوست = 1).",
      wrongExp: {0:"ده عنوان الشبكة",1:"ده أول هوست",2:"ده آخر هوست صالح"}
    },
    {
      id: "1.29", q: "The IP 192.168.1.10/24, the last address is ______",
      opts: ["192.168.1.0", "192.168.1.1", "192.168.1.254", "192.168.1.255"], correct: 2,
      exp: "آخر عنوان هوست صالح = <strong>192.168.1.254</strong> = البرودكاست - 1.",
      wrongExp: {0:"ده عنوان الشبكة",1:"ده أول هوست",3:"ده البرودكاست (مش هوست)"}
    },
    {
      id: "1.30", q: "The IP 192.168.1.10/24, the Network address is ______",
      opts: ["192.168.1.0", "192.168.0.0", "192.0.0.0", "192.168.1.255"], correct: 0,
      exp: "عنوان الشبكة = <strong>192.168.1.0</strong>. الـ /24 يعني أول 3 octets للشبكة.",
      wrongExp: {1:"192.168.0.0 ده لو /16",2:"192.0.0.0 ده لو /8",3:"ده البرودكاست مش الشبكة"}
    },
    {
      id: "1.31", q: "Given the choices below, which address represents a unicast address?",
      opts: ["255.255.255.255", "224.1.5.2", "192.168.24.59/30", "172.31.128.255/18"], correct: 2,
      exp: "العنوان <strong>192.168.24.59/30</strong> هو عنوان <strong>Unicast</strong> (عنوان لجهاز واحد محدد). العناوين العادية في نطاق Class A, B, C هي Unicast.",
      wrongExp: {0:"255.255.255.255 ده عنوان Broadcast",1:"224.1.5.2 ده عنوان Multicast (Class D: 224-239)",3:"172.31.128.255/18 ممكن يكون unicast بس 192.168.24.59/30 أوضح"}
    },
    {
      id: "1.32", q: "Which address is a public address?",
      opts: ["10.10.10.10", "172.16.0.10", "192.168.1.1", "172.32.10.1"], correct: 3,
      exp: "<strong>172.32.10.1</strong> هو عنوان <strong>Public</strong> لأنه خارج نطاق الـ Private addresses. Private ranges: 10.0.0.0/8, 172.16.0.0-172.31.255.255, 192.168.0.0/16.",
      wrongExp: {0:"10.10.10.10 عنوان Private (10.0.0.0/8)",1:"172.16.0.10 عنوان Private (172.16-172.31)",2:"192.168.1.1 عنوان Private (192.168.0.0/16)"}
    },
    {
      id: "1.33", q: "Which address is a public address? (2)",
      opts: ["10.10.10.10", "172.35.0.10", "192.168.1.1", "172.31.10.1"], correct: 1,
      exp: "<strong>172.35.0.10</strong> هو عنوان <strong>Public</strong> لأن 172.35 خارج نطاق Private (172.16-172.31).",
      wrongExp: {0:"10.10.10.10 عنوان Private",2:"192.168.1.1 عنوان Private",3:"172.31.10.1 عنوان Private (جوه النطاق 172.16-172.31)"}
    },
    {
      id: "1.34", q: "Which address is a loopback address?",
      opts: ["255.255.255.255", "127.0.0.1", "224.168.1.1", "10.10.10.10"], correct: 1,
      exp: "<strong>127.0.0.1</strong> هو عنوان <strong>Loopback</strong>. بيستخدم للاختبار - لما تبعت لـ 127.0.0.1 الرسالة بترجعلك تاني. أي عنوان يبدأ بـ 127 هو loopback.",
      wrongExp: {0:"ده عنوان Broadcast",2:"ده عنوان Multicast",3:"ده عنوان Private عادي"}
    },
    {
      id: "1.35", q: "Which address is a broadcast address?",
      opts: ["255.255.255.255", "127.0.0.1", "224.168.1.1", "10.10.10.10"], correct: 0,
      exp: "<strong>255.255.255.255</strong> هو عنوان <strong>Broadcast</strong>. ده بيبعت الرسالة لكل الأجهزة في الشبكة.",
      wrongExp: {1:"ده عنوان Loopback",2:"ده عنوان Multicast",3:"ده عنوان Unicast عادي"}
    },
    {
      id: "1.36", q: "Which address is a unicast address?",
      opts: ["0.0.0.0", "127.0.0.1", "224.168.1.1", "10.10.10.10"], correct: 3,
      exp: "<strong>10.10.10.10</strong> هو عنوان <strong>Unicast</strong>. عنوان عادي لجهاز واحد في الشبكة.",
      wrongExp: {0:"0.0.0.0 ده default route أو unspecified",1:"127.0.0.1 ده Loopback",2:"224.168.1.1 ده Multicast (Class D)"}
    },
    {
      id: "1.37", q: "Which address is a multicast address?",
      opts: ["0.0.0.0", "127.0.0.1", "224.168.1.1", "10.10.10.10"], correct: 2,
      exp: "<strong>224.168.1.1</strong> هو عنوان <strong>Multicast (Class D: 224-239)</strong>. بيبعت الرسالة لمجموعة محددة من الأجهزة.",
      wrongExp: {0:"0.0.0.0 ده default route",1:"127.0.0.1 ده Loopback",3:"10.10.10.10 ده Unicast"}
    },
    {
      id: "1.38", q: "Which address can be default route address?",
      opts: ["0.0.0.0", "127.0.0.1", "224.168.1.1", "10.10.10.10"], correct: 0,
      exp: "<strong>0.0.0.0</strong> بيستخدم كـ <strong>Default Route</strong>. يعني لو الراوتر مش عارف يوصل لعنوان معين، بيبعته للـ default gateway.",
      wrongExp: {1:"ده Loopback",2:"ده Multicast",3:"ده عنوان عادي مش default route"}
    },
    {
      id: "1.39", q: "The process of changing public address to private address in router is called ______",
      opts: ["Routing", "PAT", "NAT", "Switching"], correct: 2,
      exp: "عملية تحويل العنوان العام للخاص (أو العكس) في الراوتر اسمها <strong>NAT (Network Address Translation)</strong>.",
      wrongExp: {0:"Routing هو اختيار أفضل مسار",1:"PAT (Port Address Translation) نوع من NAT بس بيستخدم البورتات كمان",3:"Switching عملية توجيه الفريمات في السويتش"}
    },
    {
      id: "1.40", q: "The process of choosing the best path in router is called ______",
      opts: ["Routing", "PAT", "NAT", "Switching"], correct: 0,
      exp: "عملية اختيار أفضل مسار في الراوتر اسمها <strong>Routing (التوجيه)</strong>. الراوتر بيستخدم جدول التوجيه (Routing Table) عشان يختار أحسن طريق.",
      wrongExp: {1:"PAT لتحويل العناوين مع البورتات",2:"NAT لتحويل العناوين",3:"Switching للسويتش مش الراوتر"}
    },
    {
      id: "1.41", q: "The process of changing private address to public address in router is called ______",
      opts: ["Routing", "PAT", "NAT", "Switching"], correct: 2,
      exp: "تحويل العنوان الخاص للعام اسمه <strong>NAT</strong>. ده بيحصل لما جهاز في شبكة داخلية يحاول يوصل للإنترنت.",
      wrongExp: {0:"Routing اختيار المسار",1:"PAT نوع من NAT",3:"Switching عملية السويتش"}
    },
    {
      id: "1.42", q: "In classful addressing The IP 150.168.1.3, the subnet mask is ______",
      opts: ["255.255.0.0", "255.0.0.0", "255.255.255.0", "255.255.255.255"], correct: 0,
      exp: "الـ IP 150.168.1.3: أول octet = 150 → <strong>Class B (128-191)</strong> → Subnet Mask = <strong>255.255.0.0</strong>.",
      wrongExp: {1:"ده Class A",2:"ده Class C",3:"ده مش subnet mask لأي class"}
    },
    {
      id: "1.43", q: "______ address is designed to be used in the local LANs and not accessible from the Internet.",
      opts: ["classless", "classful", "Private", "Public"], correct: 2,
      exp: "العنوان <strong>Private</strong> مصمم للشبكات المحلية ومش ممكن توصله من الإنترنت. النطاقات: 10.0.0.0/8، 172.16.0.0/12، 192.168.0.0/16.",
      wrongExp: {0:"classless نظام عنونة مش نوع عنوان",1:"classful نظام عنونة",3:"Public ممكن توصله من الإنترنت"}
    },
    {
      id: "1.44", q: "The router drops the ______ address.",
      opts: ["broadcast", "unicast", "Private", "Public"], correct: 0,
      exp: "الراوتر بيشيل (يوقف) عنوان <strong>Broadcast</strong>. الراوتر مابيمررش البرودكاست من شبكة لشبكة تانية عشان مايعملش flooding.",
      wrongExp: {1:"Unicast بيمرره عادي",2:"Private بيمرره جوه الشبكة",3:"Public بيمرره للإنترنت"}
    },
    {
      id: "1.45", q: "How many bits are needed for sub-netting 4 subnets?",
      opts: ["1", "2", "3", "4"], correct: 1,
      exp: "لتقسيم الشبكة لـ 4 subnets محتاجين <strong>2 bits</strong> لأن 2² = 4.",
      wrongExp: {0:"2¹ = 2 بس مش 4",2:"2³ = 8 أكتر من اللازم",3:"2⁴ = 16 أكتر من اللازم"}
    },
    {
      id: "1.46", q: "How many bits are needed for sub-netting 2 subnets?",
      opts: ["1", "2", "3", "4"], correct: 0,
      exp: "لتقسيم الشبكة لـ 2 subnets محتاجين <strong>1 bit</strong> لأن 2¹ = 2.",
      wrongExp: {1:"2² = 4 أكتر من اللازم",2:"2³ = 8 أكتر من اللازم",3:"2⁴ = 16 أكتر من اللازم"}
    },
    {
      id: "1.47", q: "How many bits are needed for sub-netting 10 subnets?",
      opts: ["1", "2", "3", "4"], correct: 3,
      exp: "لـ 10 subnets محتاجين <strong>4 bits</strong> لأن 2³ = 8 (مش كفاية) لكن 2⁴ = 16 ≥ 10. لازم نلاقي أقل n حيث 2ⁿ ≥ 10.",
      wrongExp: {0:"2¹ = 2 < 10",1:"2² = 4 < 10",2:"2³ = 8 < 10"}
    },
    {
      id: "1.48", q: "How many bits are needed for sub-netting 7 subnets?",
      opts: ["1", "2", "3", "4"], correct: 2,
      exp: "لـ 7 subnets محتاجين <strong>3 bits</strong> لأن 2³ = 8 ≥ 7.",
      wrongExp: {0:"2¹ = 2 < 7",1:"2² = 4 < 7",3:"2⁴ = 16 أكتر من اللازم (3 كافية)"}
    },
    {
      id: "1.49", q: "The subnet mask for the Network 10.0.0.0/10 is ______",
      opts: ["255.192.0.0", "192.0.0.0", "255.255.192.0", "255.255.255.192"], correct: 0,
      exp: "/10 يعني أول 10 bits = 1. يعني <strong>11111111.11000000.00000000.00000000 = 255.192.0.0</strong>",
      wrongExp: {1:"192.0.0.0 غلط - أول octet لازم 255",2:"255.255.192.0 ده /18",3:"255.255.255.192 ده /26"}
    },
    {
      id: "1.50", q: "The subnet mask for the Network 172.16.0.0/18 is ______",
      opts: ["255.192.0.0", "192.0.0.0", "255.255.192.0", "255.255.255.192"], correct: 2,
      exp: "/18 يعني أول 18 bits = 1. يعني <strong>11111111.11111111.11000000.00000000 = 255.255.192.0</strong>",
      wrongExp: {0:"255.192.0.0 ده /10",1:"192.0.0.0 غلط",3:"255.255.255.192 ده /26"}
    },
    {
      id: "1.51", q: "The subnet mask for the Network 192.168.0.0/26 is ______",
      opts: ["255.192.0.0", "192.0.0.0", "255.255.192.0", "255.255.255.192"], correct: 3,
      exp: "/26 يعني أول 26 bits = 1. يعني <strong>11111111.11111111.11111111.11000000 = 255.255.255.192</strong>",
      wrongExp: {0:"255.192.0.0 ده /10",1:"192.0.0.0 غلط",2:"255.255.192.0 ده /18"}
    },
    {
      id: "1.52", q: "The network 172.16.0.0/18 is sub-netted into 6 equal sub nets, the new sub nets is /____",
      opts: ["19", "20", "21", "22"], correct: 2,
      exp: "لتقسيم /18 لـ 6 subnets: 2ⁿ ≥ 6 → n = 3 (2³=8). الـ prefix الجديد = 18 + 3 = <strong>/21</strong>.",
      wrongExp: {0:"/19 = 18+1 → 2 subnets بس",1:"/20 = 18+2 → 4 subnets بس (أقل من 6)",3:"/22 = 18+4 → 16 subnet (أكتر من اللازم)"}
    },
    {
      id: "1.53", q: "______ is the suitable subnet mask for 1000 hosts in a computer network.",
      opts: ["255.255.240.0", "255.255.0.0", "255.255.252.0", "255.255.255.128"], correct: 2,
      exp: "لـ 1000 host: 2ⁿ - 2 ≥ 1000 → n = 10 (2¹⁰ = 1024, 1024-2 = 1022). Host bits = 10 → Prefix = 32-10 = /22 = <strong>255.255.252.0</strong>",
      wrongExp: {0:"255.255.240.0 = /20 → 4094 host (أكتر من اللازم)",1:"255.255.0.0 = /16 → 65534 host (كتير جداً)",3:"255.255.255.128 = /25 → 126 host (أقل من 1000)"}
    },
    {
      id: "1.54", q: "______ is the suitable subnet mask for 100 hosts in a computer network.",
      opts: ["255.255.255.240", "192.0.0.0", "255.255.192.0", "255.255.255.128"], correct: 3,
      exp: "لـ 100 host: 2ⁿ - 2 ≥ 100 → n = 7 (2⁷ = 128, 128-2 = 126). Prefix = 32-7 = /25 = <strong>255.255.255.128</strong>",
      wrongExp: {0:"255.255.255.240 = /28 → 14 host (أقل من 100)",1:"192.0.0.0 مش subnet mask صحيح",2:"255.255.192.0 = /18 → 16382 host (كتير جداً)"}
    },
    {
      id: "1.55", q: "______ is the suitable subnet mask for 10 hosts in a computer network.",
      opts: ["255.255.255.240", "192.0.0.0", "255.255.192.0", "255.255.255.128"], correct: 0,
      exp: "لـ 10 hosts: 2ⁿ - 2 ≥ 10 → n = 4 (2⁴ = 16, 16-2 = 14). Prefix = 32-4 = /28 = <strong>255.255.255.240</strong>",
      wrongExp: {1:"192.0.0.0 مش subnet mask صحيح",2:"255.255.192.0 كبير جداً",3:"255.255.255.128 = /25 → 126 host (أكتر من اللازم)"}
    },
    {
      id: "1.56", q: "The network 172.16.0.0/18 is sub-netted into 2 equal sub nets, the new sub nets is /____",
      opts: ["19", "20", "21", "22"], correct: 0,
      exp: "2 subnets: 2¹ = 2 → n = 1. Prefix جديد = 18 + 1 = <strong>/19</strong>.",
      wrongExp: {1:"/20 = 4 subnets",2:"/21 = 8 subnets",3:"/22 = 16 subnets"}
    },
    {
      id: "1.57", q: "The network 172.16.0.0/18 is sub-netted into 12 equal sub nets, the new sub nets is /____",
      opts: ["19", "20", "21", "22"], correct: 3,
      exp: "12 subnets: 2ⁿ ≥ 12 → n = 4 (2⁴=16). Prefix جديد = 18 + 4 = <strong>/22</strong>.",
      wrongExp: {0:"/19 → 2 subnets",1:"/20 → 4 subnets",2:"/21 → 8 subnets (أقل من 12)"}
    },
    {
      id: "1.58", q: "The network 172.16.0.0/18 is sub-netted into 3 equal sub nets, the new sub nets is /____",
      opts: ["19", "20", "21", "22"], correct: 1,
      exp: "3 subnets: 2ⁿ ≥ 3 → n = 2 (2²=4). Prefix جديد = 18 + 2 = <strong>/20</strong>.",
      wrongExp: {0:"/19 → 2 subnets (أقل من 3)",2:"/21 → 8 subnets",3:"/22 → 16 subnets"}
    },
    {
      id: "1.59", q: "Sub-netting with non-equal subnet mask saving more IPs",
      opts: ["Yes", "No"], correct: 0,
      exp: "<strong>نعم (Yes)</strong>. الـ VLSM (Variable Length Subnet Mask) بيوفر عناوين IP أكتر لأنه بيقسم الشبكة حسب الاحتياج الفعلي لكل subnet.",
      wrongExp: {1:"غلط - VLSM فعلاً بيوفر عناوين أكتر من الـ fixed-length subnetting"}
    },
    {
      id: "1.60", q: "When you connect into your home ADSL, you have ______ IP.",
      opts: ["Public", "Private"], correct: 1,
      exp: "لما بتتوصل بالـ ADSL في البيت بتاخد عنوان <strong>Private</strong>. الراوتر بتاعك بيعمل NAT عشان يحول العنوان الخاص لعام لما تتصل بالإنترنت.",
      wrongExp: {0:"Public بيبقى على الراوتر من جهة الـ ISP مش على جهازك"}
    },
    {
      id: "1.61", q: "The _______ is decremented by one when transmitted to another router.",
      opts: ["IHL", "TTL", "Header Checksum", "Flag"], correct: 1,
      exp: "الـ <strong>TTL (Time To Live)</strong> بينقص واحد مع كل راوتر الباكت بيعدي عليه. لما يوصل 0 الباكت بيترمي.",
      wrongExp: {0:"IHL بيحدد حجم الهيدر",2:"Header Checksum للتأكد من صحة الهيدر",3:"Flag بيحدد لو الباكت متقسم"}
    },
    {
      id: "1.62", q: "The ______ field is one when the packet is fragment.",
      opts: ["IHL", "TTL", "Header Checksum", "Flag"], correct: 3,
      exp: "الـ <strong>Flag</strong> بيبقى 1 لما الباكت يتقسم (Fragment). بيحدد لو في أجزاء تانية ولا لأ.",
      wrongExp: {0:"IHL لحجم الهيدر",1:"TTL لعدد القفزات",2:"Header Checksum للخطأ"}
    },
    {
      id: "1.63", q: "The ______ field is used for error checking of packet header.",
      opts: ["IHL", "TTL", "Header Checksum", "Flag"], correct: 2,
      exp: "الـ <strong>Header Checksum</strong> بيستخدم للتأكد من صحة هيدر الباكت وإن مافيهوش أخطاء.",
      wrongExp: {0:"IHL لحجم الهيدر",1:"TTL لعمر الباكت",3:"Flag للتقسيم"}
    },
    {
      id: "1.64", q: "The ______ field specifies the size of the packet header.",
      opts: ["IHL", "TTL", "Header Checksum", "Flag"], correct: 0,
      exp: "الـ <strong>IHL (Internet Header Length)</strong> بيحدد حجم هيدر الباكت. القيمة بتبقى بالـ 4-byte words.",
      wrongExp: {1:"TTL لعمر الباكت",2:"Header Checksum للخطأ",3:"Flag للتقسيم"}
    },
    {
      id: "1.65", q: "______ is best path determination",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 2,
      exp: "الـ <strong>Router</strong> هو اللي بيحدد أفضل مسار (Best Path Determination) باستخدام جدول التوجيه.",
      wrongExp: {0:"Hub بيكرر الإشارة بس",1:"Switch بيوجه الفريمات جوه LAN",3:"Hub و Switch مابيعملوش routing"}
    },
    {
      id: "1.66", q: "______ is creating routing table",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 2,
      exp: "الـ <strong>Router</strong> هو اللي بيعمل Routing Table ويستخدمها عشان يوجه الباكتس.",
      wrongExp: {0:"Hub مافيهوش routing table",1:"Switch عنده MAC address table مش routing table",3:"ولا Hub ولا Switch بيعملوا routing table"}
    },
    {
      id: "1.67", q: "______ is connecting different LANs",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 2,
      exp: "الـ <strong>Router</strong> بيربط شبكات LAN مختلفة ببعضها. ده الدور الأساسي للراوتر.",
      wrongExp: {0:"Hub بيشتغل جوه LAN واحدة",1:"Switch بيشتغل جوه LAN واحدة",3:"Hub و Switch للشبكة المحلية بس"}
    },
    {
      id: "1.68", q: "______ is connecting different devices in one LAN.",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 3,
      exp: "كل من <strong>Hub و Switch</strong> بيربطوا أجهزة مختلفة جوه <strong>LAN واحدة</strong>.",
      wrongExp: {0:"Hub لوحده يربط بس Switch كمان بيربط",1:"Switch لوحده يربط بس Hub كمان",2:"Router بيربط LANs مختلفة مش أجهزة جوه LAN واحدة"}
    },
    {
      id: "1.69", q: "All devices in the LAN must have the same ______ addresses.",
      opts: ["Network", "gateway", "IP", "a & b"], correct: 3,
      exp: "كل الأجهزة في الـ LAN لازم يكون عندها نفس <strong>عنوان الشبكة (Network) ونفس الـ Gateway</strong>. الـ Network address واحد والـ Gateway (الراوتر) واحد.",
      wrongExp: {0:"Network لوحده صح بس Gateway كمان لازم يكون نفسه",1:"Gateway لوحده صح بس Network كمان",2:"IP لازم يكون مختلف لكل جهاز"}
    },
    {
      id: "1.70", q: "All devices in the LAN must have different ______ addresses.",
      opts: ["Network", "gateway", "IP", "a & b"], correct: 2,
      exp: "كل جهاز لازم يكون عنده عنوان <strong>IP مختلف</strong> عن باقي الأجهزة في الـ LAN. عشان كل جهاز يبقى مميز.",
      wrongExp: {0:"Network address بيبقى نفسه لكل الأجهزة في الـ LAN",1:"Gateway بيبقى نفسه",3:"Network و Gateway بيبقوا نفسهم"}
    },
    {
      id: "1.71", q: "The Network address is the result of AND the IP and ______ addresses.",
      opts: ["Network", "gateway", "subnet mask", "a & b"], correct: 2,
      exp: "عنوان الشبكة = IP AND <strong>Subnet Mask</strong>. عملية AND بين الـ IP والـ Subnet Mask بتطلع عنوان الشبكة.",
      wrongExp: {0:"Network ده النتيجة مش المدخل",1:"Gateway مش بيستخدم في العملية",3:"غلط"}
    },
    {
      id: "1.72", q: "The routing table is found in ______",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 2,
      exp: "جدول التوجيه (Routing Table) موجود في <strong>الراوتر (Router)</strong> بس.",
      wrongExp: {0:"Hub مافيهوش جدول توجيه",1:"Switch عنده MAC table مش routing table",3:"Hub و Switch مافيهمش routing table"}
    },
    {
      id: "1.73", q: "The routing table is created to connect ______ together",
      opts: ["End devices", "Networks", "MAC", "a & b"], correct: 1,
      exp: "جدول التوجيه بيتعمل عشان يربط <strong>الشبكات (Networks)</strong> ببعضها. بيحتوي على معلومات عن كل شبكة وإزاي يوصلها.",
      wrongExp: {0:"End devices بيتوصلوا عن طريق السويتش",2:"MAC مش networks",3:"End devices و MAC مش الإجابة"}
    },
    {
      id: "1.74", q: "Static routing and dynamic routing are working in ______",
      opts: ["Hub", "Switch", "Router", "a & b"], correct: 2,
      exp: "الـ Static و Dynamic Routing بيشتغلوا في <strong>الراوتر (Router)</strong>. Static = يدوي، Dynamic = تلقائي.",
      wrongExp: {0:"Hub مابيعملش routing",1:"Switch مابيعملش routing",3:"Hub و Switch مابيعملوش routing"}
    },
    {
      id: "1.75", q: "If the TTL reached ______, the packet will be dropped.",
      opts: ["0", "8", "32", "255"], correct: 0,
      exp: "لما الـ TTL يوصل <strong>0</strong> الباكت بيترمي (dropped). ده بيمنع الباكتس إنها تفضل تلف في الشبكة للأبد.",
      wrongExp: {1:"8 مش القيمة اللي بيتشال عندها",2:"32 مش القيمة",3:"255 ده أعلى قيمة للـ TTL"}
    },
    {
      id: "1.76", q: "The maximum value of the TTL field is ______",
      opts: ["0", "8", "32", "255"], correct: 3,
      exp: "أعلى قيمة للـ TTL هي <strong>255</strong> لأن الـ TTL field حجمه 8 bits (2⁸ - 1 = 255).",
      wrongExp: {0:"0 ده أقل قيمة",1:"8 مش القيمة العليا",2:"32 مش القيمة العليا"}
    },
    {
      id: "1.77", q: "The minimum value of the TTL field is ______",
      opts: ["0", "8", "32", "255"], correct: 0,
      exp: "أقل قيمة للـ TTL هي <strong>0</strong>. لما يوصل 0 الباكت بيترمي.",
      wrongExp: {1:"8 مش أقل قيمة",2:"32 مش أقل قيمة",3:"255 ده أعلى قيمة"}
    },
    {
      id: "1.78", q: "If the TTL value was 223, it means there are ______ routers between source and destination.",
      opts: ["0", "8", "32", "255"], correct: 2,
      exp: "لو TTL = 223 والقيمة الابتدائية كانت 255 → عدد الراوترات = 255 - 223 = <strong>32</strong> راوتر.",
      wrongExp: {0:"0 يعني مافيش راوترات",1:"8 يعني TTL كان 247",3:"255 هي القيمة الابتدائية مش عدد الراوترات"}
    },
    {
      id: "1.79", q: "Which IP address is valid?",
      opts: ["10.10.10.0.0", "172.168.1.1", "AB:01:C2:D3:97:FF"], correct: 1,
      exp: "<strong>172.168.1.1</strong> هو عنوان IP صحيح. مكون من 4 octets مفصولة بنقط وكل octet من 0-255.",
      wrongExp: {0:"10.10.10.0.0 فيه 5 أجزاء - IP لازم 4 أجزاء بس",2:"AB:01:C2:D3:97:FF ده شكل MAC address مش IP"}
    },
    {
      id: "1.80", q: "Which MAC address is valid?",
      opts: ["10.10.10.0.0", "172.168.1.1", "AB:01:C2:D3:97:FF"], correct: 2,
      exp: "<strong>AB:01:C2:D3:97:FF</strong> هو عنوان MAC صحيح. مكون من 6 أجزاء hexadecimal مفصولة بـ (:)، إجمالي 48 bit.",
      wrongExp: {0:"ده مش MAC - فيه 5 أجزاء decimal",1:"ده عنوان IP مش MAC"}
    },
    {
      id: "1.81", q: "The IP protocol is ______",
      opts: ["connectionless", "best effort", "media independent", "All are correct"], correct: 3,
      exp: "بروتوكول IP هو <strong>كل الإجابات صح</strong>: connectionless (مابيعملش اتصال)، best effort (مابيضمنش الوصول)، media independent (بيشتغل على أي وسط).",
      wrongExp: {0:"صح بس مش الإجابة الكاملة",1:"صح بس مش الكاملة",2:"صح بس مش الكاملة"}
    },
    {
      id: "1.82", q: "The TCP protocol is ______",
      opts: ["connection-oriented", "best effort", "media independent", "Non is correct"], correct: 0,
      exp: "بروتوكول TCP هو <strong>connection-oriented</strong>. بيعمل اتصال (3-way handshake) الأول.",
      wrongExp: {1:"best effort ده وصف IP مش TCP",2:"media independent ده وصف IP",3:"الإجابة موجودة"}
    },
    {
      id: "1.83", q: "Router may have to fragment the ______",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 2,
      exp: "الراوتر ممكن يضطر يقسم (fragment) الـ <strong>Packet</strong>. لو حجم الباكت أكبر من الـ MTU للشبكة التالية.",
      wrongExp: {0:"Segment بتتعامل معاه طبقة النقل",1:"Frame بتتعامل معاه طبقة Data Link",3:"PDU بتتعامل معاه طبقة التطبيقات"}
    },
    {
      id: "1.84", q: "Router takes its decision from the ______",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 2,
      exp: "الراوتر بياخد قراره من الـ <strong>Packet</strong> (Layer 3). بيقرأ الـ IP Header عشان يعرف يوجه البيانات فين.",
      wrongExp: {0:"Segment خاص بـ Layer 4",1:"Frame خاص بـ Layer 2 (السويتش)",3:"PDU خاص بـ Layer 7"}
    },
    {
      id: "1.85", q: "Switch takes its decision from the ______",
      opts: ["Segment", "Frame", "Packet", "PDU"], correct: 1,
      exp: "السويتش بياخد قراره من الـ <strong>Frame</strong> (Layer 2). بيقرأ الـ MAC Address في الفريم عشان يعرف يبعت الداتا على أي بورت.",
      wrongExp: {0:"Segment خاص بـ Layer 4",2:"Packet خاص بـ Layer 3 (الراوتر)",3:"PDU خاص بـ Layer 7"}
    },
    {
      id: "1.86", q: "The IPv4 header has at least ______ bytes",
      opts: ["4", "8", "20", "32"], correct: 2,
      exp: "هيدر IPv4 حجمه <strong>20 bytes</strong> كحد أدنى (بدون Options). ممكن يوصل لـ 60 bytes مع الـ Options.",
      wrongExp: {0:"4 bytes صغير جداً",1:"8 bytes ده حجم UDP header",3:"32 bits = 4 bytes (ده حجم كل سطر في الهيدر مش الهيدر كله)"}
    },
    {
      id: "1.87", q: "The IPv4 address has ______ bits length",
      opts: ["4", "8", "20", "32"], correct: 3,
      exp: "عنوان IPv4 طوله <strong>32 bits</strong> (4 bytes). مقسم لـ 4 octets كل واحد 8 bits.",
      wrongExp: {0:"4 ده عدد الأجزاء (octets) مش عدد البتات",1:"8 ده حجم octet واحد",2:"20 ده حجم هيدر IP"}
    },
    {
      id: "1.88", q: "The IPv4 address is divided into ______ octets",
      opts: ["4", "8", "20", "32"], correct: 0,
      exp: "عنوان IPv4 مقسم لـ <strong>4 octets</strong>. كل octet = 8 bits. مثال: 192.168.1.1 (4 أجزاء).",
      wrongExp: {1:"8 ده عدد البتات في كل octet",2:"20 ده حجم الهيدر",3:"32 ده إجمالي البتات"}
    },
    {
      id: "1.89", q: "How many hosts in this classful network 192.168.0.0?",
      opts: ["254", "256", "1022", "1024"], correct: 0,
      exp: "192.168.0.0 → Class C → 8 host bits → 2⁸ - 2 = <strong>254 host</strong>. بنشيل 2 (واحد للشبكة وواحد للبرودكاست).",
      wrongExp: {1:"256 ده من غير ما نشيل عنوان الشبكة والبرودكاست",2:"1022 ده لو /22 مش /24",3:"1024 ده لو /22 من غير ما نشيل"}
    },
    {
      id: "1.90", q: "How many hosts in this network 192.168.0.0/22?",
      opts: ["254", "256", "1022", "1024"], correct: 2,
      exp: "/22 يعني 32-22 = 10 host bits → 2¹⁰ - 2 = <strong>1022 host</strong>.",
      wrongExp: {0:"254 ده لو /24",1:"256 ده لو /24 من غير ما نشيل",3:"1024 من غير ما نشيل عنوان الشبكة والبرودكاست"}
    }
  ],
  essay: [
    {
      q: "For the IP 140.140.140.140, Complete the following",
      answer: `<h4>حل مسألة IP 140.140.140.140:</h4>
<table><tr><th>المطلوب</th><th>الإجابة</th><th>السبب</th></tr>
<tr><td>Network Class</td><td><strong>B</strong></td><td>140 في نطاق 128-191</td></tr>
<tr><td>Subnet Mask</td><td><strong>255.255.0.0</strong></td><td>Class B = /16</td></tr>
<tr><td>Network Address</td><td><strong>140.140.0.0</strong></td><td>IP AND Subnet Mask</td></tr>
<tr><td>Broadcast Address</td><td><strong>140.140.255.255</strong></td><td>Host bits كلها 1</td></tr>
<tr><td>First Address</td><td><strong>140.140.0.1</strong></td><td>Network + 1</td></tr>
<tr><td>Last Address</td><td><strong>140.140.255.254</strong></td><td>Broadcast - 1</td></tr>
<tr><td>No. of Hosts</td><td><strong>2¹⁶ - 2 = 65,534</strong></td><td>16 host bits</td></tr></table>`
    },
    {
      q: "Divide network 10.0.0.0/10 into 4 subnets",
      answer: `<h4>تقسيم شبكة 10.0.0.0/10 إلى 4 subnets:</h4>
<p>عدد البتات المطلوبة = log₂(4) = <strong>2 bits</strong></p>
<p>الـ Prefix الجديد = 10 + 2 = <strong>/12</strong></p>
<p>الـ Subnet Mask = <strong>255.240.0.0</strong></p>
<table><tr><th>Subnet</th><th>Network</th><th>Broadcast</th><th>First Host</th><th>Last Host</th></tr>
<tr><td>1st</td><td>10.0.0.0</td><td>10.15.255.255</td><td>10.0.0.1</td><td>10.15.255.254</td></tr>
<tr><td>2nd</td><td>10.16.0.0</td><td>10.31.255.255</td><td>10.16.0.1</td><td>10.31.255.254</td></tr>
<tr><td>3rd</td><td>10.32.0.0</td><td>10.47.255.255</td><td>10.32.0.1</td><td>10.47.255.254</td></tr>
<tr><td>4th</td><td>10.48.0.0</td><td>10.63.255.255</td><td>10.48.0.1</td><td>10.63.255.254</td></tr></table>`
    }
  ]
},

// =====================================================
// ASSESSMENT 4 - 06/05/2026 - Data Link & Physical
// =====================================================
assessment4: {
  title: "Assessment 4",
  subtitle: "Data Link Layer, Physical Layer & Cabling",
  date: "06/05/2026",
  color: "#c084fc",
  mcq: [
    {
      id: "1.1", q: "______ in data link layer interacts with the network layer protocol.",
      opts: ["MAC", "LLC", "TCP", "IP"], correct: 1,
      exp: "<strong>LLC (Logical Link Control)</strong> هو الجزء في طبقة Data Link اللي بيتواصل مع طبقة الشبكة. بيحدد أي بروتوكول شبكة بيستخدم.",
      wrongExp: {0:"MAC بيتواصل مع الطبقة الفيزيائية",2:"TCP في طبقة النقل مش Data Link",3:"IP في طبقة الشبكة مش Data Link"}
    },
    {
      id: "1.2", q: "______ in data link layer interacts with the physical layer.",
      opts: ["MAC", "LLC", "TCP", "IP"], correct: 0,
      exp: "<strong>MAC (Media Access Control)</strong> هو الجزء في طبقة Data Link اللي بيتواصل مع الطبقة الفيزيائية. بيتحكم في وضع البيانات على الوسط.",
      wrongExp: {1:"LLC بيتواصل مع طبقة الشبكة",2:"TCP في طبقة النقل",3:"IP في طبقة الشبكة"}
    },
    {
      id: "1.3", q: "______ places information in the frame that identifies which Network layer protocol is being used.",
      opts: ["MAC", "LLC", "TCP", "IP"], correct: 1,
      exp: "<strong>LLC</strong> بيحط معلومات في الفريم بتحدد أي بروتوكول شبكة بيتم استخدامه (مثلاً IPv4 أو IPv6).",
      wrongExp: {0:"MAC مسؤول عن العنونة الفيزيائية والوصول للوسط",2:"TCP في طبقة النقل",3:"IP بروتوكول شبكة مش جزء من Data Link"}
    },
    {
      id: "1.4", q: "______ provides Data Link layer addressing and delimiting of data.",
      opts: ["MAC", "LLC", "TCP", "IP"], correct: 0,
      exp: "<strong>MAC</strong> بيوفر العنونة في طبقة Data Link (MAC Address) وبيحدد حدود البيانات في الفريم.",
      wrongExp: {1:"LLC مسؤول عن التواصل مع طبقة الشبكة",2:"TCP في طبقة النقل",3:"IP في طبقة الشبكة"}
    },
    {
      id: "1.5", q: "Which protocols are used in data link layer?",
      opts: ["Ethernet", "PPP", "Wireless", "All are correct"], correct: 3,
      exp: "<strong>كلهم صح</strong>. Ethernet و PPP و Wireless كلهم بروتوكولات بتشتغل في طبقة Data Link.",
      wrongExp: {0:"صح بس مش الإجابة الكاملة",1:"صح بس مش الكاملة",2:"صح بس مش الكاملة"}
    },
    {
      id: "1.6", q: "______ are sub layers of data link layer",
      opts: ["MAC & IP", "TCP & MAC", "LLC & MAC", "TCP & IP"], correct: 2,
      exp: "طبقة Data Link مقسمة لـ <strong>LLC و MAC</strong>. LLC فوق (بتتواصل مع Network) و MAC تحت (بتتواصل مع Physical).",
      wrongExp: {0:"IP في طبقة الشبكة مش Data Link",1:"TCP في طبقة النقل",3:"TCP و IP مش في Data Link"}
    },
    {
      id: "1.7", q: "______ is a data link layer device",
      opts: ["Router", "Switch", "Server", "None"], correct: 1,
      exp: "الـ <strong>Switch</strong> هو جهاز طبقة Data Link (Layer 2). بيستخدم MAC Address عشان يوجه الفريمات.",
      wrongExp: {0:"Router جهاز Layer 3 (Network)",2:"Server جهاز End Device",3:"الإجابة موجودة - Switch"}
    },
    {
      id: "1.8", q: "Switch is ______ layer device",
      opts: ["Physical", "Transport", "Network", "Data link"], correct: 3,
      exp: "السويتش جهاز <strong>طبقة Data Link</strong> (Layer 2).",
      wrongExp: {0:"Physical ده طبقة الهب",1:"Transport ده طبقة TCP/UDP",2:"Network ده طبقة الراوتر"}
    },
    {
      id: "1.9", q: "______ layer describes the role of bits in representing a frame as it is transported across the local media",
      opts: ["Physical", "Transport", "Network", "Data link"], correct: 3,
      exp: "طبقة <strong>Data Link</strong> بتوصف دور البتات في تمثيل الفريم وهو بيتنقل على الوسط المحلي.",
      wrongExp: {0:"Physical بتنقل البتات كإشارات",1:"Transport مش بتتعامل مع الفريمات",2:"Network بتتعامل مع الباكتس"}
    },
    {
      id: "1.10", q: "The role of the OSI ______ layer is to encode the binary digits",
      opts: ["Physical", "Transport", "Network", "Data link"], correct: 0,
      exp: "طبقة <strong>Physical</strong> مسؤولة عن تحويل (encode) البتات الثنائية لإشارات كهربائية أو ضوئية أو لاسلكية.",
      wrongExp: {1:"Transport مش بتتعامل مع الترميز",2:"Network مش بتتعامل مع الترميز",3:"Data Link بتتعامل مع الفريمات"}
    },
    {
      id: "1.11", q: "______ is the fundamental functions of the Physical layer.",
      opts: ["Data encoding", "Signaling", "a & b", "Non is correct"], correct: 2,
      exp: "الوظائف الأساسية للطبقة الفيزيائية هي <strong>Data Encoding و Signaling</strong>. Encoding = تحويل البتات لشكل مناسب، Signaling = إرسال الإشارات.",
      wrongExp: {0:"صح بس مش الإجابة الكاملة",1:"صح بس مش الكاملة",3:"غلط - الإجابتين صح"}
    },
    {
      id: "1.12", q: "______ cable is the least expensive cost",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP (Unshielded Twisted Pair)</strong> هو الأرخص. عشان كده هو الأكثر استخداماً في الشبكات المحلية.",
      wrongExp: {1:"STP أغلى من UTP بسبب الحماية الإضافية",2:"Coaxial أغلى من UTP",3:"Fiber optics الأغلى"}
    },
    {
      id: "1.13", q: "______ cable is the most expensive cost",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 3,
      exp: "كابل <strong>Fiber Optics (الألياف البصرية)</strong> هو الأغلى. بس بيوفر أعلى سرعة وأطول مسافة.",
      wrongExp: {0:"UTP الأرخص",1:"STP أغلى من UTP بس أرخص من Fiber",2:"Coaxial أرخص من Fiber"}
    },
    {
      id: "1.14", q: "______ cable has the fastest speed",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 3,
      exp: "كابل <strong>Fiber Optics</strong> أسرع نوع كابل. بيوصل لسرعات 100 Gbps وأكتر.",
      wrongExp: {0:"UTP أبطأ",1:"STP مقارب لـ UTP في السرعة",2:"Coaxial أبطأ"}
    },
    {
      id: "1.15", q: "______ cable has the least speed",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP</strong> عنده أقل سرعة مقارنة بالأنواع التانية (في الاستخدامات الأساسية).",
      wrongExp: {1:"STP أسرع شوية من UTP",2:"Coaxial ممكن يكون أسرع في بعض التطبيقات",3:"Fiber الأسرع"}
    },
    {
      id: "1.16", q: "______ cable is the easiest in installation",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP</strong> أسهل في التركيب. خفيف ومرن وسهل التعامل معاه.",
      wrongExp: {1:"STP أصعب بسبب الحماية الإضافية",2:"Coaxial أصعب من UTP",3:"Fiber الأصعب في التركيب"}
    },
    {
      id: "1.17", q: "______ cable is the hardest in installation",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 3,
      exp: "كابل <strong>Fiber Optics</strong> الأصعب في التركيب. محتاج أدوات خاصة وتقنيات متقدمة ودقة عالية.",
      wrongExp: {0:"UTP الأسهل",1:"STP أصعب من UTP بس أسهل من Fiber",2:"Coaxial أسهل من Fiber"}
    },
    {
      id: "1.18", q: "______ cable is the least susceptibility to interference",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 3,
      exp: "<strong>Fiber Optics</strong> أقل تأثراً بالتداخل (interference) لأنه بيستخدم الضوء مش الكهرباء. مافيش تداخل كهرومغناطيسي.",
      wrongExp: {0:"UTP الأكثر تأثراً بالتداخل",1:"STP أقل تأثراً من UTP بس أكتر من Fiber",2:"Coaxial أقل تأثراً من UTP بس أكتر من Fiber"}
    },
    {
      id: "1.19", q: "______ cable is the most susceptibility to interference",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "<strong>UTP</strong> الأكثر تأثراً بالتداخل الكهرومغناطيسي لأنه من غير حماية (Unshielded).",
      wrongExp: {1:"STP عنده حماية (Shield) بتقلل التداخل",2:"Coaxial عنده حماية أكتر",3:"Fiber مش بيتأثر بالتداخل خالص"}
    },
    {
      id: "1.20", q: "______ cable consists of hollow outer cylindrical conductor that surrounds a single inner wire",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 2,
      exp: "كابل <strong>Coaxial</strong> بيتكون من سلك داخلي محاط بموصل خارجي أسطواني مجوف. بيستخدم في التلفزيون والشبكات القديمة.",
      wrongExp: {0:"UTP فيه أزواج أسلاك ملفوفة",1:"STP زي UTP بس مع حماية",3:"Fiber فيه ألياف زجاجية"}
    },
    {
      id: "1.21", q: "______ cable combines the techniques of shielding, cancellation, and twisting of wires",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 1,
      exp: "كابل <strong>STP (Shielded Twisted Pair)</strong> بيجمع بين الحماية (Shielding) والإلغاء (Cancellation) ولف الأسلاك (Twisting).",
      wrongExp: {0:"UTP فيه twisting و cancellation بس من غير shielding",2:"Coaxial تصميمه مختلف",3:"Fiber بيستخدم الضوء"}
    },
    {
      id: "1.22", q: "______ cable is a four-pair wire medium used in a variety of networks",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP</strong> فيه 4 أزواج من الأسلاك (8 أسلاك) وبيستخدم في أنواع كتير من الشبكات.",
      wrongExp: {1:"STP كمان 4 أزواج بس UTP أكثر استخداماً",2:"Coaxial سلك واحد مش 4 أزواج",3:"Fiber ألياف ضوئية مش أسلاك نحاس"}
    },
    {
      id: "1.23", q: "______ cable has maximum 100m length in LAN",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP</strong> أقصى مسافة في الـ LAN هي <strong>100 متر</strong>. بعد كده الإشارة بتضعف.",
      wrongExp: {1:"STP ممكن يوصل أكتر شوية",2:"Coaxial ممكن يوصل مسافات أطول",3:"Fiber يوصل لكيلومترات"}
    },
    {
      id: "1.24", q: "______ cable is the best in connecting small LANs",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 0,
      exp: "كابل <strong>UTP</strong> الأفضل للشبكات المحلية الصغيرة. رخيص وسهل التركيب وكفاية للمسافات القصيرة.",
      wrongExp: {1:"STP أغلى ومش ضروري للشبكات الصغيرة",2:"Coaxial قديم ومش عملي",3:"Fiber غالي للشبكات الصغيرة"}
    },
    {
      id: "1.25", q: "______ cable is the best in connecting wide WANs",
      opts: ["UTP", "STP", "Coaxial", "Fiber optics"], correct: 3,
      exp: "كابل <strong>Fiber Optics</strong> الأفضل للشبكات الواسعة (WANs). بيوصل لمسافات كبيرة بسرعات عالية جداً.",
      wrongExp: {0:"UTP مسافته محدودة (100م)",1:"STP مسافته محدودة",2:"Coaxial مش عملي للـ WANs الحديثة"}
    },
    {
      id: "1.26", q: "______ UTP cable is used in connecting DTE with DCE",
      opts: ["Straight", "Cross", "Rolled-Over", "a & b"], correct: 0,
      exp: "كابل <strong>Straight-Through</strong> بيستخدم لتوصيل DTE (زي الكمبيوتر) مع DCE (زي السويتش). يعني أجهزة مختلفة.",
      wrongExp: {1:"Cross بيستخدم لتوصيل أجهزة متشابهة",2:"Rolled-Over للتوصيل بالـ Console port",3:"Cross مش مع DTE-DCE"}
    },
    {
      id: "1.27", q: "______ UTP cable is used in connecting DTE with DTE",
      opts: ["Straight", "Cross", "Rolled-Over", "a & b"], correct: 1,
      exp: "كابل <strong>Cross-Over</strong> بيستخدم لتوصيل DTE مع DTE (مثلاً كمبيوتر مع كمبيوتر). يعني أجهزة متشابهة.",
      wrongExp: {0:"Straight لأجهزة مختلفة",2:"Rolled-Over للـ Console",3:"Straight مش مع DTE-DTE"}
    },
    {
      id: "1.28", q: "______ UTP cable is used in connecting DCE with DCE",
      opts: ["Straight", "Cross", "Rolled-Over", "a & b"], correct: 1,
      exp: "كابل <strong>Cross-Over</strong> بيستخدم لتوصيل DCE مع DCE (مثلاً سويتش مع سويتش). أجهزة متشابهة.",
      wrongExp: {0:"Straight لأجهزة مختلفة",2:"Rolled-Over للـ Console",3:"Straight مش مع DCE-DCE"}
    },
    {
      id: "1.29", q: "______ UTP cable is used in connecting direct into device serial port.",
      opts: ["Straight", "Cross", "Rolled-Over", "a & b"], correct: 2,
      exp: "كابل <strong>Rolled-Over (Console Cable)</strong> بيستخدم للتوصيل المباشر بالـ Serial Port للجهاز. بيستخدم لإعداد الراوترات والسويتشات.",
      wrongExp: {0:"Straight للتوصيل العادي في الشبكة",1:"Cross لأجهزة متشابهة",3:"Straight و Cross مش للـ Console"}
    },
    {
      id: "1.30", q: "In Rolled-Over cable Pins 1 & 2 are connected to Pins ______",
      opts: ["1 & 2", "3 & 6", "8 & 7", "4 & 5"], correct: 2,
      exp: "في كابل <strong>Rolled-Over</strong>، Pin 1 & 2 بيتوصلوا بـ <strong>Pin 8 & 7</strong>. الترتيب بيتعكس تماماً (1→8, 2→7, 3→6, ...).",
      wrongExp: {0:"1 & 2 ده في كابل Straight",1:"3 & 6 ده في كابل Cross",3:"4 & 5 مش التوصيلة الصحيحة"}
    },
    {
      id: "1.31", q: "In Straight cable Pins 1 & 2 are connected to Pins ______",
      opts: ["1 & 2", "3 & 6", "8 & 7", "4 & 5"], correct: 0,
      exp: "في كابل <strong>Straight-Through</strong>، Pin 1 & 2 بيتوصلوا بـ <strong>Pin 1 & 2</strong>. كل pin بيتوصل بنفسه على الطرف التاني.",
      wrongExp: {1:"3 & 6 ده في Cross",2:"8 & 7 ده في Rolled-Over",3:"4 & 5 مش صح"}
    },
    {
      id: "1.32", q: "In Cross cable Pins 1 & 2 are connected to Pins ______",
      opts: ["1 & 2", "3 & 6", "8 & 7", "4 & 5"], correct: 1,
      exp: "في كابل <strong>Cross-Over</strong>، Pin 1 & 2 (Transmit) بيتوصلوا بـ <strong>Pin 3 & 6 (Receive)</strong> على الطرف التاني.",
      wrongExp: {0:"1 & 2 ده في Straight",2:"8 & 7 ده في Rolled-Over",3:"4 & 5 مش صح"}
    },
    {
      id: "1.33", q: "In Ethernet (LANs) 10Base5, the maximum cable length is ______ meter",
      opts: ["5", "50", "500", "5000"], correct: 2,
      exp: "في <strong>10Base5</strong>، أقصى طول للكابل هو <strong>500 متر</strong>. الرقم 5 في الاسم بيشير لـ 500 متر (5 × 100).",
      wrongExp: {0:"5 متر قصير جداً",1:"50 متر ده 10Base2",3:"5000 متر طويل جداً"}
    },
    {
      id: "1.34", q: "In Ethernet (LANs) 10Base5, the maximum transmission rate is ______",
      opts: ["10 Kbit/s", "10 Mbit/s", "10 Kbyte/s", "10 Mbyte/s"], correct: 1,
      exp: "في 10Base5، أقصى سرعة نقل هي <strong>10 Mbit/s</strong>. الرقم 10 في الاسم بيشير للسرعة بالـ Mbps.",
      wrongExp: {0:"10 Kbit/s بطيء جداً",2:"10 Kbyte/s مش الوحدة الصحيحة",3:"10 Mbyte/s مش الوحدة الصحيحة (الوحدة بالبت مش البايت)"}
    },
    {
      id: "1.35", q: "In Ethernet (LANs) 10BaseT, the transmission media is ______",
      opts: ["UTP & STP", "Coaxial", "Optical fibre", "Wireless"], correct: 0,
      exp: "في <strong>10BaseT</strong>، الـ T بتشير لـ <strong>Twisted Pair (UTP & STP)</strong>.",
      wrongExp: {1:"Coaxial بيستخدم في 10Base2 و 10Base5",2:"Optical fibre بيستخدم في 10BaseF",3:"Wireless مش سلكي"}
    },
    {
      id: "1.36", q: "The IEEE ______ is used for Logic Link Control.",
      opts: ["802.2", "802.3", "802.5", "802.11"], correct: 0,
      exp: "<strong>IEEE 802.2</strong> هو المعيار الخاص بـ LLC (Logical Link Control).",
      wrongExp: {1:"802.3 للـ Ethernet",2:"802.5 للـ Token Ring",3:"802.11 للـ Wireless"}
    },
    {
      id: "1.37", q: "The IEEE ______ is used for Wireless.",
      opts: ["802.2", "802.3", "802.5", "802.11"], correct: 3,
      exp: "<strong>IEEE 802.11</strong> هو المعيار الخاص بالـ Wireless (Wi-Fi).",
      wrongExp: {0:"802.2 للـ LLC",1:"802.3 للـ Ethernet",2:"802.5 للـ Token Ring"}
    },
    {
      id: "1.38", q: "The IEEE ______ is used for Token Ring.",
      opts: ["802.2", "802.3", "802.5", "802.11"], correct: 2,
      exp: "<strong>IEEE 802.5</strong> هو المعيار الخاص بـ Token Ring.",
      wrongExp: {0:"802.2 للـ LLC",1:"802.3 للـ Ethernet",3:"802.11 للـ Wireless"}
    },
    {
      id: "1.39", q: "The IEEE ______ is used for Ethernet.",
      opts: ["802.2", "802.3", "802.5", "802.11"], correct: 1,
      exp: "<strong>IEEE 802.3</strong> هو المعيار الخاص بـ Ethernet.",
      wrongExp: {0:"802.2 للـ LLC",2:"802.5 للـ Token Ring",3:"802.11 للـ Wireless"}
    },
    {
      id: "1.40", q: "______ is a network device used to regenerate a signal.",
      opts: ["Hub", "Repeater", "Ethernet", "NIC"], correct: 1,
      exp: "الـ <strong>Repeater</strong> جهاز شبكة بيستخدم لتجديد (تقوية) الإشارة. بيستقبل الإشارة الضعيفة ويبعتها تاني بقوة.",
      wrongExp: {0:"Hub بيعمل تكرار بس هو multi-port repeater",2:"Ethernet بروتوكول مش جهاز",3:"NIC كارت شبكة مش لتقوية الإشارة"}
    },
    {
      id: "1.41", q: "______ connects the device (computer) to the LAN.",
      opts: ["Hub", "Repeater", "Ethernet", "NIC"], correct: 3,
      exp: "الـ <strong>NIC (Network Interface Card)</strong> هو كارت الشبكة اللي بيوصل الكمبيوتر بالـ LAN. كل جهاز محتاج NIC عشان يتصل بالشبكة.",
      wrongExp: {0:"Hub بيربط أجهزة مش بيوصل جهاز واحد",1:"Repeater لتقوية الإشارة",2:"Ethernet بروتوكول مش جهاز"}
    },
    {
      id: "1.42", q: "______ is a multi-port Repeater.",
      opts: ["Hub", "Repeater", "Ethernet", "NIC"], correct: 0,
      exp: "الـ <strong>Hub</strong> هو Repeater متعدد البورتات. بيستقبل الإشارة من بورت ويبعتها لكل البورتات التانية.",
      wrongExp: {1:"Repeater عنده بورت واحد أو اتنين بس",2:"Ethernet بروتوكول",3:"NIC كارت شبكة"}
    },
    {
      id: "1.43", q: "______ is the card used to communicate by computers and networking devices.",
      opts: ["Hub", "Repeater", "Ethernet", "NIC"], correct: 3,
      exp: "الـ <strong>NIC</strong> هو الكارت اللي بيستخدمه الكمبيوتر وأجهزة الشبكة عشان يتواصلوا. عليه MAC Address فريد.",
      wrongExp: {0:"Hub جهاز توصيل مش كارت",1:"Repeater لتقوية الإشارة",2:"Ethernet بروتوكول مش كارت"}
    },
    {
      id: "1.44", q: "______ is used to ensure that the data has arrived without corruption.",
      opts: ["MAC", "FCS", "Preamble", "Data"], correct: 1,
      exp: "الـ <strong>FCS (Frame Check Sequence)</strong> بيستخدم للتأكد إن البيانات وصلت من غير تلف. بيحسب checksum ويقارنها.",
      wrongExp: {0:"MAC للعنونة مش للتأكد من سلامة البيانات",2:"Preamble للمزامنة في بداية الفريم",3:"Data هي البيانات نفسها"}
    },
    {
      id: "1.45", q: "______ is 48 bit length and written in hexadecimal.",
      opts: ["MAC", "FCS", "Preamble", "Data"], correct: 0,
      exp: "عنوان <strong>MAC</strong> طوله <strong>48 bit</strong> وبيتكتب بالـ Hexadecimal. مثال: AA:BB:CC:DD:EE:FF.",
      wrongExp: {1:"FCS مش 48 bit ومش عنوان",2:"Preamble 7 bytes للمزامنة",3:"Data حجمها متغير"}
    },
    {
      id: "1.46", q: "______ = 7 bytes, Start of Frame Delimiter (SFD) = 1 byte.",
      opts: ["MAC", "FCS", "Preamble", "Data"], correct: 2,
      exp: "الـ <strong>Preamble = 7 bytes</strong> و SFD = 1 byte. بيستخدموا للمزامنة (Synchronization) في بداية كل فريم.",
      wrongExp: {0:"MAC هو العنوان الفيزيائي",1:"FCS في نهاية الفريم مش البداية",3:"Data هي المحتوى"}
    },
    {
      id: "1.47", q: "The way of addressing if the receiver is single device is ______ address.",
      opts: ["LLC", "multicast", "broadcast", "unicast"], correct: 3,
      exp: "لما المستقبل جهاز واحد بس بنستخدم عنوان <strong>Unicast</strong>. يعني رسالة من واحد لواحد.",
      wrongExp: {0:"LLC مش نوع عنوان",1:"Multicast لمجموعة محددة",2:"Broadcast لكل الأجهزة"}
    },
    {
      id: "1.48", q: "The way of addressing if the receiver is special group of devices is ______ address.",
      opts: ["LLC", "multicast", "broadcast", "unicast"], correct: 1,
      exp: "لما المستقبل مجموعة محددة من الأجهزة بنستخدم عنوان <strong>Multicast</strong>. يعني رسالة من واحد لمجموعة.",
      wrongExp: {0:"LLC مش نوع عنوان",2:"Broadcast لكل الأجهزة مش مجموعة محددة",3:"Unicast لجهاز واحد بس"}
    },
    {
      id: "1.49", q: "The way of addressing if the receiver is all devices is ______ address.",
      opts: ["LLC", "multicast", "broadcast", "unicast"], correct: 2,
      exp: "لما المستقبل كل الأجهزة في الشبكة بنستخدم عنوان <strong>Broadcast</strong>. يعني رسالة من واحد للكل.",
      wrongExp: {0:"LLC مش نوع عنوان",1:"Multicast لمجموعة محددة مش الكل",3:"Unicast لجهاز واحد بس"}
    },
    {
      id: "1.50", q: "The ______ sub-layer knows the layer 3 information",
      opts: ["LLC", "multicast", "broadcast", "unicast"], correct: 0,
      exp: "الـ <strong>LLC (Logical Link Control)</strong> هي الطبقة الفرعية اللي بتعرف معلومات Layer 3 (الشبكة). بتحدد أي بروتوكول شبكة بيتم استخدامه.",
      wrongExp: {1:"Multicast نوع عنوان مش طبقة فرعية",2:"Broadcast نوع عنوان",3:"Unicast نوع عنوان"}
    }
  ],
  essay: [
    {
      q: "Using classless addressing, the IP address 100.100.100.100/20 - Find all details",
      answer: `<h4>حل مسألة IP 100.100.100.100/20:</h4>
<table><tr><th>المطلوب</th><th>الإجابة</th><th>الشرح</th></tr>
<tr><td>Class</td><td><strong>Classless</strong></td><td>لأن /20 مش classful mask</td></tr>
<tr><td>Subnet Mask</td><td><strong>255.255.240.0</strong></td><td>/20 = 11111111.11111111.11110000.00000000</td></tr>
<tr><td>Network Address</td><td><strong>100.100.96.0</strong></td><td>100.100.100.100 AND 255.255.240.0<br>100 AND 240 = 01100100 AND 11110000 = 01100000 = 96</td></tr>
<tr><td>Broadcast Address</td><td><strong>100.100.111.255</strong></td><td>Network + كل host bits = 1<br>96 = 01100000, broadcast = 01101111 = 111</td></tr>
<tr><td>First Host</td><td><strong>100.100.96.1</strong></td><td>Network Address + 1</td></tr>
<tr><td>Last Host</td><td><strong>100.100.111.254</strong></td><td>Broadcast - 1</td></tr>
<tr><td>Total Hosts</td><td><strong>2¹² - 2 = 4094</strong></td><td>32 - 20 = 12 host bits</td></tr></table>
<p><strong>ملاحظة مهمة:</strong> في الـ Model Answer المكتوب 1022، بس الحساب الصحيح هو: /20 يعني 12 host bits → 2¹² - 2 = 4094. لو /22 كانت الإجابة 1022.</p>`
    }
  ]
}
};
