// Reference lessons for structures used in the intensive course.
grammarLab.push(
  { id: "numbers-dates", title: "数字、日期与序数", scene: "电话、生日和楼层", rule: "数字通常连写：ventidue。venti/trenta 等遇 uno/otto 常省末元音：ventuno、ventotto。日期用 il＋数字＋月份；每月1日常说 il primo。月份和星期小写。",
    examples: [["Il mio compleanno è il ventotto maggio.", "我的生日是5月28日。"], ["Abito al secondo piano.", "我住二楼。"]], avoid: "先确认数字用途：年龄、价格、电话、日期或楼层。电话可逐个或分组读。",
    tests: [["Il corso comincia ___ primo giugno.", ["il", "a", "in"], 0, "日期前用 il。"], ["28 si scrive…", ["ventiotto", "ventotto", "ventottoi"], 1, "venti＋otto 省去末尾 i。"]] },
  { id: "partitives", title: "一些、几个与数量", scene: "采购和物品", rule: "部分冠词由 di＋定冠词组成：del pane、della pasta、dell’acqua、dei libri、degli amici、delle mele。数量单位后用 di：un litro di latte。qualche 接单数，alcuni/alcune 接复数。",
    examples: [["Compro del pane e delle mele.", "我买一些面包和苹果。"], ["Ho qualche domanda e alcuni libri.", "我有几个问题和几本书。"]], avoid: "qualche libro 用单数，due libri 用复数。否定数量：nessun libro、nessuna penna。",
    tests: [["Vorrei ___ acqua.", ["del", "dell’", "dei"], 1, "acqua 用 dell’。"], ["Ho qualche ___.", ["domande", "domanda", "domandi"], 1, "qualche 后接单数。"]] },
  { id: "future", title: "直陈式将来时", scene: "预报与计划", rule: "-are/-ere 用 -er-，-ire 保留 -ir-；人称词尾：-ò/-ai/-à/-emo/-ete/-anno。parlare→parlerò；partire→partirò。高频词干：essere sar-、avere avr-、andare andr-、fare far-、potere potr-、dovere dovr-、volere vorr-、venire verr-。",
    examples: [["Domenica andrò al lago e porterò il pranzo.", "周日我会去湖边并带午餐。"], ["Se pioverà, resteremo a casa.", "如果下雨，我们会留在家里。"]], avoid: "近期确定安排也可用现在时加时间：Domani parto。CELI 1 路线加入将来时独立产出。",
    tests: [["Domani noi ___ al mare.（将来时）", ["andiamo", "andremo", "andavamo"], 1, "noi andremo。"], ["Domani ___ caldo.（将来时）", ["farà", "faceva", "fatto"], 0, "fare 将来时第三人称 farà。"]] },
  { id: "relatives", title: "用 che 连接信息", scene: "人物、物品和预约", rule: "关系代词 che 作主语或直接宾语，指人或事物，形式不随性数变化：La persona che lavora qui；Il libro che leggo。涉及介词的关系可先用常见词块：la città in cui vivo。",
    examples: [["L’appuntamento che avevo è annullato.", "我原有的预约取消了。"], ["La persona che risponde è Sara.", "接电话的人是 Sara。"]], avoid: "连接后保留动词的人称和时间：il libro che ho letto；le persone che lavorano qui。",
    tests: [["Il libro ___ leggo è interessante.", ["che", "di", "a"], 0, "che 作直接宾语。"], ["Le persone che ___ qui sono gentili.", ["lavora", "lavorano", "lavorare"], 1, "复数 persone 搭配 lavorano。"]] },
  { id: "connectors", title: "原因、条件、顺序和例外", scene: "解释与改约", rule: "e 连接，ma 转折，perché 给原因，quindi 给结果，prima/poi/dopo 排顺序，mentre 表背景，se 提条件，tranne 排除例外，entro 给截止时间。先讲清信息关系，再选连接词。",
    examples: [["Non vengo perché lavoro. Possiamo vederci domani?", "我因工作不能来。明天能见面吗？"], ["È aperto tutti i giorni tranne domenica.", "除周日外每天开放。"]], avoid: "entro venerdì 是最迟周五；fino a venerdì 是持续到周五。solo 和 non 改变信息范围。",
    tests: [["Lavoro, ___ non posso venire.", ["quindi", "prima", "tranne"], 0, "quindi 引出结果。"], ["Rispondi ___ domani.（最迟）", ["fino", "entro", "mentre"], 1, "截止时间用 entro。"]] },
  { id: "family-description", title: "家人、外貌和物主", scene: "介绍亲友", rule: "先说关系，再说外貌、年龄、职业和喜好。物主词随名词配合：mio fratello、mia sorella、i miei genitori。单数未修饰亲属通常省冠词；loro 保留：la loro madre。形容词配合：alto/alta/alti/alte，giovane/giovani。",
    examples: [["Mia sorella è alta e ha i capelli neri.", "我的姐妹个子高，黑头发。"], ["I miei genitori abitano vicino a noi.", "我的父母住在我们附近。"]], avoid: "mi 表示我这个接受者，mio 表示所属。年龄用 avere：Mia sorella ha vent’anni。",
    tests: [["___ sorella lavora qui.（我的）", ["Mia", "Mio", "Mie"], 0, "sorella 为阴性单数。"], ["I miei fratelli sono ___.（alto）", ["alta", "alto", "alti"], 2, "阳性复数 alti。"]] },
);
const learningSupport = {
  u1l1: ["a/e/i/o/u 是五个元音字母。先听，再读 amica、Italia、casa、uno。", "Ciao（你好）；Mi chiamo…（我叫……）；Piacere（很高兴认识你）。"],
  u1l2: ["c 在 a/o/u 前发 /k/，在 e/i 前发 /tʃ/；g 在 a/o/u 前发 /g/，在 e/i 前发 /dʒ/。", "che/chi、ghe/ghi 保持硬音。sc＋e/i 通常发 /ʃ/，如 scena；sch 保持 /sk/，如 schema。gn 如 bagno，gli 如 famiglia。"],
  u1l3: ["双辅音延长辅音或加强闭阻。pala（铲子）和 palla（球）靠 l/ll 区分。", "先确定重读音节，再恢复整词节奏。词末重音常标出：città、caffè、perché。"],
  u2l2: ["avere：ho / hai / ha / abbiamo / avete / hanno。", "数字：0 zero，1 uno，2 due，3 tre，4 quattro，5 cinque，6 sei，7 sette，8 otto，9 nove，10 dieci，11 undici，12 dodici，13 tredici，14 quattordici，15 quindici，16 sedici，17 diciassette，18 diciotto，19 diciannove，20 venti，30 trenta，40 quaranta，50 cinquanta，60 sessanta，70 settanta，80 ottanta，90 novanta，100 cento。"],
  u2l3: ["定冠词：普通阳性 il/i；z、s＋辅音等阳性 lo/gli；阳性元音 l’/gli；普通阴性 la/le，阴性元音 l’/le。", "常见名词复数：-o→-i，-a→-e，-e→-i；重音结尾如 città 常不变。例外：l’uomo→gli uomini；la mano→le mani。"],
  u3l2: ["del pane、della pasta、dell’acqua 表示一些；dei libri、degli amici、delle mele 用于复数。", "数量单位＋di：un litro di latte、mezzo chilo di pomodori。qualche＋单数：qualche mela。"],
  u4l1: ["-are：parlo / parli / parla / parliamo / parlate / parlano。", "non＋动词构成否定；non…mai（从不）、non…più（不再）、non…ancora（还没）。"],
  u4l2: ["-ere：prendo/prendi/prende/prendiamo/prendete/prendono。-ire：dormo/dormi/dorme/dormiamo/dormite/dormono。", "-isc-：capisco/capisci/capisce/capiamo/capite/capiscono。常用不规则：vado/vai/va/andiamo/andate/vanno；faccio/fai/fa/facciamo/fate/fanno；vengo/vieni/viene/veniamo/venite/vengono。"],
  u4l3: ["星期：lunedì/martedì/mercoledì/giovedì/venerdì/sabato/domenica。", "月份：gennaio/febbraio/marzo/aprile/maggio/giugno/luglio/agosto/settembre/ottobre/novembre/dicembre。日期：il primo maggio、il due maggio。时刻：alle sette e mezza、alle otto e un quarto、alle nove meno un quarto。"],
  u5l2: ["c’è＋单数，ci sono＋复数；明确某处状态用 è/sono。", "qualche＋单数，alcuni/alcune＋复数；nessun negozio、nessuno studente、nessuna farmacia。"],
  u6l1: ["直接宾语：lo 阳性单数、la 阴性单数、li 阳性复数、le 阴性复数。变位前：La provo；原形后：Posso provarla。", "questo/questa/questi/queste 随名词性数改变。quello 如冠词配合：quel libro、quello zaino、quell’amico、quei libri、quegli amici。"],
  u6l4: ["单数或原形：mi piace il film / viaggiare；复数：mi piacciono i film。", "间接宾语：mi/ti/gli/le/ci/vi/gli。A Luca piace…→Gli piace…；A Sara piace…→Le piace…。"],
  u7l1: ["物主：mio/mia/miei/mie，tuo/tua/tuoi/tue，suo/sua/suoi/sue；nostro、vostro 同样配合，loro 不变。", "亲属：madre/padre、sorella/fratello、figlia/figlio、moglie/marito、nonna/nonno。外貌例句：Ha i capelli neri（他/她有黑头发）。"],
  u7l2: ["volere：voglio/vuoi/vuole/vogliamo/volete/vogliono；potere：posso/puoi/può/possiamo/potete/possono。", "dovere：devo/devi/deve/dobbiamo/dovete/devono。情态＋原形；自反可放前或接后：Mi devo alzare / Devo alzarmi。"],
  u7l4: ["将来时：parlerò/parlerai/parlerà/parleremo/parlerete/parleranno；partirò/partirai/partirà/partiremo/partirete/partiranno。", "高频词干：sar-、avr-、andr-、far-、potr-、dovr-、vorr-、verr-。例：Domani andremo al lago。"],
  u8l1: ["近过去时＝助动词现在时＋过去分词。规则：parlato、ricevuto、dormito。", "不规则分词：fatto/detto/visto/letto/scritto/preso/messo/aperto/chiuso/bevuto/venuto/stato。"],
  u8l2: ["essere 常用于 andare/venire/arrivare/partire/tornare/restare 和自反动词，分词随主语性数配合。", "viaggiare、camminare 用 avere。完整表达：ho viaggiato / sono andata / mi sono alzata。"],
  u8l3: ["ci 代地点：Vai a Roma? Sì, ci vado。ne 代数量对象：Quante mele? Ne prendo due。", "già 已经，appena 刚刚，non…ancora 还没：Ho già comprato / Non ho ancora finito。"],
  u8l4: ["未完成过去时词尾：-vo/-vi/-va/-vamo/-vate/-vano。parlavo/prendevo/dormivo。essere：ero/eri/era/eravamo/eravate/erano；fare：facevo；bere：bevevo。", "背景习惯：Da bambino andavo al mare。具体事件：Sabato sono andato al mare。背景＋事件：Pioveva quando sono arrivato。"],
  u9l3: ["che 连接人物或事物信息：L’appuntamento che avevo；La persona che lavora qui。che 形式不变。", "原预约→原因→两个可用时段→请求确认。用 entro 明确最晚回复时间。"],
  u9l4: ["tu：parla/prendi/dormi；Lei：parli/prenda/dorma。礼貌指令：sia/abbia/vada/faccia。", "tu 否定：Non firmare。Lei 否定：Non firmi。先请求重复，再复述确认：Quindi devo…?"],
};
function learningSupportHtml(id) {
  const notes = learningSupport[id];
  return notes ? `<section class="panel"><h2>先掌握这些结构</h2>${notes.map(text => `<p>${esc(text)}</p>`).join("")}<div class="a2-actions">${btn("查看全部语法", "go", 'data-path="grammar"')}</div></section>` : "";
}
