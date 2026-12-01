// Embedded by scripts/build.mjs. The published page remains a standalone HTML file.
const intensiveCourse = (() => {
  const t = (prompt, answers, why) => ({ type: "text", prompt, answers: answers.split("|"), why });
  const c = (prompt, choices, key, why) => ({ type: "choice", prompt, choices, key, why });
  const packs = [];
  const add = (id, focus, reading, readingQuestions, listening, language, words) => {
    const vocabulary = words.split(";").map(row => row.split("="));
    packs.push({ id, focus, reading, vocabulary, questions: [
      ...language.map(row => ({ ...t(...row), skill: "language" })),
      ...vocabulary.slice(0, 2).map(([it, zh]) => ({ ...t(`写出“${zh}”的意大利语（本课词表）。`, it, `${it}：${zh}。`), skill: "vocabulary" })),
      ...readingQuestions.map(row => ({ ...c(...row), skill: "reading" })),
      { ...c(...listening), skill: "listening" },
    ] });
  };
  add("u1l1", "元音与姓名介绍：先听音，再把问候和姓名连起来。",
    "Ciao! Mi chiamo Elena. Sono a Roma. Ciao, Elena! Mi chiamo Lin. Piacere!",
    [["谁叫 Elena？", ["第一位说话者", "第二位说话者", "两人都叫 Elena"], 0, "第一句 Mi chiamo Elena 给出姓名。"], ["Elena 在哪里？", ["Roma", "Milano", "Torino"], 0, "Sono a Roma 表示在罗马。"], ["Lin 怎样表达初次见面的问候？", ["Piacere!", "Il conto!", "Buonanotte!"], 0, "Piacere 表示很高兴认识你。"]],
    ["听本课音频：Anna 在做什么？", ["介绍姓名并问候", "报电话号码", "问价格"], 0, "Mi chiamo Anna 用于介绍姓名；Piacere 是初见问候。"],
    [["补全问候：___, mi chiamo Luca.", "ciao", "Ciao 用于熟人或轻松场合的问候。"], ["补全：Mi ___ Elena.", "chiamo", "Mi chiamo＋姓名。"], ["补全：___ chiamo Lin.", "mi", "mi chiamo 是介绍自己的词块。"], ["补全国名：Ital___。", "ia", "Italia 的末尾是 ia，国名首字母大写。"], ["按顺序写出 a、e、i 后面的两个元音，用空格分开。", "o u", "五个元音字母依次为 a e i o u。"], ["初次见面：___!（很高兴认识你）", "piacere", "Piacere 可独立用于初见回应。"]],
    "il nome=名字;il cognome=姓;la lettera=字母;la parola=词;la voce=声音;ascoltare=听;ripetere=重复;leggere=读");
  add("u1l2", "c/g 的软硬音：ca/co/cu、ga/go/gu；che/chi、ghe/ghi 保持硬音。",
    "Al bar: un gelato, un caffè e spaghetti. La parola gelato comincia con ge. La parola chiave comincia con chi. Leggi e poi ripeti.",
    [["哪个词以 ge 开头？", ["gelato", "chiave", "caffè"], 0, "gelato 的开头是 ge。"], ["哪个词包含保持 c 硬音的 chi？", ["chiave", "cena", "gelato"], 0, "chiave 中 ch 在 i 前保持硬音 /k/。"], ["说明要求先做什么？", ["读，再重复", "写价格", "先付款"], 0, "Leggi e poi ripeti：读，然后重复。"]],
    ["听本课音频：说话者要什么？", ["一种冰淇淋", "两杯咖啡", "一把钥匙"], 0, "Prendo un gelato：我要一个冰淇淋。"],
    [["在 e 前保持 c 的硬音：c＋___＋e。", "h", "che 中的 h 保持 /k/。"], ["在 i 前保持 g 的硬音：g＋___＋i。", "h", "ghi 中的 h 保持 /g/。"], ["补全 cena 的开头两个字母：___na。", "ce", "cena 的 ce 发软音。"], ["补全：spa___tti（意大利面）。", "ghe", "spaghetti 的 ghe 保持 g 的硬音。"], ["补全：___ave（钥匙）。", "chi", "chiave 的 chi 发 /ki/。"], ["补全：Prendo ___ gelato.（一个）", "un", "gelato 是阳性名词，用 un。"]],
    "il gelato=冰淇淋;la chiave=钥匙;la cena=晚餐;gli spaghetti=意大利面;il giorno=天;il gioco=游戏;la chiesa=教堂;il negozio=商店");
  add("u1l3", "双辅音和重音：pala/palla 区分辅音长度，caffè/città 保留词末重音。",
    "UNA PAUSA. Anna prende un caffè. Paolo prende un tè. Dopo la pausa, Anna gioca a palla. Paolo visita la città.",
    [["Anna 喝什么？", ["Un caffè", "Un tè", "Acqua"], 0, "Anna prende un caffè。"], ["谁去参观城市？", ["Paolo", "Anna", "两人都去"], 0, "Paolo visita la città。"], ["Anna 休息后做什么？", ["玩球", "回家", "写信"], 0, "gioca a palla 表示玩球。"]],
    ["听本课音频：第二个词组是什么？", ["La palla", "La pala", "La città"], 0, "音频为 Palla. La palla，注意 ll 的长度。"],
    [["补上重音：caffe → ___。", "caffè", "caffè 的重音在最后一个音节。"], ["补上重音：citta → ___。", "città", "città 保留词末 à。"], ["球的拼写：pa___a。", "ll", "palla 的 ll 是双辅音。"], ["铲子的拼写：pa___a。", "l", "pala 的 l 是单辅音。"], ["补上重音：un te → un ___。", "tè", "饮品 tè 带重音，代词 te 不带。"], ["补全：un ca___è（咖啡）。", "ff", "caffè 中 ff 为双辅音。"]],
    "la pausa=休息;il tè=茶;il caffè=咖啡;la città=城市;la palla=球;la pala=铲子;dopo=之后;giocare=玩");
  add("u1l4", "礼貌交流：陌生人用 Buongiorno/Scusi，请求加 per favore，结束用 Grazie/Arrivederci。",
    "IN LIBRERIA. Cliente: Buongiorno! Un libro, per favore. Commessa: Ecco il libro. Cliente: Grazie! Commessa: Prego. Arrivederci!",
    [["顾客要什么？", ["一本书", "一杯茶", "一张票"], 0, "Un libro, per favore。"], ["谁说 Prego？", ["店员", "顾客", "无人"], 0, "店员用 Prego 回应感谢。"], ["哪一句用于告别？", ["Arrivederci!", "Buongiorno!", "Per favore!"], 0, "Arrivederci 是礼貌告别。"]],
    ["听本课音频：这段交流怎样结束？", ["感谢并告别", "介绍年龄", "询问方向"], 0, "Grazie. Arrivederci：谢谢，再见。"],
    [["礼貌打扰陌生人：___, dov’è il bar?", "scusi", "Scusi 用于礼貌地引起注意。"], ["补全请求：Un libro, per ___.", "favore", "per favore 表示请。"], ["补全感谢：___ mille!", "grazie", "Grazie mille 表示非常感谢。"], ["回应 Grazie：___!", "prego", "Prego 可回应感谢。"], ["对熟人说“对不起”：___!", "scusa", "Scusa 对应 tu；Scusi 用于礼貌称呼。"], ["补全告别：___!（再见，礼貌）", "arrivederci", "Arrivederci 用于礼貌告别。"]],
    "il cliente=顾客;la commessa=女店员;la libreria=书店;ecco=给你;prego=不客气;scusi=劳驾（礼貌）;buonasera=晚上好;a domani=明天见");
  add("u2l1", "essere：sono、sei、è、siamo、siete、sono；职业和国籍随人物调整。",
    "Mi chiamo Sara. Sono italiana e sono studentessa. Il mio amico Chen è cinese. Siamo a Milano per un corso di italiano. Chen è insegnante.",
    [["Sara 做什么？", ["学生", "教师", "店员"], 0, "sono studentessa 给出身份。"], ["Chen 的国籍是？", ["中国", "意大利", "法国"], 0, "Chen è cinese。"], ["两人在哪里上课？", ["Milano", "Roma", "Pisa"], 0, "Siamo a Milano per un corso。"]],
    ["听本课音频：Marco 的身份是什么？", ["学生", "教师", "医生"], 0, "Sono studente：我是学生。"],
    [["Io ___ insegnante.", "sono", "io 搭配 sono。"], ["Tu ___ italiana.", "sei", "tu 搭配 sei。"], ["Lui ___ cinese.", "è", "lui 搭配 è，保留重音。"], ["Noi ___ studenti.", "siamo", "noi 搭配 siamo。"], ["Voi ___ a Roma.", "siete", "voi 搭配 siete。"], ["Loro ___ italiane.", "sono", "loro 搭配 sono。"]],
    "l’insegnante=教师;il medico=医生;l’amico=男性朋友;l’amica=女性朋友;italiano=意大利的;italiana=意大利的（阴性）;francese=法国的;il corso=课程");
  add("u2l2", "avere 与数字：年龄用 avere；数字连写，电话逐个或分组读。",
    "SCHEDA STUDENTE. Nome: Paolo Rossi. Età: ventidue anni. Telefono: 348 612 9075. Sara ha diciannove anni. Il corso ha dodici studenti.",
    [["Paolo 几岁？", ["22", "12", "19"], 0, "ventidue 为 22。"], ["Sara 几岁？", ["19", "22", "12"], 0, "diciannove 为 19。"], ["班级多少人？", ["12", "22", "19"], 0, "dodici studenti 为 12 名学生。"]],
    ["听本课音频：说话者的姓名是？", ["Marta", "Anna", "Marco"], 0, "Ciao, sono Marta。"],
    [["Io ___ venticinque anni.", "ho", "年龄用 avere：io ho。"], ["Tu ___ un telefono.", "hai", "tu hai。"], ["Lei ___ diciotto anni.", "ha", "lei ha。"], ["Noi ___ un numero nuovo.", "abbiamo", "noi abbiamo。"], ["Voi ___ due libri.", "avete", "voi avete。"], ["Loro ___ trent’anni.", "hanno", "loro hanno；h 保留在拼写中。"]],
    "ventidue=二十二;diciannove=十九;dodici=十二;trenta=三十;quaranta=四十;cinquanta=五十;cento=一百;l’età=年龄");
  add("u2l3", "冠词：il/lo/l’、la/l’；复数 i/gli/le；不定冠词 un/uno/una/un’。",
    "NELLO ZAINO. Ho un quaderno, una penna e due libri. I libri sono di italiano. Lo zaino è blu. Un’amica ha una matita; un amico ha un dizionario.",
    [["书是什么科目的？", ["意大利语", "历史", "数学"], 0, "I libri sono di italiano。"], ["背包是什么颜色？", ["蓝色", "红色", "绿色"], 0, "Lo zaino è blu。"], ["谁有字典？", ["一位男性朋友", "一位女性朋友", "两人都有"], 0, "un amico ha un dizionario。"]],
    ["听本课音频：说话者没有什么？", ["一支笔", "一本书", "一个背包"], 0, "Non ho una penna。"],
    [["___ studente（一个男学生）", "uno", "s＋辅音前用 uno。"], ["___ amica（一个女性朋友）", "un’|un'", "阴性元音前 una 省音为 un’。"], ["___ zaino（这个背包，定冠词）", "lo", "z 前用 lo。"], ["il libro → ___ libri", "i", "普通阳性复数用 i。"], ["lo studente → ___ studenti", "gli", "lo 对应复数 gli。"], ["la penna → ___ penne", "le", "阴性复数用 le。"]],
    "lo zaino=背包;il quaderno=笔记本;la matita=铅笔;il dizionario=字典;la borsa=包;il foglio=纸张;gli occhiali=眼镜;l’ombrello=雨伞");
  add("u2l4", "来源和住处：sono di＋城市，abito a＋城市、in＋国家；提问用 dove/di dove。",
    "Luca è di Napoli, ma adesso abita a Torino. Lavora in Italia. Mei è cinese e abita in Francia, a Lione. I due amici studiano italiano online.",
    [["Luca 现在住哪里？", ["Torino", "Napoli", "Lione"], 0, "adesso abita a Torino。"], ["Mei 住哪个国家？", ["Francia", "Cina", "Italia"], 0, "abita in Francia。"], ["两人怎样学意大利语？", ["在线", "在那不勒斯教室", "文中未说明"], 0, "studiano italiano online。"]],
    ["听本课音频：现在住在哪座城市？", ["Milano", "Roma", "Torino"], 0, "Adesso abito a Milano。"],
    [["Sono ___ Genova.（来自）", "di", "城市来源用 di。"], ["Abito ___ Firenze.", "a", "城市住处常用 a。"], ["Vivo ___ Germania.", "in", "国家名常用 in。"], ["Tu dove ___?（abitare）", "abiti", "tu 的 -are 现在时词尾为 -i。"], ["Noi ___ a Bologna.（abitare）", "abitiamo", "noi abitiamo。"], ["___ dove sei?（来自哪里）", "di", "Di dove sei? 询问来源。"]],
    "adesso=现在;la Francia=法国;la Germania=德国;la Spagna=西班牙;vivere=生活;il paese=国家或村镇;la nazionalità=国籍;online=在线");
  add("u3l1", "礼貌点单：vorrei＋名词；ancora/altro 询问追加，basta così 结束点单。",
    "AL BAR. Marta: Vorrei un tè e un cornetto, per favore. Barista: Altro? Marta: Sì, anche un bicchiere d’acqua. Il tè senza zucchero, grazie. Barista: Va bene.",
    [["Marta 最先点了什么？", ["茶和羊角包", "咖啡和三明治", "牛奶和饼干"], 0, "un tè e un cornetto。"], ["她追加什么？", ["一杯水", "另一杯茶", "咖啡"], 0, "anche un bicchiere d’acqua。"], ["茶有什么要求？", ["不加糖", "加牛奶", "加冰"], 0, "senza zucchero。"]],
    ["听本课音频：这次点单采用哪种语气？", ["礼貌请求", "紧急命令", "讲述往事"], 0, "Vorrei 和 per favore 构成礼貌请求。"],
    [["___ un tè, per favore.（我想要）", "vorrei", "Vorrei 是常用礼貌请求。"], ["Un bicchiere ___ acqua.", "d’|d'|di", "di 在元音前常省音为 d’。"], ["Un caffè ___ zucchero.（不加）", "senza", "senza＋名词表示不含。"], ["Basta ___, grazie.", "così", "Basta così：就这些。"], ["___ anche un cornetto.（我拿/我要，prendere）", "prendo", "io prendo。"], ["___ favore, un cappuccino.", "per", "per favore 是礼貌词块。"]],
    "lo zucchero=糖;il bicchiere=玻璃杯;la tazza=茶杯;il barista=咖啡店员;altro=其他东西;anche=也;caldo=热的;freddo=冷的");
  add("u3l2", "数量与食物：名词单复数、公斤和升；del/della 表示一些。",
    "LISTA DELLA SPESA. Due panini, tre mele, un litro di latte e mezzo chilo di pomodori. Per la cena prendiamo della pasta e del pane. L’acqua deve essere frizzante.",
    [["需要多少牛奶？", ["一升", "半升", "两升"], 0, "un litro di latte。"], ["需要什么水？", ["含气水", "不含气水", "热水"], 0, "L’acqua deve essere frizzante。"], ["西红柿要多少？", ["半公斤", "一公斤", "三公斤"], 0, "mezzo chilo di pomodori。"]],
    ["听本课音频：点了多少三明治？", ["两个", "一个", "三个"], 0, "Due panini 为两个三明治。"],
    [["un panino → due ___", "panini", "阳性 -o 常变 -i。"], ["una pizza → tre ___", "pizze", "阴性 -a 常变 -e。"], ["un litro ___ latte", "di", "数量单位后用 di。"], ["Prendo ___ pane.（一些，部分冠词）", "del", "di＋il＝del。"], ["Prendo ___ pasta.（一些，部分冠词）", "della", "di＋la＝della。"], ["___ chilo di mele.（半）", "mezzo", "mezzo chilo 为半公斤。"]],
    "la mela=苹果;il pomodoro=西红柿;il pane=面包;la pasta=意面;il litro=升;il chilo=公斤;mezzo=半个;la spesa=采购");
  add("u3l3", "金额和数量：costa/costano；euro 单复数同形，cento/centesimi 区分。",
    "PREZZI. Un tè costa due euro; un panino costa quattro euro e cinquanta. Due bottiglie d’acqua costano tre euro. Sara compra un tè e un panino: paga sei euro e cinquanta.",
    [["一份三明治多少钱？", ["4.50 欧", "2 欧", "3 欧"], 0, "quattro euro e cinquanta。"], ["Sara 共付多少？", ["6.50 欧", "9.50 欧", "5 欧"], 0, "文本直接给出 sei euro e cinquanta。"], ["3 欧对应什么？", ["两瓶水", "一杯茶", "两个三明治"], 0, "Due bottiglie d’acqua costano tre euro。"]],
    ["听本课音频：三明治单价是多少？", ["3 欧", "5 欧", "2 欧"], 0, "Il panino costa tre euro；五欧是总价。"],
    [["Quanto ___ questi libri?（costare）", "costano", "复数主语 questi libri 用 costano。"], ["Quanto ___ il tè?（costare）", "costa", "单数 il tè 用 costa。"], ["两欧：due ___", "euro", "euro 常见单复数同形。"], ["五十分：cinquanta ___", "centesimi", "centesimo 复数为 centesimi。"], ["___ tutto sono otto euro.", "in", "in tutto：总计。"], ["Il ___, per favore.（账单）", "conto", "Il conto, per favore 用于结账。"]],
    "il prezzo=价格;il totale=总额;il resto=找零;il centesimo=欧分;la bottiglia=瓶;comprare=购买;pagare=付款;in tutto=总计");
  add("u3l4", "餐馆交流：点菜、说明配料、付款；直接宾语代词可附在原形后。",
    "TRATTORIA. Il menù del giorno costa dodici euro e comprende pasta, insalata e acqua. Il dolce costa tre euro in più. Il cliente ordina la pasta senza formaggio. Alla cassa può pagare con carta o in contanti.",
    [["12 欧套餐包含甜点吗？", ["不包含，需加 3 欧", "包含", "甜点免费"], 0, "Il dolce costa tre euro in più。"], ["顾客对意面有什么要求？", ["不加奶酪", "不加西红柿", "不加盐"], 0, "senza formaggio。"], ["可怎样付款？", ["刷卡或现金", "只能现金", "只能刷卡"], 0, "con carta o in contanti。"]],
    ["听本课音频：要去掉什么配料？", ["Formaggio", "Latte", "Zucchero"], 0, "senza formaggio 指不加奶酪。"],
    [["Pago ___ la carta.", "con", "con la carta 表示刷卡。"], ["Pago ___ contanti.", "in", "in contanti 表示现金付款。"], ["La pasta ___ formaggio.（不要奶酪）", "senza", "senza＋配料。"], ["Vorrei ___ insalata.（一份）", "un’|un'", "insalata 为阴性元音开头。"], ["Il dolce costa tre euro ___ più.", "in", "in più：另外、多出的。"], ["Posso ___?（付款，原形）", "pagare", "potere 后接动词原形。"]],
    "il formaggio=奶酪;l’insalata=沙拉;il dolce=甜点;la cassa=收银台;il menù=菜单;il sale=盐;l’olio=油;l’aceto=醋");
  add("u4l1", "-are 现在时与否定：词干＋o/i/a/iamo/ate/ano；non 放在变位动词前。",
    "La mattina Marco lavora in un negozio. Alle tredici pranza a casa. Il pomeriggio studia italiano con due amici. Non lavorano insieme: studiano insieme. La sera Marco telefona a sua madre.",
    [["Marco 上午在哪里工作？", ["商店", "学校", "家里"], 0, "lavora in un negozio。"], ["朋友和他一起做什么？", ["学意大利语", "工作", "午餐"], 0, "Non lavorano insieme: studiano insieme。"], ["晚上他给谁打电话？", ["母亲", "老师", "同事"], 0, "telefona a sua madre。"]],
    ["听本课音频：什么时候学习意大利语？", ["晚上", "上午", "中午"], 0, "La sera studio italiano。"],
    [["Tu ___ italiano.（parlare）", "parli", "tu 的 -are 词尾 -i。"], ["Lei ___ in banca.（lavorare）", "lavora", "lei 词尾 -a。"], ["Noi ___ a casa.（studiare）", "studiamo", "noi studiamo，只保留一个 i。"], ["Voi ___ a Roma.（abitare）", "abitate", "voi 词尾 -ate。"], ["Loro ___ la musica.（ascoltare）", "ascoltano", "loro 词尾 -ano。"], ["否定句：Io ___ lavoro oggi.", "non", "non 放在变位动词前。"]],
    "pranzare=吃午饭;telefonare=打电话;insieme=一起;la mattina=上午;il pomeriggio=下午;la madre=母亲;il padre=父亲;il collega=同事");
  add("u4l2", "-ere/-ire 与高频不规则：prendo、leggo、dormo、capisco；noi/voi 的 capire 无 -isc-。",
    "Ogni mattina Giulia prende il treno delle sette. Durante il viaggio legge un libro. Lavora fino alle cinque, poi torna a casa. Dopo cena finisce un esercizio e dorme dalle undici alle sette.",
    [["Giulia 乘几点的火车？", ["七点", "五点", "十一点"], 0, "il treno delle sette。"], ["旅途中她做什么？", ["看书", "睡觉", "做饭"], 0, "Durante il viaggio legge un libro。"], ["她几点开始睡觉？", ["十一点", "七点", "五点"], 0, "dorme dalle undici alle sette。"]],
    ["听本课音频：在哪里阅读？", ["火车上", "车站", "办公室"], 0, "Poi leggo sul treno。"],
    [["Tu ___ il giornale.（leggere）", "leggi", "tu leggi，保留双 g。"], ["Noi ___ il treno.（prendere）", "prendiamo", "noi prendiamo。"], ["Voi ___ bene.（dormire）", "dormite", "voi dormite。"], ["Io ___ la domanda.（capire）", "capisco", "io capisco 带 -isc-。"], ["Noi ___ italiano.（capire）", "capiamo", "noi capiamo 无 -isc-。"], ["Loro ___ alle otto.（finire）", "finiscono", "loro finiscono 带 -isc-。"]],
    "il giornale=报纸;durante=在……期间;il viaggio=旅程;fino a=直到;finire=完成;tornare=返回;ogni=每个;l’esercizio=练习");
  add("u4l3", "时刻和频率：è l’una/sono le…；all’una/alle…；星期加冠词表示习惯。",
    "ORARIO. Il lunedì Sara studia dalle nove alle undici. Questo lunedì la lezione comincia alle dieci e finisce a mezzogiorno. Martedì ha un appuntamento all’una. Il sabato non lavora.",
    [["本周一课程几点开始？", ["十点", "九点", "十一点"], 0, "Questo lunedì… comincia alle dieci。"], ["周二预约几点？", ["一点", "十二点", "十点"], 0, "all’una 指一点。"], ["她通常周六工作吗？", ["不工作", "工作", "只工作上午"], 0, "Il sabato non lavora。"]],
    ["听本课音频：星期一几点开始工作？", ["九点", "八点", "七点"], 0, "Alle nove lavoro。"],
    [["现在一点：È ___ una.", "l’|l'", "È l’una。"], ["现在两点：___ le due.", "sono", "两点及以上用 Sono le。"], ["一点上课：La lezione è ___ una.", "all’|all'", "all’una＝a＋l’una。"], ["八点开始：Comincio ___ otto.", "alle", "时刻用 alle otto。"], ["每周一：___ lunedì studio.", "il", "il lunedì 表示每周一。"], ["从九点到十点：___ nove alle dieci.", "dalle", "dalle…alle…表示时间区间。"]],
    "mezzogiorno=中午;mezzanotte=午夜;cominciare=开始;la settimana=星期;il martedì=星期二;il mercoledì=星期三;il giovedì=星期四;il venerdì=星期五");
  add("u4l4", "自反动词与频率：mi/ti/si/ci/vi/si；non…mai，prima/poi 组织作息。",
    "Di solito Paolo si sveglia alle sei e mezza e si alza alle sette. Prima si lava, poi si veste e fa colazione. La domenica si alza più tardi. Non va mai al lavoro in macchina: va sempre a piedi.",
    [["平日 Paolo 几点醒来？", ["六点半", "七点", "八点"], 0, "si sveglia alle sei e mezza。"], ["他先洗漱还是先穿衣？", ["先洗漱", "先穿衣", "文中未说明"], 0, "Prima si lava, poi si veste。"], ["他怎样上班？", ["始终步行", "开车", "乘公交"], 0, "va sempre a piedi。"]],
    ["听本课音频：今天起床时间与平常相比如何？", ["晚一小时", "早一小时", "一样"], 0, "平常七点，今天八点。"],
    [["Io ___ sveglio presto.", "mi", "io 搭配 mi。"], ["Tu ___ alzi alle sette.", "ti", "tu 搭配 ti。"], ["Noi ___ prepariamo.", "ci", "noi 搭配 ci。"], ["Voi ___ vestite.", "vi", "voi 搭配 vi。"], ["Loro ___ lavano.", "si", "loro 搭配 si。"], ["我从不迟到：Non arrivo ___ tardi.", "mai", "non…mai 表示从不。"]],
    "svegliarsi=醒来;lavarsi=洗漱;vestirsi=穿衣;presto=早;tardi=晚;spesso=经常;a volte=有时;mai=从不");
  add("u5l1", "问路与顺序：dov’è、giri、vada；vicino a、di fronte a、tra/fra 表示位置。",
    "Per arrivare alla posta, vada sempre dritto fino alla piazza. Giri a destra dopo la banca. La posta è di fronte alla scuola, tra una farmacia e un bar. A piedi ci vogliono cinque minuti.",
    [["在银行后往哪转？", ["右转", "左转", "掉头"], 0, "Giri a destra dopo la banca。"], ["邮局对面是什么？", ["学校", "银行", "车站"], 0, "di fronte alla scuola。"], ["步行需多久？", ["五分钟", "十五分钟", "十分钟"], 0, "ci vogliono cinque minuti。"]],
    ["听本课音频：转弯处靠近哪个地标？", ["银行", "学校", "邮局"], 0, "vicino alla banca。"],
    [["Scusi, ___ la posta?（哪里是，dove＋è）", "dov’è|dov'è", "dove＋è 合为 dov’è。"], ["向右：a ___", "destra", "a destra：向右。"], ["向左：a ___", "sinistra", "a sinistra：向左。"], ["在银行附近：vicino ___ banca.", "alla", "vicino a＋la＝vicino alla。"], ["在学校对面：di fronte ___ scuola.", "alla", "di fronte a＋la＝di fronte alla。"], ["直走：sempre ___", "dritto", "sempre dritto：一直直走。"]],
    "la posta=邮局;la piazza=广场;di fronte a=在……对面;tra=在……之间;attraversare=穿过;l’incrocio=十字路口;il semaforo=红绿灯;la strada=道路");
  add("u5l2", "存在与位置：c’è/ci sono；è/sono；nessuno/qualche 后用单数。",
    "Nel mio quartiere ci sono due supermercati e una scuola. C’è anche una farmacia vicino alla stazione. La domenica la farmacia è chiusa, ma il supermercato piccolo è aperto fino alle tredici. Non c’è una banca.",
    [["街区有几家超市？", ["两家", "一家", "三家"], 0, "ci sono due supermercati。"], ["周日药店开放吗？", ["关闭", "开到十三点", "全天开放"], 0, "la farmacia è chiusa；十三点对应小超市。"], ["街区缺少什么？", ["银行", "学校", "药店"], 0, "Non c’è una banca。"]],
    ["听本课音频：药店离这里近吗？", ["远", "近", "就在这里"], 0, "La farmacia è lontana。"],
    [["___ una scuola qui?（有，单数）", "c’è|c'è", "单数用 c’è。"], ["___ due bar.（有，复数）", "ci sono", "复数用 ci sono。"], ["Le banche ___ aperte.（essere）", "sono", "明确地点的状态用 sono。"], ["C’è qualche ___ qui?（negozio 的合适形式）", "negozio", "qualche 后用单数。"], ["Non c’è ___ farmacia.（任何，nessuno 的合适形式）", "nessuna", "farmacia 为阴性，nessuna farmacia。"], ["Il bar è ___ alla stazione.（靠近）", "vicino", "vicino a 表示靠近。"]],
    "il quartiere=街区;il supermercato=超市;la stazione=车站;aperto=开放的;chiuso=关闭的;qualche=一些（接单数）;nessuno=没有任何;qui=这里");
  add("u5l3", "交通表达：in autobus/in treno/a piedi；乘车、下车、票的有效期和换乘。",
    "Il biglietto urbano costa due euro e vale novanta minuti. Dalla stazione prendi l’autobus numero sei. Scendi alla terza fermata e cambia con la linea due della metropolitana. Il museo è vicino all’uscita.",
    [["车票有效多久？", ["90 分钟", "60 分钟", "2 小时"], 0, "vale novanta minuti。"], ["从车站先乘几路公交？", ["6 路", "2 路", "3 路"], 0, "l’autobus numero sei。"], ["第几站下车？", ["第三站", "第二站", "第六站"], 0, "alla terza fermata。"]],
    ["听本课音频：最终建议搭什么交通工具？", ["地铁 2 号线", "公交 2 路", "步行"], 0, "Prendi la metropolitana, linea due。"],
    [["Vado ___ autobus.", "in", "交通方式用 in autobus。"], ["Vado ___ piedi.", "a", "步行是 a piedi。"], ["___ alla prossima fermata.（我下车，scendere）", "scendo", "io scendo。"], ["Il biglietto ___ novanta minuti.（有效，valere）", "vale", "vale＋时长说明有效期。"], ["La ___ due della metro.", "linea", "linea 指交通线路。"], ["___ il treno ogni giorno.（我乘，prendere）", "prendo", "prendere＋交通工具。"]],
    "scendere=下车;salire=上车;cambiare=换乘;la linea=线路;l’uscita=出口;l’entrata=入口;valido=有效的;novanta=九十");
  add("u5l4", "旅行计划：出发/到达、日期、站台；da…a…和 tra/fra＋时长。",
    "Il treno per Bologna parte da Firenze alle 14:20 e arriva alle 15:05. Oggi parte dal binario quattro invece del due. Il ritorno è domenica 18 maggio alle 19:10. Il biglietto di ritorno costa diciotto euro.",
    [["今天从几号站台出发？", ["4", "2", "18"], 0, "dal binario quattro invece del due。"], ["15:05 表示什么？", ["到达时间", "出发时间", "回程时间"], 0, "arriva alle 15:05。"], ["回程是哪天？", ["5 月 18 日周日", "5 月 19 日", "今天"], 0, "domenica 18 maggio。"]],
    ["听本课音频：这班车的目的地是哪里？", ["Roma", "Firenze", "Bologna"], 0, "Il treno per Roma。"],
    [["Parto ___ Firenze.（从）", "da", "出发地用 da。"], ["Arrivo ___ Bologna.", "a", "到达城市用 a。"], ["Il treno parte ___ binario quattro.", "dal", "da＋il＝dal。"], ["再过十分钟：___ dieci minuti", "tra|fra", "tra/fra＋时长表示多久以后。"], ["Il ritorno è ___ 18 maggio.", "il", "日期前用 il。"], ["___ partite? Alle due.（何时）", "quando", "quando 询问时间。"]],
    "l’andata=去程;il ritorno=回程;il ritardo=延误;la partenza=出发;l’arrivo=到达;la coincidenza=换乘衔接;prenotare=预订;invece=相反或而是");
  add("u6l1", "颜色、尺码与宾语代词：lo/la/li/le；provarlo/provarla；questo/quello。",
    "In vetrina ci sono due giacche: una rossa e una blu. La rossa costa cinquanta euro, ma c’è solo la taglia piccola. La blu costa sessanta euro ed è disponibile anche in taglia media. Marta sceglie la blu e vuole provarla.",
    [["Marta 选了哪件？", ["蓝色外套", "红色外套", "两件都选"], 0, "Marta sceglie la blu。"], ["红色外套有哪些尺码？", ["只有小码", "只有中码", "小码和中码"], 0, "c’è solo la taglia piccola。"], ["蓝色多少钱？", ["60 欧", "50 欧", "40 欧"], 0, "La blu costa sessanta euro。"]],
    ["听本课音频：哪种颜色有中码？", ["蓝色", "红色", "两种都有"], 0, "La blu c’è anche in taglia media。"],
    [["La giacca? Posso provar___?", "la", "giacca 阴性单数，用 la。"], ["Il cappotto? Posso provar___?", "lo", "cappotto 阳性单数，用 lo。"], ["Le scarpe? ___ provo.", "le", "阴性复数用 le。"], ["I pantaloni? ___ provo.", "li", "阳性复数用 li。"], ["Due magliette ___（rosso）", "rosse", "阴性复数词尾 -e。"], ["___ giacca qui è blu.（这件，questo）", "questa", "questa 对应阴性单数。"]],
    "la giacca=外套;il cappotto=大衣;le scarpe=鞋; i pantaloni=裤子;la vetrina=橱窗;disponibile=可获得的;stretto=紧的;largo=宽松的");
  add("u6l2", "购物协商：更大/更小、退换期限、付款；量词和商品相配。",
    "SCONTRINO. La camicia costa trentacinque euro. Si può cambiare entro sette giorni con lo scontrino. Sabato il lettore delle carte non funziona: si paga solo in contanti. Il negozio chiude alle diciannove.",
    [["换货需要什么？", ["收据", "护照", "会员卡"], 0, "con lo scontrino。"], ["周六怎样付款？", ["只能现金", "只能刷卡", "两种都可"], 0, "si paga solo in contanti。"], ["多久内可换货？", ["7 天内", "19 天内", "35 天内"], 0, "entro sette giorni。"]],
    ["听本课音频：今天能刷卡吗？", ["不能，只收现金", "可以", "只能刷卡"], 0, "Oggi non accettiamo carte。"],
    [["Una taglia più ___.（大）", "grande", "più grande：更大。"], ["Una taglia più ___.（小）", "piccola", "taglia 为阴性，piccola。"], ["Cambio la camicia ___ sette giorni.（期限内）", "entro", "entro 表示截止期限。"], ["Pago ___ contanti.", "in", "现金付款用 in contanti。"], ["Il lettore non ___.（funzionare）", "funziona", "il lettore 为单数。"], ["___ costano queste scarpe?（多少钱）", "quanto", "Quanto costano queste scarpe? 询问复数价格。"]],
    "lo scontrino=购物收据;la camicia=衬衫;il cambio=换货;entro=在……期限内;il lettore=读卡器;funzionare=运作;accettare=接受;il contante=现金");
  add("u6l3", "形容词与比较：-o 四种词尾、-e 单复数；più/meno…di，quanto 表示同等。",
    "Cerchiamo una sedia per la cucina. La sedia bianca è più economica della blu, ma è meno comoda. La blu è più pesante. Il tavolo è piccolo, quindi scegliamo la bianca perché occupa meno spazio.",
    [["白椅子与蓝椅子相比怎样？", ["更便宜但没那么舒服", "更贵更舒服", "更重"], 0, "più economica…ma meno comoda。"], ["最后选了哪把？", ["白色", "蓝色", "没有选"], 0, "scegliamo la bianca。"], ["选择理由是什么？", ["占用空间更少", "蓝色没有货", "白色更重"], 0, "perché occupa meno spazio。"]],
    ["听本课音频：蓝椅子哪方面更好？", ["舒适度", "外观", "价格"], 0, "la sedia blu è più comoda。"],
    [["due tavoli ___（nuovo）", "nuovi", "阳性复数 -i。"], ["due case ___（grande）", "grandi", "-e 形容词复数 -i。"], ["La sedia è più comoda ___ tavolo.", "del", "比较对象前 di＋il＝del。"], ["Questa borsa è ___ cara.（较不）", "meno", "meno＋形容词：较不。"], ["La cucina è ___ grande quanto la camera.（同样）", "tanto", "tanto…quanto…表达同等比较。"], ["Scelgo la bianca ___ costa meno.（因为）", "perché", "perché 引出原因。"]],
    "pesante=重的;leggero=轻的;lo spazio=空间;scegliere=选择;occupare=占用;economico=实惠的;comodo=舒适的;quanto=与……一样（比较）");
  add("u6l4", "piacere 与人称：mi/ti/gli/le/ci/vi；动词形式由喜欢的对象决定。",
    "A Luca piace cucinare, ma non gli piace lavare i piatti. A Sara piacciono i film italiani. La domenica i due amici vanno al cinema. Poi cenano insieme. A entrambi piace parlare dei film dopo cena.",
    [["Luca 不喜欢做什么？", ["洗碗", "做饭", "看电影"], 0, "non gli piace lavare i piatti。"], ["Sara 喜欢什么？", ["意大利电影", "意大利书", "烹饪"], 0, "piacciono i film italiani。"], ["两人何时讨论电影？", ["晚饭后", "早饭前", "电影开始前"], 0, "parlare dei film dopo cena。"]],
    ["听本课音频：除了电影，还喜欢什么？", ["做饭", "旅行", "唱歌"], 0, "Mi piace anche cucinare。"],
    [["Mi ___ il cinema.", "piace", "单数名词用 piace。"], ["Mi ___ le canzoni.", "piacciono", "复数名词用 piacciono。"], ["Ti ___ viaggiare?", "piace", "动词原形用 piace。"], ["A Luca ___ piace cucinare.（他）", "gli", "gli 表示给他/对他。"], ["A Sara ___ piace leggere.（她）", "le", "le 表示给她/对她。"], ["A noi ___ piacciono i film.", "ci", "a noi 对应 ci。"]],
    "lavare i piatti=洗碗;la canzone=歌曲;entrambi=两者都;il cinema=电影院;la musica=音乐;ballare=跳舞;cantare=唱歌;lo sport=运动");
  add("u7l1", "住所与物主：mio/tuo/suo 等随名词配合；亲属单数常省冠词，loro 保留。",
    "Abito con mia sorella in un appartamento al secondo piano. La nostra cucina è piccola ma luminosa. In camera ci sono due letti. Le mie chiavi sono sul tavolo; quelle di mia sorella sono nella borsa. I nostri genitori abitano vicino.",
    [["房子在几楼？", ["二楼", "一楼", "三楼"], 0, "al secondo piano。"], ["说话者的钥匙在哪？", ["桌上", "包里", "床上"], 0, "Le mie chiavi sono sul tavolo。"], ["谁和说话者同住？", ["姐妹", "父母", "兄弟"], 0, "Abito con mia sorella。"]],
    ["听本课音频：钥匙在厨房什么位置？", ["靠窗的桌上", "门旁", "冰箱内"], 0, "sul tavolo vicino alla finestra。"],
    [["___ madre abita qui.（我的，无冠词）", "mia", "单数未修饰亲属常省冠词：mia madre。"], ["Le ___ chiavi sono qui.（我的）", "mie", "chiavi 阴性复数，mie。"], ["La ___ cucina è grande.（我们的）", "nostra", "cucina 阴性单数，nostra。"], ["I ___ genitori sono italiani.（他们的）", "loro", "loro 不变形，亲属前仍用冠词。"], ["Le chiavi sono ___ tavolo.", "sul", "su＋il＝sul。"], ["La borsa è ___ camera.", "in", "房间用 in camera。"]],
    "la sorella=姐妹;il fratello=兄弟;i genitori=父母;l’appartamento=公寓;il piano=楼层;luminoso=明亮的;il letto=床;il bagno=浴室");
  add("u7l2", "情态动词：voglio/posso/devo＋原形；提出需求、表达义务、商量替代。",
    "Domani vogliamo andare al mare, ma prima dobbiamo finire un lavoro. Possiamo partire dopo pranzo. Sara non può venire in macchina, quindi prende il treno. Vuole tornare prima delle nove perché lunedì deve alzarsi presto.",
    [["出发前必须做什么？", ["完成工作", "买车", "订餐"], 0, "dobbiamo finire un lavoro。"], ["Sara 怎样去？", ["火车", "汽车", "公交"], 0, "quindi prende il treno。"], ["Sara 为什么要九点前返回？", ["周一要早起", "晚上有课", "不喜欢海边"], 0, "perché lunedì deve alzarsi presto。"]],
    ["听本课音频：什么时候可以外出？", ["八点", "现在", "九点"], 0, "Posso uscire alle otto。"],
    [["Noi ___ partire.（dovere）", "dobbiamo", "noi dobbiamo。"], ["Voi ___ entrare.（potere）", "potete", "voi potete。"], ["Loro ___ studiare.（volere）", "vogliono", "loro vogliono。"], ["Io ___ un’informazione.（礼貌的想要）", "vorrei", "Vorrei 用于礼貌请求。"], ["Devo ___ presto.（alzarsi，原形）", "alzarmi", "io 的自反代词可附于原形：alzarmi。"], ["Non ___ venire oggi.（我能够）", "posso", "io posso。"]],
    "il mare=海;prima di=在……之前;uscire=外出;entrare=进入;il lavoro=工作;l’informazione=信息;aiutare=帮助;bisogna=需要（无人称）");
  add("u7l3", "邀请与间接宾语：ti/gli/le；日期和备选安排；接受、拒绝、提议。",
    "Ciao Mei, sabato 12 giugno faccio una festa a casa mia alle sette. Puoi venire? Porta qualcosa da bere. Se sabato lavori, possiamo vederci domenica pomeriggio al parco. Scrivimi entro venerdì, così organizzo la cena.",
    [["聚会什么时候？", ["6 月 12 日周六七点", "周日七点", "周五下午"], 0, "sabato 12 giugno…alle sette。"], ["周六不方便时有什么备选？", ["周日下午公园见", "周五晚饭", "下月再约"], 0, "domenica pomeriggio al parco。"], ["最晚什么时候回复？", ["周五前", "周日下午", "聚会之后"], 0, "Scrivimi entro venerdì。"]],
    ["听本课音频：建议哪天吃晚饭？", ["周日", "周六", "周五"], 0, "Ti va di cenare domenica alle otto?"],
    [["Ti va ___ cenare insieme?", "di", "Ti va di＋原形。"], ["Scrivo a Marco: ___ scrivo stasera.", "gli", "a Marco 用 gli。"], ["Telefono a Sara: ___ telefono domani.", "le", "a Sara 用 le。"], ["___ dispiace, sabato lavoro.（我很抱歉）", "mi", "Mi dispiace：我很抱歉。"], ["Possiamo ___ domenica.（vedersi，noi）", "vederci", "noi 的代词 ci 接原形。"], ["Rispondi ___ venerdì.（最迟）", "entro", "entro 表示截止时间。"]],
    "la festa=聚会;invitare=邀请;organizzare=组织;rispondere=回复;portare=带来;qualcosa=某物;da bere=喝的东西;mi dispiace=我很抱歉");
  add("u7l4", "天气、季节与计划：piove/fa freddo；将来时规则词尾和高频不规则词干。",
    "PREVISIONI. Sabato mattina pioverà, ma nel pomeriggio ci sarà il sole. Domenica farà caldo. Andremo al lago domenica e porteremo acqua e un cappello. Se sabato piove, visiteremo il museo invece di fare una passeggiata.",
    [["周六什么时候有太阳？", ["下午", "上午", "全天"], 0, "nel pomeriggio ci sarà il sole。"], ["哪天去湖边？", ["周日", "周六", "周五"], 0, "Andremo al lago domenica。"], ["周六下雨时做什么？", ["参观博物馆", "散步", "去湖边"], 0, "visiteremo il museo invece di fare una passeggiata。"]],
    ["听本课音频：今天为什么留在家里？", ["因为下雨", "因为很热", "因为有客人"], 0, "Oggi piove, quindi restiamo a casa。"],
    [["天气冷：___ freddo.", "fa", "天气常用 fa＋形容天气的名词。"], ["夏天：___ estate", "in", "季节常用 in。"], ["Domani noi ___ al lago.（andare，将来时）", "andremo", "andare 的将来词干 andr-，noi -emo。"], ["Domani ___ caldo.（fare，将来时）", "farà", "fare 将来时第三人称 farà。"], ["Io ___ a casa.（essere，将来时）", "sarò", "essere 的将来词干 sar-。"], ["Noi ___ acqua.（portare，将来时）", "porteremo", "-are 将来时改用 -er-：porteremo。"]],
    "il sole=太阳;la pioggia=雨;la neve=雪;il vento=风;il lago=湖;il cappello=帽子;la primavera=春天;l’autunno=秋天");
  add("u8l1", "近过去时 avere：ho/abbiamo＋过去分词；规则和常见不规则分词。",
    "Ieri ho lavorato fino alle sei. Poi ho fatto la spesa e ho preparato la cena con Luca. Abbiamo mangiato la pasta e abbiamo visto un film. Non ho studiato italiano perché ero stanco. Oggi riprendo gli esercizi.",
    [["晚饭前做了什么？", ["采购并做饭", "看电影", "学意大利语"], 0, "ho fatto la spesa e ho preparato la cena。"], ["谁一起看了电影？", ["说话者和 Luca", "只有 Luca", "只有说话者"], 0, "Abbiamo…visto un film。"], ["昨天为什么没有学习？", ["很累", "去旅行", "没有教材"], 0, "perché ero stanco。"]],
    ["听本课音频：哪件事已经发生？", ["看电影", "做意面", "明天的旅行"], 0, "Ieri ho guardato un film。"],
    [["Ieri ho ___.（mangiare）", "mangiato", "-are 的规则分词 -ato。"], ["Abbiamo ___ un film.（vedere）", "visto", "vedere 的常见分词 visto。"], ["Hai ___ il treno?（prendere）", "preso", "prendere 的分词 preso。"], ["Ho ___ una lettera.（scrivere）", "scritto", "scrivere 的分词 scritto。"], ["Voi ___ dormito bene.（助动词）", "avete", "voi avete＋分词。"], ["Loro hanno ___ i compiti.（fare）", "fatto", "fare 的分词 fatto。"]],
    "stanco=累的;fare la spesa=采购;preparare=准备;il compito=作业;la lettera=信;vedere=看见;scrivere=写;riprendere=重新开始");
  add("u8l2", "近过去时 essere：è andato/andata、sono partiti/partite；自反动词过去时也用 essere。",
    "Sabato Chiara è partita per Pisa con sua sorella. Sono arrivate alle dieci e sono andate subito al museo. Il fratello è rimasto a casa. Domenica le due sorelle si sono alzate presto e sono tornate a Firenze prima di pranzo.",
    [["谁去了 Pisa？", ["Chiara 和姐妹", "Chiara 和兄弟", "全家"], 0, "con sua sorella。"], ["兄弟在哪里？", ["家里", "博物馆", "火车上"], 0, "è rimasto a casa。"], ["姐妹什么时候返回？", ["周日午饭前", "周六十点", "周日晚饭后"], 0, "Domenica…prima di pranzo。"]],
    ["听本课音频：Luca 去了哪里？", ["电影院", "博物馆", "学校"], 0, "Luca è andato al cinema。"],
    [["Anna è ___ a Roma.（andare）", "andata", "Anna 阴性单数，andata。"], ["Luca e Paolo sono ___.（partire）", "partiti", "阳性复数 partiti。"], ["Sara e Mei sono ___.（arrivare）", "arrivate", "阴性复数 arrivate。"], ["Ieri ho ___ in treno.（viaggiare）", "viaggiato", "viaggiare 搭配 avere。"], ["Anna si è ___ presto.（alzare）", "alzata", "自反动词过去时用 essere，分词配合主语。"], ["Noi ___ tornati ieri.（助动词）", "siamo", "noi siamo＋配合分词。"]],
    "partire=出发;arrivare=到达;tornare=返回;restare=留下;rimanere=停留;subito=立刻;prima=之前;presto=早");
  add("u8l3", "完成状态和数量：già/non…ancora/appena；ci 代地点，ne 代已知数量对象。",
    "Per il viaggio ho già comprato i biglietti, ma non ho ancora prenotato l’albergo. A Pisa ci sono già stato; questa volta voglio visitare Lucca. Ho tre giorni liberi e ne userò due per visitare la città. Ho appena scritto all’ufficio turistico.",
    [["什么还没完成？", ["订酒店", "买车票", "联系旅游局"], 0, "non ho ancora prenotato l’albergo。"], ["过去去过哪里？", ["Pisa", "Lucca", "两地都去过"], 0, "A Pisa ci sono già stato。"], ["计划用几天游览？", ["两天", "三天", "一天"], 0, "ne userò due。"]],
    ["听本课音频：已经买了什么？", ["车票", "酒店房间", "食物"], 0, "Ho già comprato il biglietto。"],
    [["我已经订好：Ho ___ prenotato.", "già", "già 表示已经。"], ["还没有：Non ho ___ finito.", "ancora", "non…ancora 表示还没。"], ["刚刚：Ho ___ chiamato.", "appena", "appena 表示刚刚。"], ["Vai a Roma? Sì, ___ vado domani.", "ci", "ci 代替已知地点 a Roma。"], ["Quanti biglietti vuoi? ___ voglio due.", "ne", "ne 代替一定数量的 biglietti。"], ["Hai già mangiato? No, non ho ___ mangiato.", "ancora", "否定完成状态用 non…ancora。"]],
    "già=已经;ancora=仍然或还;appena=刚刚;l’albergo=酒店;libero=空闲的;questa volta=这一次;l’ufficio turistico=旅游咨询处;la prenotazione=预订");
  add("u8l4", "近过去时推进事件，未完成过去时描述背景和习惯；era/faceva/pioveva。",
    "Da bambino abitavo vicino al mare e andavo spesso in spiaggia. Sabato scorso sono tornato in quel paese con un amico. Faceva freddo, quindi abbiamo visitato un museo. Dopo pranzo il tempo è migliorato e abbiamo fatto una passeggiata sulla spiaggia.",
    [["童年经常做什么？", ["去海滩", "去博物馆", "去山里"], 0, "andavo spesso in spiaggia。"], ["周六先去博物馆的原因？", ["天气冷", "博物馆免费", "海滩关闭"], 0, "Faceva freddo, quindi…"], ["什么时候天气好转？", ["午饭后", "出发前", "晚上"], 0, "Dopo pranzo il tempo è migliorato。"]],
    ["听本课音频：参观博物馆后做了什么？", ["和 Marta 外出吃晚饭", "回家做饭", "赶火车"], 0, "Poi ho cenato fuori con Marta。"],
    [["Da bambino ___ al mare.（abitare，未完成过去时，io）", "abitavo", "过去习惯用 abitavo。"], ["Ieri ___ freddo.（fare，未完成过去时）", "faceva", "天气背景用 faceva。"], ["Mentre ___, ho letto.（piovere，未完成过去时）", "pioveva", "pioveva 描述当时天气背景。"], ["L’anno scorso noi ___ a Roma.（essere，未完成过去时）", "eravamo", "noi eravamo。"], ["Sabato ho ___ un museo.（visitare）", "visitato", "已完成事件用 ho visitato。"], ["___ pranzo abbiamo camminato.（之后）", "dopo", "dopo 引出事件先后。"]],
    "da bambino=小时候;la spiaggia=海滩;scorso=上一个;migliorare=好转;la passeggiata=散步;mentre=当……时;fuori=外面;camminare=步行");
  add("u9l1", "健康沟通：mi fa male/mi fanno male；da＋时长和 da＋起点。",
    "Buongiorno, vorrei un appuntamento. Mi fa male la schiena da tre giorni. Non ho la febbre. Lavoro fino alle quattro, quindi posso venire dopo le cinque. La segreteria propone giovedì alle 17:30 e mi chiede di portare un documento.",
    [["哪里不舒服？", ["背部", "头部", "喉咙"], 0, "Mi fa male la schiena。"], ["什么时候可就诊？", ["五点以后", "四点以前", "只有上午"], 0, "posso venire dopo le cinque。"], ["需要带什么？", ["证件", "药物", "现金"], 0, "portare un documento。"]],
    ["听本课音频：今天哪个症状已消失？", ["头痛", "喉咙痛", "两者都消失"], 0, "la testa non mi fa più male。"],
    [["Mi ___ male il braccio.", "fa", "单数部位用 fa。"], ["Mi ___ male i piedi.", "fanno", "复数部位用 fanno。"], ["Ho mal di testa ___ ieri.", "da", "da＋起点表示持续至今。"], ["Mi fa male ___ tre giorni.", "da", "da＋时长说明症状持续。"], ["Vorrei ___ appuntamento.", "un", "appuntamento 为阳性，un。"], ["Posso venire ___ le cinque.（之后）", "dopo", "dopo le cinque：五点后。"]],
    "il braccio=手臂;il piede=脚;la gamba=腿;la schiena=背;il dolore=疼痛;il documento=证件;la segreteria=接待处;il sintomo=症状");
  add("u9l2", "服务指令：数量、频率、否定；先理解安排，再请求澄清和确认。",
    "FARMACIA. Per il servizio di misurazione della pressione non serve prenotare. Il servizio è disponibile il martedì e il giovedì dalle nove alle undici. Per gli altri servizi bisogna telefonare prima. La farmacia è chiusa domenica.",
    [["测量血压需要预约吗？", ["不用", "需要", "仅周二需要"], 0, "non serve prenotare。"], ["可在哪天测量？", ["周二或周四上午", "周日", "每天晚上"], 0, "martedì e giovedì dalle nove alle undici。"], ["其他服务怎样安排？", ["提前打电话", "直接到场", "网上付款"], 0, "bisogna telefonare prima。"]],
    ["听本课音频：说话者是否发烧？", ["没有", "有", "没有提到"], 0, "ma non ho la febbre。"],
    [["Ho ___ febbre.", "la", "Ho la febbre：我发烧了。"], ["Ho ___ raffreddore.", "il", "raffreddore 用 il。"], ["Cosa mi ___?（consigliare，礼貌 Lei）", "consiglia", "Lei consiglia。"], ["Non ___ prenotare.（需要，servire）", "serve", "non serve＋原形：无需。"], ["Bisogna ___ prima.（telefonare，合适形式）", "telefonare", "bisogna 后用原形。"], ["Può ___ più lentamente?（parlare）", "parlare", "请求放慢语速：Può parlare più lentamente?" ]],
    "la pressione=血压;misurare=测量;il servizio=服务;prenotare=预约;la tosse=咳嗽;la febbre=发烧;il raffreddore=感冒;lentamente=慢慢地");
  add("u9l3", "电话预约与确认：原时段、新选项、联络方式；关系代词 che 连接信息。",
    "Gentile signora Li, l’appuntamento che aveva martedì alle nove è annullato. Può scegliere mercoledì alle undici oppure giovedì alle sedici. Ci telefoni entro oggi alle diciotto per confermare. L’indirizzo è cambiato: ora siamo in via Verdi 12, al primo piano.",
    [["原预约是什么时候？", ["周二九点", "周三十一点", "周四十六点"], 0, "martedì alle nove。"], ["最晚何时确认？", ["今天十八点前", "周三十一点前", "周四十六点前"], 0, "entro oggi alle diciotto。"], ["新地址是什么？", ["via Verdi 12，一楼", "via Verdi 9", "原地址未变"], 0, "ora siamo in via Verdi 12, al primo piano。"]],
    ["听本课音频：哪一个时段没有空位？", ["周二九点", "周三十一点", "周四十点"], 0, "Martedì alle nove non c’è posto。"],
    [["L’appuntamento ___ avevo è annullato.（关系代词）", "che", "che 连接先行词 appuntamento 和后句。"], ["Posso venire mercoledì ___ giovedì.（或者）", "oppure|o", "oppure/o 表示二选一。"], ["Telefono ___ confermare.（为了）", "per", "per＋原形表示目的。"], ["Ci ___ entro oggi.（telefonare，礼貌 Lei 命令式）", "telefoni", "Lei 的礼貌请求可用 telefoni。"], ["L’indirizzo è ___.（cambiare，分词）", "cambiato", "cambiare 表示地址变化时用 essere。"], ["Al ___ piano.（第一）", "primo", "primo 表示第一。"]],
    "annullare=取消;confermare=确认;oppure=或者;l’indirizzo=地址;il posto=名额或座位;il primo=第一个;il secondo=第二个;la disponibilità=可用时段");
  add("u9l4", "理解和执行指令：tu/Lei 命令式；先后顺序、否定和请求重复。",
    "ALLO SPORTELLO. Prima prenda un numero e aspetti il suo turno. Quando la chiamiamo, porti il documento e il modulo compilato. Firmi solo davanti all’impiegato. Per ritirare il certificato torni venerdì; il giovedì lo sportello è chiuso.",
    [["首先要做什么？", ["取号并等待", "直接签字", "周四再来"], 0, "Prima prenda un numero e aspetti。"], ["什么时候签字？", ["在工作人员面前", "在家里", "取号之前"], 0, "Firmi solo davanti all’impiegato。"], ["何时领取证明？", ["周五", "周四", "今天"], 0, "torni venerdì；周四窗口关闭。"]],
    ["听本课音频：签字在哪个步骤？", ["填表之后", "填表之前", "没有提到签字"], 0, "Prima compili il modulo. Poi firmi qui。"],
    [["___ il modulo.（compilare，礼貌 Lei）", "compili", "Lei 礼貌命令式 compili。"], ["___ qui.（firmare，礼貌 Lei）", "firmi", "Lei 礼貌命令式 firmi。"], ["___ un numero.（prendere，礼貌 Lei）", "prenda", "Lei 礼貌命令式 prenda。"], ["对熟人说不要签：Non ___ qui.（firmare）", "firmare", "tu 的否定命令式用 non＋原形。"], ["Può ___?（重复，ripetere）", "ripetere", "Può ripetere? 请求重复。"], ["___ devo portare il documento?（所以）", "quindi", "Quindi…? 用于复述确认。"]],
    "lo sportello=办事窗口;il turno=轮次;l’impiegato=职员;il certificato=证明;ritirare=领取;aspettare=等待;compilare=填写;firmare=签字");
  add("u10l1", "公告与条件：solo/entro/tranne；一般规则与临时例外，精确对应时间和对象。",
    "BIBLIOTECA COMUNALE. Aperta lunedì–sabato dalle 9 alle 18. Questo sabato chiude alle 13 per lavori. Il prestito è gratuito con la tessera; si possono prendere fino a tre libri per quindici giorni. Le riviste si leggono solo in biblioteca. Per rinnovare il prestito telefonate prima della scadenza.",
    [["本周六几点关闭？", ["13 点", "18 点", "15 点"], 0, "Questo sabato chiude alle 13。"], ["杂志能带回家吗？", ["只限馆内阅读", "可借十五天", "可借三本"], 0, "Le riviste si leggono solo in biblioteca。"], ["怎样续借？", ["到期前打电话", "到期后到场", "自动续借"], 0, "telefonate prima della scadenza。"]],
    ["听本课音频：图书馆何时重新开放？", ["周一九点", "本周六九点", "周日九点"], 0, "Riapre lunedì alle nove。"],
    [["除周日外：tutti i giorni ___ domenica", "tranne", "tranne 表示除外。"], ["只限馆内：___ in biblioteca", "solo", "solo 限定范围。"], ["最多三本：___ a tre libri", "fino", "fino a 表示上限。"], ["借十五天：___ quindici giorni", "per", "per＋时长表示期限。"], ["到期前：prima ___ scadenza", "della", "prima di＋la＝prima della。"], ["___ i libri in tempo.（restituire，voi 命令式）", "restituite", "voi 的命令式为 restituite。"]],
    "il prestito=借阅;la tessera=会员卡;la rivista=杂志;la scadenza=到期日;rinnovare=续期;restituire=归还;gratuito=免费的;tranne=除了");
  add("u10l2", "听出最终决定：人物、原提议、否定与新安排；因为/所以/但是串联因果。",
    "Ciao Anna, volevo incontrarti al bar vicino alla stazione, ma oggi è chiuso. Ci vediamo invece davanti al museo alle 17:20. È dieci minuti dopo l’orario previsto perché l’autobus è in ritardo. Se piove, aspettami dentro il museo, vicino alla biglietteria.",
    [["最终见面地点是什么？", ["博物馆前，雨天在馆内售票处附近", "车站酒吧", "公交车内"], 0, "Ci vediamo invece davanti al museo；Se piove 改为馆内。"], ["计划见面时间是什么？", ["17:20", "17:10", "17:30"], 0, "alle 17:20；dieci minuti dopo 解释相对原计划延后。"], ["为什么迟到？", ["公交延误", "博物馆关闭", "忘记时间"], 0, "perché l’autobus è in ritardo。"]],
    ["听本课音频：应在哪里等候？", ["车站前", "公交站后", "咖啡馆内"], 0, "Aspettami davanti alla stazione。"],
    [["Non al bar, ___ al museo.（而是）", "ma", "non…ma…修正原提议。"], ["Il bus è in ritardo, ___ arrivo dopo.（所以）", "quindi", "quindi 引出结果。"], ["Aspetto ___ alla stazione.（在……前面）", "davanti", "davanti a 表示在前面。"], ["Arriverò ___ dieci minuti.（再过）", "tra|fra", "tra/fra＋时长表示多久以后。"], ["Se ___, aspetto dentro.（piovere，现在时）", "piove", "真实条件用 se＋现在时。"], ["Ti ___ davanti al museo.（aspettare，io）", "aspetto", "io aspetto，ti 指等你。"]],
    "il previsto=原定安排;la biglietteria=售票处;davanti=前面;dentro=里面;dietro=后面;in ritardo=迟到;puntuale=准时的;l’incontro=见面");
  add("u10l3", "消息写作：目的、原因、时间地点、回复；e/ma/perché/quindi 衔接信息。",
    "Ciao Luca, grazie per l’invito. Venerdì non posso venire alla tua festa perché lavoro fino alle dieci. Mi dispiace! Sabato sono libero: ti va di pranzare insieme al ristorante vicino a casa tua? Posso arrivare alle dodici e mezza. Fammi sapere entro domani. A presto, Chen.",
    [["Chen 为什么拒绝周五邀请？", ["工作到十点", "周六有事", "生病"], 0, "perché lavoro fino alle dieci。"], ["提出的替代活动是什么？", ["周六一起午餐", "周五晚餐", "周日看电影"], 0, "Sabato…pranzare insieme。"], ["希望何时收到回复？", ["明天前", "周五夜里", "周六中午"], 0, "Fammi sapere entro domani。"]],
    ["听本课音频：替代晚餐安排在几点？", ["周六八点", "周五八点", "周日七点"], 0, "cenare sabato alle otto。"],
    [["Grazie ___ l’invito.", "per", "grazie per＋感谢的对象。"], ["Non vengo ___ lavoro.（因为）", "perché", "perché 引出原因。"], ["Lavoro ___ alle dieci.（一直到）", "fino", "fino a＋时刻。"], ["Ti va di ___ insieme?（吃午餐）", "pranzare", "di 后用原形。"], ["___ sapere entro domani.（告诉我，fare 的 tu 命令＋mi）", "fammi", "fa’＋mi 合成 fammi。"], ["书信结尾“再见”：A ___!", "presto", "A presto 用于期待不久再见。"]],
    "l’invito=邀请;ringraziare=感谢;la risposta=回复;il motivo=原因;l’alternativa=备选方案;il destinatario=收件人;il messaggio=消息;a presto=回头见");
  add("u10l4", "综合表达：现在习惯、过去背景与事件、未来计划；表达原因并回应追问。",
    "Di solito passo il fine settimana in città. Quando ero studente, andavo spesso in montagna. La settimana scorsa ho fatto una gita con due amici: il tempo era bello e abbiamo camminato per tre ore. Domenica prossima andrò al lago con mia sorella. Porteremo il pranzo da casa perché il ristorante è caro. Se pioverà, resteremo a casa e cucineremo insieme.",
    [["学生时期常去哪？", ["山区", "湖边", "市中心"], 0, "Quando ero studente, andavo spesso in montagna。"], ["上周做了多久的徒步？", ["三小时", "两小时", "一天"], 0, "abbiamo camminato per tre ore。"], ["下周带午餐的原因？", ["餐馆贵", "餐馆关闭", "姐妹不吃午餐"], 0, "perché il ristorante è caro。"]],
    ["听本课音频：下周日打算做什么？", ["尝试新食谱", "再次和朋友做同样意面", "去电影院"], 0, "Domenica voglio provare una ricetta nuova。"],
    [["Di solito ___ in città.（restare，io）", "resto", "日常习惯用现在时。"], ["Quando ero piccolo, ___ in montagna.（andare，io，未完成过去时）", "andavo", "过去习惯用 andavo。"], ["Sabato ho ___ una gita.（fare）", "fatto", "fare una gita：出游。"], ["Domenica ___ al lago.（andare，io，将来时）", "andrò", "io andrò，保留词末重音。"], ["Noi ___ insieme.（cucinare，将来时）", "cucineremo", "noi cucineremo。"], ["Se ___, resteremo a casa.（piovere，将来时）", "pioverà", "意大利语真实未来条件可用 se＋将来时。"]],
    "la gita=短途旅行;la montagna=山地;la ricetta=食谱;il fine settimana=周末;prossimo=下一个;passare=度过;il pranzo al sacco=自带午餐;provare=尝试");
  return packs;
})();
