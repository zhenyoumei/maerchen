/* Lesebegleitung: Hans im Glück
   Neue Märchen: diese Datei kopieren, id und Inhalte ändern, in index.html einbinden.
   Im Originaltext: [Wort#id] verbindet eine Textstelle mit genau einem Eintrag in "glossar".
   Gleiche id im selben Abschnitt = gehört zusammen (z. B. trennbare Verben). */
(window.MAERCHEN = window.MAERCHEN || {})["hans-im-glueck"] = {
  titel: "Hans im Glück",
  zh: "幸運的漢斯",
  bild: "hansweg",
  kettenname: "Hans hat jetzt",
  quelle: "Brüder Grimm, Kinder- und Hausmärchen, Kleine Ausgabe (1858), Nr. 33. In der Großen Ausgabe: KHM 83.",
  frage: {
    de: "Macht Besitz glücklich – oder macht er das Leben schwer?",
    zh: "擁有東西讓人快樂，還是讓人生變得沉重？"
  },

  /* Der Weg der Dinge: bei welchem Abschnitt hat Hans was? */
  kette: [
    { ding: "gold",    de: "das Gold",    zh: "金塊", ab: 1 },
    { ding: "pferd",   de: "das Pferd",   zh: "馬",   ab: 4 },
    { ding: "kuh",     de: "die Kuh",     zh: "母牛", ab: 6 },
    { ding: "schwein", de: "das Schwein", zh: "豬",   ab: 9 },
    { ding: "gans",    de: "die Gans",    zh: "鵝",   ab: 11 },
    { ding: "stein",   de: "die Steine",  zh: "石頭", ab: 14 },
    { ding: "nichts",  de: "nichts",      zh: "什麼都沒有", ab: 15 }
  ],

  vorher: {
    fragen: [
      { de: "Welches Ding ist für dich sehr wichtig? Warum?", zh: "哪一樣東西對你很重要？為什麼？", hilfe: "Für mich ist … wichtig, weil …" },
      { de: "Hast du schon einmal etwas getauscht? War das ein guter Tausch?", zh: "你曾經和別人交換過東西嗎？換得划算嗎？", hilfe: "Ich habe … gegen … getauscht. Das war gut / nicht gut, denn …" },
      { de: "Der Titel heißt „Hans im Glück“. Was passiert wohl in dem Märchen?", zh: "標題是「幸運的漢斯」。你猜故事裡會發生什麼事？", hilfe: "Ich glaube, Hans findet / bekommt / trifft …" }
    ],
    hintergrund: [
      { de: "Früher hat ein junger Mann oft viele Jahre bei einem Meister oder Herrn gearbeitet. Er hat dort gewohnt und gegessen. Den Lohn hat er oft erst am Ende bekommen.",
        zh: "從前的年輕人常在師傅或主人家工作多年，吃住都在那裡，工錢往往到最後才拿到。漢斯做了七年，拿到一塊和頭一樣大的金子。" },
      { de: "In vielen Märchen ist der Held am Anfang arm und am Ende reich. Hier ist es umgekehrt: Hans hat am Anfang viel Gold und am Ende nichts.",
        zh: "許多童話的主角從貧窮變富有，這一篇剛好相反：漢斯一開始有一大塊金子，最後兩手空空。" },
      { de: "In diesem Märchen gibt es keine Hexe und keinen Zauber. Es ist auch ein lustiger Text: Wir Leser sehen mehr als Hans.",
        zh: "這篇沒有女巫，也沒有魔法，而且帶著滑稽的趣味：讀者看得比漢斯更清楚。" }
    ],
    schluesselwoerter: ["dienen", "lohn", "klumpen", "tauschen", "reiter", "melken", "metzger", "bursch", "schleifer", "wetzstein", "last", "befreien"],
    formen: {
      de: "Märchen stehen im Präteritum. Diese Formen kommen sehr oft vor:",
      zh: "童話用過去式（Präteritum）敘述。下面這些形式會一直出現，先認得就好，不必背：",
      liste: [["sprach","sprechen","說"],["gab","geben","給"],["nahm","nehmen","拿"],["kam","kommen","來"],["ging","gehen","走"],["rief","rufen","喊"],["hielt","halten","停、拿住"],["ward","werden","變成（wurde 的舊形）"]]
    },
    anrede: {
      de: "Hans und die anderen sagen oft „Ihr“ und „euch“ zu einer Person. Das ist eine alte, höfliche Form. Heute sagt man „Sie“ und „Ihnen“.",
      zh: "故事裡常用 Ihr／euch 稱呼「一個人」，這是舊時的禮貌稱呼，相當於今天的 Sie／Ihnen，不是「你們」。"
    }
  },

  abschnitte: [
    { t: "Der Lohn", tz: "工錢",
      o: "Hans hatte sieben Jahre bei seinem [Herrn#herr] [gedient#dienen], da [sprach#sprechen] er zu ihm »Herr, [meine Zeit ist herum#zeitherum], nun wollte ich gerne wieder [heim#heim] zu meiner Mutter, gebt mir meinen [Lohn#lohn]«. Der Herr antwortete »du hast mir [treu und ehrlich#treu] gedient, wie der [Dienst#dienst] war, so soll der Lohn sein«, und [gab#geben] ihm ein Stück Gold, das [so groß als#sogrossals] Hansens Kopf war. Hans [zog#ziehenraus] sein [Tüchlein#tuechlein] aus der Tasche, [wickelte#wickeln] den [Klumpen#klumpen] hinein, setzte ihn auf die [Schulter#schulter] und [machte sich auf den Weg#wegmachen] nach Haus.",
      z: "漢斯服侍主人七年，想回家看母親。主人給他一塊像他的頭一樣大的金子當工錢，他用布包好，扛在肩上上路。" },

    { t: "Ein Mann auf einem Pferd", tz: "騎馬的人",
      o: "[Wie#wie_als] er so [dahin gieng#dahingehen] und immer ein [Bein#bein] vor das andere setzte, [kam ihm ein Reiter in die Augen#indieaugen], der [frisch und fröhlich#frisch] auf einem [muntern#munter] Pferde [vorbei trabte#traben]. »Ach«, sprach Hans ganz [laut#laut], »was ist das Reiten ein schönes Ding! da sitzt [einer#einer] wie auf einem Stuhl, [stößt sich#stossen] an keinen Stein, [spart#sparen] die Schuh und [kommt fort#fortkommen], er weiß nicht wie.«",
      z: "漢斯走著走著，看見一個人騎馬輕快經過。他大聲羨慕地說：騎馬真好，像坐在椅子上，不會踢到石頭，又省鞋子。" },

    { t: "Gold gegen Pferd", tz: "金子換馬",
      o: "Der [Reiter#reiter], der das gehört hatte, [hielt an#anhalten] und [rief#rufen] »ei Hans, warum [läufst du auch zu Fuß#zufuss]?« »Ich muß ja wohl, da habe ich einen Klumpen heim zu [tragen#tragen], es ist [zwar#zwar] Gold, aber ich kann den Kopf dabei nicht [gerad#gerade] halten: auch [drückt mirs#druecken] auf die Schulter.« »Weißt du was«, sagte der Reiter, »wir wollen [tauschen#tauschen], ich gebe dir mein Pferd, und du gibst mir deinen Klumpen.« »[Von Herzen gern#herzengern]«, sprach Hans, »aber ich sage euch, ihr müßt [euch#ihr_hoeflich] damit [schleppen#schleppen].« Der Reiter [stieg ab#absteigen], [nahm#nehmen] das Gold und [half#helfen_hinauf] dem Hans [hinauf#helfen_hinauf], gab ihm die [Zügel#zuegel] fest in die Hände und sprach »wenns nun recht [geschwind#geschwind] soll gehen, so mußt du [mit der Zunge schnalzen#schnalzen] und ›hopp hopp‹ rufen«.",
      z: "騎士聽見了，停下來問他為何走路。漢斯抱怨金子太重，壓得肩膀痛。騎士提議用馬換金子，漢斯滿口答應，還好心提醒對方金子很重。" },

    { t: "Hopp, hopp!", tz: "摔下馬",
      o: "Hans war [seelenfroh#seelenfroh], als er auf dem Pferde saß und so [frank und frei#frank] dahin [ritt#reiten]. [Ueber ein Weilchen#weilchen] [fiels ihm ein#einfallen], es sollte noch schneller gehen, und [fing an#anfangen] mit der Zunge zu schnalzen und »hopp hopp« zu rufen. Das Pferd setzte sich in starken [Trab#trab], und [ehe sichs Hans versah#ehesichs], war er [abgeworfen#abwerfen], und lag in einem [Graben#graben], der die [Äcker#acker] von der [Landstraße#landstrasse] [trennte#trennen]. Das Pferd wäre auch [durchgegangen#durchgehen], wenn es nicht ein [Bauer#bauer] [aufgehalten#aufhalten] hätte, der [des Weges kam#desweges] und eine Kuh [vor sich her trieb#treiben]. Hans [suchte seine Glieder zusammen#glieder] und [machte sich wieder auf die Beine#aufdiebeine].",
      z: "漢斯騎在馬上開心極了，想騎快一點，就喊「hopp hopp」。馬跑了起來，把他摔進溝裡。一個牽著母牛的農夫攔住了馬。" },

    { t: "Pferd gegen Kuh", tz: "馬換母牛",
      o: "Er war aber [verdrießlich#verdriesslich] und sprach zu dem Bauer »es ist ein [schlechter Spaß#spass], das Reiten, [zumal#zumal] wenn man auf so eine [Mähre#maehre] [geräth#geraten] wie diese, die stößt und einen [herab wirft#herabwerfen], daß man [den Hals brechen#halsbrechen] kann, ich setze mich nun [und nimmermehr#nimmermehr] wieder auf. Da [lob ich mir#loben] eure Kuh, da kann einer mit [Gemächlichkeit#gemaechlich] hinter her gehen und hat [obendrein#obendrein] seine Milch, Butter und Käse jeden Tag [gewiß#gewiss]. [Was gäb ich darum#wasgaeb], wenn ich so eine Kuh hätte!« »Nun«, sprach der Bauer, »[geschieht euch so ein großer Gefallen#gefallen], so will ich euch wohl die Kuh für das Pferd [vertauschen#vertauschen].« Hans [willigte#einwilligen] mit [tausend Freuden#tausendfreuden] [ein#einwilligen]: der Bauer [schwang sich#schwingen] aufs Pferd und ritt [eilig#eilig] davon.",
      z: "漢斯很惱火，說再也不騎馬了；他羨慕農夫的母牛，慢慢走就好，天天還有牛奶、奶油和乳酪。農夫願意交換，漢斯高興地答應，農夫立刻騎馬離開。" },

    { t: "Hans hat eine Kuh", tz: "漢斯有了母牛",
      o: "Hans trieb seine Kuh [ruhig#ruhig] [vor sich her#treiben] und [bedachte#bedenken] den glücklichen [Handel#handel]. »Hab ich nur ein Stück Brot, und daran [wird mirs doch nicht fehlen#fehlen], so kann ich, [so oft mirs beliebt#beliebt], Butter und Käse dazu essen: hab ich [Durst#durst], so [melk#melken] ich meine Kuh und trinke Milch. Herz, was [verlangst#verlangen] du mehr?« Als er zu einem [Wirthshaus#wirtshaus] kam, [machte er Halt#haltmachen], [aß#aufessen] in der großen Freude alles, was er bei sich hatte, sein Mittag- und Abendbrot, [rein auf#aufessen] und ließ sich für seine letzten paar [Heller#heller] ein halbes Glas Bier [einschenken#einschenken]. Dann trieb er seine Kuh weiter, immer [nach dem Dorfe#dorf] seiner Mutter zu.",
      z: "漢斯盤算著這筆好交易：以後隨時有牛奶、奶油和乳酪，還要什麼呢？到了客棧，他高興得把帶的食物全吃光，用最後幾個銅板買了半杯啤酒。" },

    { t: "Keine Milch", tz: "擠不出牛奶",
      o: "Die [Hitze#hitze] war [drückender#drueckend], [je näher der Mittag kam#jenaeher], und Hans [befand sich#befinden] in einer [Heide#heide], die wohl [noch eine Stunde dauerte#dauern]. Da [ward#ward] es ihm ganz heiß, so daß ihm [vor Durst#vordurst] die Zunge am [Gaumen#gaumen] [klebte#kleben]. »[Dem Ding ist zu helfen#dingzuhelfen]«, [dachte#denken] Hans, »jetzt will ich meine Kuh [melken#melken] und mich an der Milch [laben#laben].« Er [band#binden] sie an einen [dürren#duerr] Baum, und [stellte#unterstellen], da er keinen [Eimer#eimer] hatte, seine [Ledermütze#ledermuetze] [unter#unterstellen]: aber so sehr er sich auch [bemühte#bemuehen], es kam kein [Tropfen#tropfen] Milch [zum Vorschein#vorschein]. Und weil er [sich ungeschickt dabei anstellte#ungeschickt], so [gab#schlaggeben] ihm das [ungeduldige#ungeduldig] [Thier#tier] endlich mit einem der [Hinterfüße#hinterfuss] einen solchen [Schlag#schlaggeben] vor den Kopf, daß er zu [Boden#boden_erde] [taumelte#taumeln] und [eine Zeitlang#zeitlang] [sich#besinnen] gar nicht [besinnen#besinnen] konnte, wo er war.",
      z: "中午酷熱，漢斯口渴得舌頭都黏住了。他用皮帽接著擠牛奶，卻一滴也沒有。他動作笨拙，母牛不耐煩，一腳踢中他的頭，他倒在地上好一會兒神智不清。" },

    { t: "Kuh gegen Schwein", tz: "母牛換豬",
      o: "[Glücklicher Weise#gluecklicherweise] kam gerade ein [Metzger#metzger] des Weges, der auf einem [Schubkarren#schubkarren] ein junges Schwein liegen hatte. »Was sind das für [Streiche#streich]!« rief er und [half#aufhelfen] dem guten Hans [auf#aufhelfen]. Hans [erzählte#erzaehlen], was [vorgefallen#vorfallen] war. Der Metzger [reichte#reichen] ihm seine [Flasche#flasche] und sprach »da trinkt [einmal#einmal_mal], und [erholt euch#erholen]. Die Kuh will wohl keine Milch geben, das ist ein altes Thier, das [höchstens#hoechstens] noch [zum Ziehen#zumziehen] [taugt#taugen] oder zum [Schlachten#schlachten]«. »Ei, ei«, sprach Hans, und [strich#streichen] sich die Haare über den Kopf, »[wer hätte das gedacht#werhaette]! es ist [freilich#freilich] gut, wenn man so ein Thier im Haus [abschlachten#schlachten] kann, was gibts für [Fleisch#fleisch]! aber ich [mache mir aus dem Kuhfleisch nicht viel#nichtvielmachen], es ist mir nicht [saftig#saftig] genug. Ja, [wer so ein junges Schwein hätte#werhaette2]! das [schmeckt#schmecken] anders, dabei noch die [Würste#wurst].« »Hört, Hans«, sprach der Metzger, »[euch zu Liebe#zuliebe] will ich tauschen und will euch das Schwein für die Kuh [lassen#lassen_geben].« »[Gott lohn euch#gottlohn] eure Freundschaft« sprach Hans und [übergab#uebergeben] ihm die Kuh, und ließ sich das Schweinchen vom Karren [losmachen#losmachen] und den [Strick#strick], woran es [gebunden#binden] war, in die Hand geben.",
      z: "一個推著小豬的屠夫扶起漢斯，給他水喝，說這母牛太老，早就沒有奶了。漢斯嫌牛肉不夠多汁，羨慕起小豬和香腸，屠夫便「看在他的份上」用豬換牛。" },

    { t: "Der Bursche mit der Gans", tz: "抱著鵝的小夥子",
      o: "Hans zog weiter und [überdachte#ueberdenken], wie ihm doch alles [nach Wunsch gienge#nachwunsch]: [begegnete#begegnen] ihm ja eine [Verdrießlichkeit#verdriesslichkeit], so würde sie doch gleich wieder [gut gemacht#gutmachen]. Es [gesellte sich#gesellen] danach ein [Bursch#bursch] zu ihm, der trug eine schöne weiße Gans unter dem Arm. Sie [boten einander die Zeit#zeitbieten], und Hans [fieng an#anfangen] von seinem Glück zu erzählen und wie er immer so [vortheilhaft#vorteilhaft] getauscht hätte. Der Bursch sagte ihm, daß er die Gans zu einem [Kindtaufschmaus#kindtauf] brächte. »[Hebt#heben] einmal«, [fuhr er fort#fortfahren] und [packte#packen] sie bei den [Flügeln#fluegel], »wie schwer sie ist, die ist aber auch acht Wochen lang [genudelt#nudeln] worden. Wer in den [Braten#braten] [beißt#beissen], muß sich das [Fett#fett] von beiden Seiten [abwischen#abwischen].« »Ja«, sprach Hans und [wog#wiegen] sie mit der einen Hand, »die [hat ihr Gewicht#gewicht], aber mein Schwein [ist auch keine Sau#keinesau].«",
      z: "漢斯覺得事事如意，倒楣事總能馬上補救。他遇到一個抱著白鵝的年輕人，得意地說起自己的交換。年輕人誇鵝養得肥，漢斯則說自己的豬也不差。" },

    { t: "Schwein gegen Gans", tz: "豬換鵝",
      o: "[Indessen#indessen] [sah sich#umsehen] der Bursch nach allen Seiten ganz [bedenklich#bedenklich] [um#umsehen], [schüttelte#schuetteln] auch wohl mit dem Kopf. »Hört«, fieng er darauf an, »mit eurem Schweine [mags nicht so ganz richtig sein#nichtrichtig]. In dem [Dorfe#dorf], durch das ich gekommen bin, ist [eben#eben_gerade] dem [Schulzen#schulze] eins aus dem [Stall#stall] [gestohlen#stehlen] worden; ich [fürchte#fuerchten], ich fürchte ihr habts da in der Hand. Sie haben Leute [ausgeschickt#ausschicken], und es wäre ein schlimmer Handel, wenn sie euch mit dem Schweine [erwischten#erwischen]: das [geringste#geringste] ist, daß ihr ins [finstere Loch#loch] gesteckt werdet.« Dem guten Hans [ward bang#bang], »ach Gott«, sprach er, »[helft mir aus der Noth#not], ihr wißt hier herum besser [Bescheid#bescheid], nehmt mein Schwein da und [laßt#lassen_geben] mir eure Gans«. »Ich muß schon etwas [aufs Spiel setzen#aufsspiel]«, antwortete der Bursche, »aber ich will doch nicht [Schuld sein#schuld], daß ihr ins [Unglück#unglueck] [gerathet#geraten].« Er nahm also das [Seil#seil] in die Hand und trieb das Schwein schnell auf einem [Seitenweg#seitenweg] fort: der gute Hans aber gieng, [seiner Sorgen entledigt#entledigt], mit der Gans unter dem Arme der [Heimat#heimat] [zu#heimat].",
      z: "年輕人神色可疑，說村長家剛被偷了一頭豬，恐怕就是這一頭，被抓到要坐牢。漢斯嚇壞了，求他用鵝換豬。年輕人假裝冒險幫忙，趕緊從小路把豬牽走。" },

    { t: "Hans träumt von der Gans", tz: "漢斯的盤算",
      o: "»Wenn ichs recht [überlege#ueberlegen]«, sprach er mit sich selbst, »habe ich noch [Vortheil#vorteil] bei dem [Tausch#tausch]: [erstlich#erstlich] den guten Braten, [hernach#hernach] die [Menge#menge] von Fett, die [herausträufeln#traeufeln] wird, das gibt [Gänsefettbrot#gaensefett] auf ein [Vierteljahr#vierteljahr]: und endlich die schönen weißen [Federn#feder], die laß ich mir in mein [Kopfkissen#kissen] [stopfen#stopfen] und darauf will ich wohl [ungewiegt#ungewiegt] einschlafen. Was wird meine Mutter eine Freude haben!«",
      z: "漢斯自言自語：仔細想想還是我賺到，有烤鵝、有夠吃三個月的鵝油，還有羽毛可以塞枕頭。母親一定會很高興！" },

    { t: "Der Scherenschleifer", tz: "磨剪刀的人",
      o: "Als er durch das letzte Dorf gekommen war, stand da ein [Scheerenschleifer#schleifer] mit seinem [Karren#karren]: sein [Rad#rad] [schnurrte#schnurren] und er [sang#singen] dazu\n~»ich [schleife#schleifen] die [Scheere#schere] und [drehe#drehen] [geschwind#geschwind],\n~und [hänge mein Mäntelchen nach dem Wind#maentelchen].«\nHans blieb stehen und sah ihm zu; endlich [redete#anreden] er ihn [an#anreden] und sprach »[euch gehts wohl#wohlgehen], weil ihr so [lustig#lustig] bei eurem Schleifen seid«. »Ja«, antwortete der Scheerenschleifer, »das [Handwerk hat einen güldenen Boden#gueldenerboden]. Ein rechter Schleifer ist ein Mann, der, [so oft#sooft] er in die [Tasche#tasche] [greift#greifen], auch Geld darin findet. Aber wo habt ihr die schöne Gans gekauft?« »Die hab ich nicht gekauft, sondern für mein Schwein [eingetauscht#eintauschen].« »Und das Schwein?« »Das hab ich für eine Kuh [gekriegt#kriegen].« »Und die Kuh?« »Die hab ich für ein Pferd bekommen.« »Und das Pferd?« »Dafür hab ich einen Klumpen Gold, so groß als mein Kopf, gegeben.« »Und das Gold?« »Ei, das war mein Lohn für sieben Jahre Dienst.« »Ihr habt euch [jederzeit#jederzeit] [zu helfen gewußt#zuhelfenwissen]«, sprach der Schleifer, »könnt ihrs nun [dahin bringen#dahinbringen], daß ihr das Geld in der Tasche [springen#springenhoeren] hört, wenn ihr aufsteht, so habt ihr [euer Glück gemacht#glueckmachen].«",
      z: "漢斯在最後一個村子遇到邊唱歌邊磨剪刀的人。對方說這行口袋裡永遠有錢，又一路追問鵝是怎麼來的。漢斯把所有交換倒著說了一遍：鵝、豬、牛、馬、金子、七年的工作。" },

    { t: "Gans gegen Stein", tz: "鵝換石頭",
      o: "»Wie soll ich das [anfangen#anfangen_tun]?« sprach Hans. »Ihr müßt ein Schleifer werden, wie ich; dazu [gehört#gehoeren] [eigentlich#eigentlich] nichts als ein [Wetzstein#wetzstein], das andere [findet sich schon von selbst#findetsich]. Da hab ich einen, der ist zwar ein wenig [schadhaft#schadhaft], dafür sollt ihr mir aber auch [weiter nichts als#weiternichts] eure Gans geben; wollt ihr das?« »Wie könnt ihr noch fragen«, antwortete Hans, »ich werde ja zum glücklichsten Menschen auf [Erden#erden]: habe ich Geld, so oft ich in die Tasche greife, was brauche ich da länger zu [sorgen#sorgen]?« [reichte#hinreichen] ihm die Gans [hin#hinreichen] und [nahm#empfang] den Wetzstein [in Empfang#empfang]. »Nun«, sprach der Schleifer und [hob#aufheben_hoch] einen [gewöhnlichen#gewoehnlich] schweren [Feldstein#feldstein], der neben ihm lag, [auf#aufheben_hoch], »da habt ihr noch einen [tüchtigen#tuechtig] Stein dazu, auf dem [sichs gut schlagen läßt#schlagenlaesst] und ihr eure alten [Nägel#nagel] gerade [klopfen#klopfen] könnt. Nehmt hin und [hebt ihn ordentlich auf#aufheben_bewahren].«",
      z: "磨刀人勸漢斯也來做這行，只要一塊磨刀石就行。他拿一塊有點破損的磨刀石換走鵝，還從地上隨手撿一塊普通石頭「附送」。漢斯覺得自己將是世上最幸福的人。" },

    { t: "Die schweren Steine", tz: "沉重的石頭",
      o: "Hans [lud#aufladen] den Stein [auf#aufladen] und gieng mit [vergnügtem#vergnuegt] Herzen weiter; seine Augen [leuchteten#leuchten] vor Freude, »ich muß [in einer Glückshaut geboren#glueckshaut] sein«, [rief er aus#ausrufen], »alles was ich wünsche, [trifft mir ein#eintreffen], wie einem [Sonntagskind#sonntagskind].« Indessen, weil er seit [Tagesanbruch#tagesanbruch] auf den Beinen gewesen war, [begann#beginnen] er müde zu werden: auch [plagte#plagen] ihn der [Hunger#hunger], da er allen [Vorrath#vorrat] [auf einmal#aufeinmal] in der Freude über die [erhandelte#erhandeln] Kuh [aufgezehrt#aufzehren] hatte. Er konnte endlich nur [mit Mühe#muehe] weiter gehen und mußte jeden [Augenblick#augenblick] Halt machen; dabei drückten ihn die Steine ganz [erbärmlich#erbaermlich]. Da konnte er [sich des Gedankens nicht erwehren#erwehren], wie gut es wäre, wenn er sie gerade jetzt nicht zu tragen brauchte. Wie eine [Schnecke#schnecke] kam er zu einem [Feldbrunnen#brunnen] [geschlichen#schleichen], wollte da [ruhen#ruhen] und sich mit einem frischen [Trunk#trunk] [laben#laben]; [damit#damit] er aber die Steine im [Niedersitzen#niedersetzen] nicht [beschädigte#beschaedigen], legte er sie [bedächtig#bedaechtig] neben sich auf den [Rand#rand] des Brunnens.",
      z: "漢斯自認是幸運兒，但走了一天又累又餓，石頭壓得他好苦，忍不住想：要是現在不用扛石頭多好！他像蝸牛一樣慢慢走到一口井邊，小心地把石頭放在井緣。" },

    { t: "Frei!", tz: "自由了！",
      o: "Darauf setzte er sich [nieder#niedersetzen] und wollte sich zum Trinken [bücken#buecken], da [versah ers#versehen], [stieß#anstossen] ein klein wenig [an#anstossen], und beide Steine [plumpten#plumpsen] hinab. Hans, als er sie mit seinen Augen in die [Tiefe#tiefe] hatte [versinken#versinken] sehen, [sprang#aufspringen] vor Freuden [auf#aufspringen], [kniete#knien] dann nieder und dankte Gott mit [Thränen#traene] in den Augen, daß er ihm auch diese [Gnade#gnade] noch [erwiesen#gnade] und ihm auf eine so gute [Art#art] und [ohne daß#ohnedass] er sich einen [Vorwurf#vorwurf] zu machen brauchte, von den schweren Steinen [befreit#befreien] hätte: das [einzige#einzige] wäre ihm nur noch [hinderlich#hinderlich] gewesen. »So glücklich wie ich«, rief er aus, »gibt es keinen Menschen unter der Sonne.« Mit [leichtem Herzen#leichtesherz] und frei von aller [Last#last] sprang er nun [fort#fort], bis er [daheim#daheim] bei seiner Mutter war.",
      z: "漢斯彎腰喝水時不小心碰到石頭，兩塊都掉進井裡。他高興得跳起來，含淚感謝上帝替他除去最後的重擔，喊道：「世上沒有人像我這麼幸福！」他一身輕鬆，跑回母親身邊。" }
  ],

  /* id | Typ (w = Wort, f = Falle, a = alte Form/Wendung) | Grundform | Grammatik | einfaches Deutsch | 中文 */
  glossar: `
herr|f|der Herr, -en|Nomen|hier: der Chef. Hans arbeitet für ihn.|這裡指「主人、雇主」，不是「先生」。
dienen|w|dienen|Verb · dient, diente, hat gedient|für einen Herrn arbeiten|服侍、當差。hatte gedient = 已經服侍了。
sprechen|w|sprechen|Verb · spricht, sprach, hat gesprochen|hier: sagen|說。童話裡 sprach = sagte。
zeitherum|a|meine Zeit ist herum|Wendung|Meine Arbeitszeit ist zu Ende.|我的期限到了、工作期滿了。
heim|w|heim|Adverb|nach Hause|回家。
lohn|w|der Lohn, Löhne|Nomen|das Geld für die Arbeit|工錢、報酬。
treu|w|treu und ehrlich|Adjektive|treu: Man bleibt bei einem Menschen. ehrlich: Man lügt und stiehlt nicht.|忠心又誠實。
dienst|w|der Dienst, -e|Nomen|die Arbeit für einen Herrn|服務、差事。
geben|w|geben|Verb · gibt, gab, hat gegeben|Der Herr gibt Hans das Gold.|給。
sogrossals|a|so groß als|Vergleich, alt|heute: so groß wie|和……一樣大。今天要說 so groß wie。
ziehenraus|w|aus der Tasche ziehen|Verb · zieht, zog, hat gezogen|etwas aus der Tasche nehmen|從口袋裡掏出來。zog 是 ziehen 的過去式。
tuechlein|w|das Tüchlein, –|Nomen|ein kleines Tuch; -lein macht Dinge klein|小布巾。字尾 -lein 表示「小」。
wickeln|w|hineinwickeln|Verb · wickelt hinein, wickelte hinein, hat hineingewickelt|ein Tuch um etwas legen|把東西包進去。
klumpen|w|der Klumpen, –|Nomen|ein dickes, schweres Stück|一大塊（這裡是金塊）。
schulter|w|die Schulter, -n|Nomen|Körperteil zwischen Hals und Arm|肩膀。
wegmachen|w|sich auf den Weg machen|Wendung|losgehen|動身、出發。
wie_als|f|wie|Konjunktion|hier: als. In dieser Zeit passiert etwas.|這裡是「當……的時候」，不是「如何」。
dahingehen|w|dahingehen|Verb · geht dahin, ging dahin, ist dahingegangen|ruhig weitergehen|（一路）走著。gieng 是 ging 的舊拼法。
bein|w|das Bein, -e|Nomen|ein Bein vor das andere setzen = gehen|腿。整句：一步一步地走。
indieaugen|a|jemandem in die Augen kommen|Wendung, alt|Hans sieht den Reiter.|映入眼簾、被看見。主詞是騎士：漢斯看見一個騎士。
frisch|w|frisch und fröhlich|Adjektive|mit viel Energie und guter Laune|精神飽滿、開開心心。
munter|w|munter|Adjektiv|wach und lebendig|活潑有精神的。
traben|w|vorbeitraben|Verb · trabt vorbei, trabte vorbei, ist vorbeigetrabt|Das Pferd läuft mittelschnell vorbei.|（馬）小跑步經過。
laut|w|laut|Adjektiv|nicht leise|大聲地。
einer|w|einer|Pronomen|hier: man, ein Mensch|一個人、任何人（= man）。
stossen|w|sich stoßen an (+ Dat./Akk.)|Verb · stößt sich, stieß sich, hat sich gestoßen|mit dem Fuß an einen Stein kommen; das tut weh|踢到、撞到。
sparen|w|sparen|Verb · spart, sparte, hat gespart|Die Schuhe gehen nicht kaputt.|節省。這裡：不磨損鞋子。
fortkommen|w|fortkommen|Verb · kommt fort, kam fort, ist fortgekommen|weiterkommen|前進。er weiß nicht wie = 不知不覺地。
reiter|w|der Reiter, –|Nomen|ein Mann auf einem Pferd|騎馬的人。
anhalten|w|anhalten|Verb · hält an, hielt an, hat angehalten|stehen bleiben, stoppen|停下來。hielt … an 是可分動詞。
rufen|w|rufen|Verb · ruft, rief, hat gerufen|laut sprechen|喊、叫。
zufuss|w|zu Fuß laufen|Wendung|ohne Pferd, ohne Wagen gehen|步行。
tragen|w|heimtragen|Verb · trägt heim, trug heim, hat heimgetragen|etwas nach Hause tragen|扛回家。
zwar|w|zwar … aber|Konjunktion|Das eine stimmt. Aber es gibt ein Problem.|雖然……但是。
gerade|w|gerade halten|Wendung|nicht schief halten|把（頭）挺直。
druecken|w|auf die Schulter drücken|Verb · drückt, drückte, hat gedrückt|Das Gold ist schwer. Die Schulter tut weh.|壓。mirs = mir es：它壓得我肩膀痛。
tauschen|w|tauschen (gegen + Akk.)|Verb · tauscht, tauschte, hat getauscht|Ich gebe dir etwas, du gibst mir etwas.|交換。全篇最重要的動詞！
herzengern|w|von Herzen gern|Wendung|sehr, sehr gern|非常樂意。
ihr_hoeflich|a|Ihr, Euch|höfliche Anrede, alt|heute: Sie, Ihnen. Hans spricht nur mit einer Person.|您（舊式敬稱），不是「你們」。
schleppen|w|sich schleppen mit (+ Dat.)|Verb · schleppt, schleppte, hat geschleppt|etwas Schweres tragen|費力地扛著。漢斯好心提醒對方：金子很重喔。
absteigen|w|absteigen|Verb · steigt ab, stieg ab, ist abgestiegen|vom Pferd heruntergehen|下馬。
nehmen|w|nehmen|Verb · nimmt, nahm, hat genommen|in die Hand nehmen|拿。
helfen_hinauf|w|jemandem hinaufhelfen|Verb · hilft, half, hat geholfen|helfen, auf das Pferd zu kommen|扶（某人）上去。half … hinauf 是一組。
zuegel|w|der Zügel, –|Nomen|ein Band für das Pferd; damit lenkt man es|韁繩。
geschwind|a|geschwind|Adverb, alt|schnell|快。
schnalzen|w|mit der Zunge schnalzen|Verb · schnalzt, schnalzte, hat geschnalzt|mit der Zunge ein kurzes, lautes Geräusch machen|彈舌發出嗒嗒聲（催馬用）。
seelenfroh|w|seelenfroh|Adjektiv|sehr, sehr froh|打從心裡高興。
frank|a|frank und frei|Wendung|ganz frei, ohne Sorgen|自由自在、無拘無束。
reiten|w|dahinreiten|Verb · reitet, ritt, ist geritten|auf einem Pferd sitzen und sich bewegen|騎馬前行。
weilchen|w|über ein Weilchen|Wendung, alt|nach kurzer Zeit|過了一會兒。
einfallen|w|jemandem einfallen|Verb · fällt ein, fiel ein, ist eingefallen|plötzlich eine Idee haben|（念頭）忽然想到。fiels = fiel es。
anfangen|w|anfangen|Verb · fängt an, fing an, hat angefangen|beginnen|開始。fieng 是 fing 的舊拼法。
trab|w|der Trab|Nomen|Das Pferd läuft schnell, aber nicht am schnellsten.|（馬的）快步。sich in Trab setzen = 開始小跑。
ehesichs|a|ehe sich's Hans versah|Wendung|plötzlich, sehr schnell. Hans versteht gar nicht, was passiert.|漢斯還來不及反應，轉眼間。
abwerfen|w|abwerfen|Verb · wirft ab, warf ab, hat abgeworfen|Das Pferd wirft Hans auf den Boden.|把（騎者）摔下來。
graben|f|der Graben, Gräben|Nomen|ein langes Loch neben der Straße|這裡是名詞「水溝、壕溝」，不是動詞「挖」。
acker|w|der Acker, Äcker|Nomen|Dort wachsen Getreide oder Kartoffeln.|田地。
landstrasse|w|die Landstraße, -n|Nomen|eine Straße zwischen zwei Orten|鄉間大路。
trennen|w|trennen (von + Dat.)|Verb · trennt, trennte, hat getrennt|zwischen zwei Dingen sein|隔開。
durchgehen|f|durchgehen|Verb · geht durch, ging durch, ist durchgegangen|hier: Das Pferd läuft weg und stoppt nicht.|這裡指馬「脫韁跑掉」。wäre … durchgegangen = 差點就跑掉了。
bauer|w|der Bauer, -n|Nomen|Er arbeitet auf dem Land und hat Tiere.|農夫。
aufhalten|w|aufhalten|Verb · hält auf, hielt auf, hat aufgehalten|stoppen|攔住。
desweges|a|des Weges kommen|Wendung, alt|auf dem gleichen Weg kommen|剛好路過。
treiben|w|vor sich her treiben|Verb · treibt, trieb, hat getrieben|hinter einem Tier gehen, damit es läuft|趕（牲口）走在自己前面。
glieder|w|seine Glieder zusammensuchen|Wendung|Arme und Beine bewegen und langsam aufstehen|（摔倒後）慢慢爬起來。die Glieder = 四肢。
aufdiebeine|w|sich auf die Beine machen|Wendung|hier: wieder aufstehen|重新站起來。
verdriesslich|a|verdrießlich|Adjektiv, alt|ärgerlich, schlecht gelaunt|惱火、不高興的。
spass|w|ein schlechter Spaß|Wendung|Das ist nicht lustig.|一點也不好玩。
zumal|w|zumal|Konjunktion|besonders weil / besonders wenn|尤其是。
maehre|a|die Mähre, -n|Nomen, alt|ein altes, schlechtes Pferd|劣馬、老馬。
geraten|w|geraten (an / auf / in + Akk.)|Verb · gerät, geriet, ist geraten|ohne Absicht in eine Situation kommen|（不巧）碰上、陷入。
herabwerfen|w|herabwerfen|Verb · wirft herab, warf herab, hat herabgeworfen|nach unten werfen|摔下來。
halsbrechen|w|sich den Hals brechen|Wendung|sehr schlimm fallen und vielleicht sterben|摔斷脖子。
nimmermehr|a|nun und nimmermehr|Wendung, alt|nie wieder|再也不、絕不。
loben|a|Da lob ich mir …|Wendung|Das finde ich viel besser!|我覺得……才好呢！
gemaechlich|a|mit Gemächlichkeit|Wendung, alt|langsam und ruhig, ohne Stress|悠閒地、慢慢地。
obendrein|w|obendrein|Adverb|außerdem, noch dazu|而且還、此外。
gewiss|w|gewiss|Adjektiv|sicher|肯定的、有保障的。
wasgaeb|a|Was gäb ich darum, wenn …|Wendung · Konjunktiv II|Ich möchte das so gern haben!|只要能……我什麼都願意給！
gefallen|f|jemandem geschieht ein Gefallen|Wendung · der Gefallen|Wenn ich Ihnen damit helfe, …|這裡是名詞 der Gefallen「幫忙、恩惠」，不是動詞 gefallen「喜歡」。
vertauschen|w|vertauschen (für / gegen)|Verb · vertauscht, vertauschte, hat vertauscht|tauschen|換掉。
einwilligen|w|einwilligen (in + Akk.)|Verb · willigt ein, willigte ein, hat eingewilligt|Ja sagen|同意。willigte … ein 是一組。
tausendfreuden|w|mit tausend Freuden|Wendung|sehr, sehr gern|滿心歡喜地。
schwingen|w|sich aufs Pferd schwingen|Verb · schwingt sich, schwang sich, hat sich geschwungen|schnell auf das Pferd springen|一躍上馬。
eilig|w|eilig|Adjektiv|sehr schnell|匆忙地。
ruhig|w|ruhig|Adjektiv|ohne Stress, langsam|平靜地、從容地。
bedenken|w|bedenken|Verb · bedenkt, bedachte, hat bedacht|über etwas nachdenken|仔細想。
handel|w|der Handel|Nomen|kaufen, verkaufen, tauschen; hier: der Tausch|交易、買賣。
fehlen|w|Daran wird es mir nicht fehlen.|Wendung · fehlen an (+ Dat.)|Das werde ich immer haben.|這個我不會缺。wirds = wird es。
beliebt|f|so oft mir's beliebt|Wendung, alt · es beliebt mir|so oft ich will|我高興多少次就多少次。這裡不是「受歡迎」。
durst|w|der Durst|Nomen|Man will trinken.|口渴。
melken|w|melken|Verb · melkt, melkte / molk, hat gemolken|Milch von der Kuh holen|擠奶。
verlangen|w|verlangen|Verb · verlangt, verlangte, hat verlangt|haben wollen|要求、渴望。整句：我的心啊，你還要什麼呢？
wirtshaus|w|das Wirtshaus, -häuser|Nomen|Dort kann man essen und trinken.|小酒館、客棧。
haltmachen|w|Halt machen|Wendung|stehen bleiben und eine Pause machen|停下來休息。
aufessen|w|rein aufessen|Verb · isst auf, aß auf, hat aufgegessen|alles essen; nichts bleibt übrig|吃得精光。aß … auf 是一組；rein = 完全。
heller|a|der Heller, –|Nomen, alt|eine alte, sehr kleine Münze|海勒（舊時面額很小的銅板）。
einschenken|w|einschenken|Verb · schenkt ein, schenkte ein, hat eingeschenkt|ein Getränk ins Glas geben|倒（飲料）。不是「贈送」。
dorf|w|das Dorf, Dörfer|Nomen|ein kleiner Ort auf dem Land|村莊。
hitze|w|die Hitze|Nomen|Es ist sehr heiß.|炎熱。
drueckend|w|drückend|Adjektiv|hier: Die Luft ist sehr heiß und schwer.|悶熱的。
jenaeher|w|je näher der Mittag kam|Nebensatz · je + Komparativ|Der Mittag kommt, und es wird immer heißer.|越接近中午（就越……）。
befinden|w|sich befinden|Verb · befindet sich, befand sich, hat sich befunden|an einem Ort sein|位於、身在。
heide|f|die Heide, -n|Nomen|ein flaches, trockenes Land mit wenig Bäumen|這裡是「荒原」。注意：der Heide 是「異教徒」！
dauern|w|noch eine Stunde dauern|Verb · dauert, dauerte, hat gedauert|Man muss noch eine Stunde gehen.|還要走一小時才走得完。
ward|a|ward|Verb, alt · werden|heute: wurde|= wurde，「變得」。es ward ihm heiß = 他覺得很熱。
vordurst|w|vor Durst|vor + Nomen|Der Grund ist: Er hat Durst.|因為口渴。vor + 感受 = 因為（比較 vor Freude）。
gaumen|w|der Gaumen, –|Nomen|der obere Teil im Mund|上顎。
kleben|w|kleben (an + Dat.)|Verb · klebt, klebte, hat geklebt|festhängen, z. B. Papier mit Kleber|黏住。整句：渴得舌頭都黏在上顎了。
dingzuhelfen|a|Dem Ding ist zu helfen.|Wendung|Für das Problem gibt es eine Lösung.|這事有辦法解決。
denken|w|denken|Verb · denkt, dachte, hat gedacht|etwas im Kopf sagen|想。
laben|a|sich laben an (+ Dat.)|Verb, alt · labt sich, labte sich, hat sich gelabt|etwas Gutes trinken oder essen und wieder Kraft haben|（喝點東西）提神、享用。
binden|w|binden|Verb · bindet, band, hat gebunden|mit einem Seil festmachen|綁、拴。
duerr|w|dürr|Adjektiv|trocken, ohne Blätter|乾枯的。
unterstellen|w|unterstellen|Verb · stellt unter, stellte unter, hat untergestellt|Er stellt die Mütze unter die Kuh.|放在下面（接奶）。stellte … unter 是一組。
eimer|w|der Eimer, –|Nomen|Damit trägt man Wasser.|水桶。
ledermuetze|w|die Ledermütze, -n|Nomen|Mütze aus Leder. Leder kommt von Tieren.|皮帽。
bemuehen|w|sich bemühen|Verb · bemüht sich, bemühte sich, hat sich bemüht|es stark versuchen|努力。so sehr er sich auch bemühte = 不管他多努力。
tropfen|w|der Tropfen, –|Nomen|ganz wenig Wasser oder Milch|一滴。
vorschein|w|zum Vorschein kommen|Wendung|Man kann etwas plötzlich sehen.|出現、冒出來。
ungeschickt|w|sich ungeschickt anstellen|Wendung|etwas nicht gut machen, z. B. mit den Händen|笨手笨腳。
schlaggeben|w|jemandem einen Schlag geben|Wendung · der Schlag, Schläge|jemanden schlagen; hier: Die Kuh tritt Hans.|給（某人）一擊。這裡是母牛踢了他。
ungeduldig|w|ungeduldig|Adjektiv|nicht warten können|不耐煩的。
tier|w|das Tier, -e|Nomen|z. B. Kuh, Hund, Katze|動物。Thier 是舊拼法。
hinterfuss|w|der Hinterfuß, -füße|Nomen|Tiere haben zwei Füße vorn und zwei hinten.|後腳。
boden_erde|w|der Boden, Böden|Nomen|die Erde unter den Füßen|地面。zu Boden = 倒在地上。
taumeln|w|taumeln|Verb · taumelt, taumelte, ist getaumelt|nicht gerade gehen können und fast fallen|搖搖晃晃。
zeitlang|w|eine Zeitlang|Adverb|einige Zeit|一段時間。
besinnen|a|sich besinnen|Verb · besinnt sich, besann sich, hat sich besonnen|wieder klar denken; sich erinnern|回過神、想起來。這裡：完全不知道自己在哪。
gluecklicherweise|w|glücklicherweise|Adverb|zum Glück|幸好。原文分開寫：glücklicher Weise。
metzger|w|der Metzger, –|Nomen|Er verkauft Fleisch und Wurst.|屠夫、肉販。
schubkarren|w|der Schubkarren, –|Nomen|ein kleiner Wagen mit einem Rad; man schiebt ihn|手推車。
streich|f|der Streich, -e|Nomen|hier: dumme Sachen|這裡：荒唐事、胡鬧。整句：這是在搞什麼呀！
aufhelfen|w|jemandem aufhelfen|Verb · hilft auf, half auf, hat aufgeholfen|helfen aufzustehen|扶（某人）起來。half … auf 是一組。
erzaehlen|w|erzählen|Verb · erzählt, erzählte, hat erzählt|eine Geschichte sagen|敘述。
vorfallen|w|vorfallen|Verb · fällt vor, fiel vor, ist vorgefallen|passieren|發生。
reichen|f|jemandem etwas reichen|Verb · reicht, reichte, hat gereicht|geben, in die Hand geben|遞給。這裡不是「足夠」。
flasche|w|die Flasche, -n|Nomen|Darin ist Wasser, Bier oder Wein.|瓶子。
einmal_mal|f|einmal|Partikel|hier: mal. „Trinken Sie mal!“|語氣詞 mal，讓命令更親切，不是「一次」。
erholen|w|sich erholen|Verb · erholt sich, erholte sich, hat sich erholt|eine Pause machen; wieder gesund und stark sein|休息、恢復體力。
hoechstens|w|höchstens|Adverb|nicht mehr als das|頂多。
zumziehen|w|zum Ziehen|Verb als Nomen · ziehen|Das Tier zieht einen Wagen.|拿來拉車。
taugen|w|taugen (zu + Dat.)|Verb · taugt, taugte, hat getaugt|für etwas gut sein|適合、有用。
schlachten|w|(ab)schlachten|Verb · schlachtet, schlachtete, hat geschlachtet|ein Tier töten, um Fleisch zu haben|宰殺。
streichen|w|über den Kopf streichen|Verb · streicht, strich, hat gestrichen|mit der Hand über die Haare gehen|用手撫過（頭髮）。
werhaette|w|Wer hätte das gedacht!|Wendung · Konjunktiv II|Das ist eine Überraschung!|誰想得到呢！
freilich|w|freilich|Adverb|natürlich|當然。
fleisch|w|das Fleisch|Nomen|Man isst es: vom Schwein, von der Kuh …|肉。was gibts für Fleisch! = 會有多少肉啊！
nichtvielmachen|w|sich nicht viel machen aus (+ Dat.)|Wendung|etwas nicht so gern mögen|不怎麼喜歡。
saftig|w|saftig|Adjektiv|mit viel Saft, nicht trocken|多汁的。
werhaette2|w|Wer so ein junges Schwein hätte!|Wunsch · Konjunktiv II|Ich möchte so gern ein junges Schwein haben!|要是能有這麼一頭小豬該多好！
schmecken|w|schmecken|Verb · schmeckt, schmeckte, hat geschmeckt|Das Essen ist gut oder nicht gut.|嚐起來。anders = 不一樣（這裡：更好吃）。
wurst|w|die Wurst, Würste|Nomen|Essen aus Fleisch, lang und rund|香腸。
zuliebe|w|jemandem zuliebe|Wendung|Ich mache das für dich, weil ich nett bin.|看在（某人）的份上、為了（某人）。
lassen_geben|f|jemandem etwas lassen|Verb · lässt, ließ, hat gelassen|hier: geben, überlassen|這裡是「讓給」，不是「使、讓（某人做）」。
gottlohn|a|Gott lohn' euch …|Wendung, alt|Danke! Gott soll Ihnen etwas Gutes geben.|願上帝報答您的……（表示感謝）。
uebergeben|w|jemandem etwas übergeben|Verb · übergibt, übergab, hat übergeben|geben|交給。
losmachen|w|losmachen|Verb · macht los, machte los, hat losgemacht|Das Tier ist nicht mehr festgebunden.|鬆開、解開。
strick|w|der Strick, -e|Nomen|ein dickes Seil|繩子。
ueberdenken|w|überdenken|Verb · überdenkt, überdachte, hat überdacht|über etwas nachdenken|仔細回想。
nachwunsch|w|nach Wunsch gehen|Wendung|Alles ist so, wie ich es will.|事事如願。
begegnen|w|jemandem begegnen|Verb · begegnet, begegnete, ist begegnet|jemanden treffen; hier: Etwas passiert ihm.|遇到。這句省略了 wenn：如果遇到……。
verdriesslichkeit|a|die Verdrießlichkeit, -en|Nomen, alt|ein kleines Problem, Ärger|煩心事。
gutmachen|w|gutmachen|Verb · macht gut, machte gut, hat gutgemacht|Ein Problem ist wieder in Ordnung.|補救、彌補。
gesellen|a|sich zu jemandem gesellen|Verb · gesellt sich, gesellte sich, hat sich gesellt|zu jemandem kommen und mitgehen|加入、結伴同行。
bursch|a|der Bursch(e), -n|Nomen|ein junger Mann|小夥子。
zeitbieten|a|einander die Zeit bieten|Wendung, alt|„Guten Tag“ sagen|互相問好。
vorteilhaft|w|vorteilhaft|Adjektiv|gut für mich|划算的、有利的。
kindtauf|a|der Kindtaufschmaus|Nomen, alt|ein großes Essen zur Taufe. Bei der Taufe kommt ein Baby in die Kirche.|嬰兒受洗的慶祝宴席。
heben|w|heben|Verb · hebt, hob, hat gehoben|nach oben nehmen|舉起、提起（掂掂看）。
fortfahren|f|fortfahren|Verb · fährt fort, fuhr fort, ist / hat fortgefahren|hier: weitersprechen|這裡是「接著說」，不是「開車離開」。
packen|f|packen|Verb · packt, packte, hat gepackt|hier: fest in die Hand nehmen|這裡是「抓住」，不是「打包」。
fluegel|w|der Flügel, –|Nomen|Damit fliegt ein Vogel.|翅膀。
nudeln|f|nudeln|Verb · nudelt, nudelte, hat genudelt|einer Gans sehr viel Essen geben, damit sie fett wird|填鵝：硬餵食養肥。和「麵條」無關！
braten|f|der Braten, –|Nomen|ein großes Stück Fleisch aus dem Ofen|這裡是名詞「烤肉」。
beissen|w|beißen (in + Akk.)|Verb · beißt, biss, hat gebissen|mit den Zähnen essen|咬。
fett|w|das Fett|Nomen|z. B. Öl oder Butter; hier von der Gans|油脂。
abwischen|w|sich etwas abwischen|Verb · wischt ab, wischte ab, hat abgewischt|mit einem Tuch sauber machen|擦掉。整句：咬一口會滿嘴流油。
wiegen|w|wiegen|Verb · wiegt, wog, hat gewogen|Wie schwer ist es? Hans hält die Gans in der Hand.|掂重量。
gewicht|w|Die hat ihr Gewicht.|Wendung · das Gewicht|Sie ist schwer.|夠份量。
keinesau|a|Mein Schwein ist auch keine Sau.|Wortspiel|Mein Schwein ist auch gut! (Die Sau = weibliches Schwein; hier: etwas Schlechtes)|我的豬也不差呀！俏皮話：Sau 是母豬，這裡指「差勁的貨色」。
indessen|a|indessen|Adverb, alt|hier: in dieser Zeit|這時候。
umsehen|w|sich umsehen|Verb · sieht sich um, sah sich um, hat sich umgesehen|in alle Richtungen sehen|四處張望。sah sich … um 是一組。
bedenklich|w|bedenklich|Adjektiv|so, als ob es ein Problem gibt|憂心忡忡、覺得不妙的樣子。
schuetteln|w|mit dem Kopf schütteln|Verb · schüttelt, schüttelte, hat geschüttelt|Der Kopf sagt „nein“.|搖頭。
nichtrichtig|w|Es ist nicht ganz richtig mit …|Wendung · mag = vielleicht|Mit dem Schwein stimmt etwas nicht.|（那頭豬）恐怕有點問題。mags = mag es。
eben_gerade|f|eben|Adverb|hier: gerade, vor kurzer Zeit|這裡是「剛剛」。
schulze|a|der Schulze, -n|Nomen, alt|der Chef vom Dorf|村長。
stall|w|der Stall, Ställe|Nomen|das Haus für die Tiere|畜舍、豬圈。
stehlen|w|stehlen|Verb · stiehlt, stahl, hat gestohlen|etwas nehmen, was mir nicht gehört|偷。ist gestohlen worden = 被偷了（被動）。
fuerchten|w|fürchten|Verb · fürchtet, fürchtete, hat gefürchtet|Angst haben; hier: etwas Schlechtes glauben|恐怕、擔心。habts = habt es。
ausschicken|w|ausschicken|Verb · schickt aus, schickte aus, hat ausgeschickt|Leute losschicken; sie sollen suchen|派人出去（找）。
erwischen|w|erwischen|Verb · erwischt, erwischte, hat erwischt|einen Dieb finden und festhalten|逮到。
geringste|w|das Geringste|Adjektiv · gering|das Kleinste, das Wenigste|最起碼、最輕的（懲罰）。
loch|f|das Loch, Löcher|Nomen|hier: das Gefängnis (finster = dunkel)|這裡指「黑牢」，不是普通的洞。
bang|a|jemandem wird bang|Wendung, alt · ward = wurde|Er bekommt Angst.|（他）害怕起來。
not|w|die Not, Nöte|Nomen|eine sehr schlimme Situation|困境、危難。
bescheid|w|Bescheid wissen|Wendung|etwas gut kennen|熟悉情況。hier herum = 這一帶。
aufsspiel|w|etwas aufs Spiel setzen|Wendung|etwas riskieren|冒險。年輕人裝作自己在冒險。
schuld|w|schuld sein|Wendung|Etwas Schlechtes passiert, weil ich es gemacht habe.|有責任、是（某人）的錯。
unglueck|w|das Unglück|Nomen|etwas sehr Schlechtes; ≠ Glück|不幸。
seil|w|das Seil, -e|Nomen|Damit bindet man etwas fest.|繩索。
seitenweg|w|der Seitenweg, -e|Nomen|ein kleiner Weg, nicht die große Straße|小路、岔路。
entledigt|a|seiner Sorgen entledigt|Wendung, alt · + Genitiv|ohne Sorgen, frei von Sorgen|擺脫了煩惱。
heimat|w|der Heimat zu|die Heimat · Dativ + zu|in Richtung nach Hause|朝著家鄉走。
ueberlegen|w|überlegen|Verb · überlegt, überlegte, hat überlegt|nachdenken|考慮。ichs = ich es。
vorteil|w|der Vorteil, -e|Nomen|etwas Gutes für mich|好處、優勢。
tausch|w|der Tausch|Nomen|→ tauschen|交換。
erstlich|a|erstlich|Adverb, alt|erstens|第一、首先。
hernach|a|hernach|Adverb, alt|danach|然後。
menge|w|die Menge, -n|Nomen|viel von etwas|大量。
traeufeln|w|herausträufeln|Verb · träufelt heraus, träufelte heraus, ist herausgeträufelt|langsam herauskommen, Tropfen für Tropfen|滴出來。
gaensefett|w|das Gänsefettbrot, -e|Nomen|Brot mit Fett von der Gans|塗鵝油的麵包。
vierteljahr|w|das Vierteljahr, -e|Nomen|drei Monate|三個月、一季。
feder|w|die Feder, -n|Nomen|Vögel haben Federn.|羽毛。
kissen|w|das Kopfkissen, –|Nomen|Darauf liegt der Kopf im Bett.|枕頭。
stopfen|w|stopfen (in + Akk.)|Verb · stopft, stopfte, hat gestopft|etwas fest hineindrücken|塞、填。
ungewiegt|a|ungewiegt|Adjektiv · wiegen|Ein Baby wiegt man in den Schlaf. Hans schläft auch ohne das ein.|不用人搖就（睡著）。這個 wiegen 是「搖（搖籃）」，不是「秤重」。
schleifer|w|der Scherenschleifer, –|Nomen|Er macht Scheren und Messer scharf.|磨剪刀的師傅。
karren|w|der Karren, –|Nomen|ein einfacher, kleiner Wagen|推車。
rad|w|das Rad, Räder|Nomen|hier: der runde Stein, der sich dreht|輪子（這裡是磨輪）。
schnurren|f|schnurren|Verb · schnurrt, schnurrte, hat geschnurrt|ein leises Geräusch machen: „rrrr“|輪子嗡嗡作響（貓的呼嚕聲也用這個字）。
singen|w|singen|Verb · singt, sang, hat gesungen|ein Lied mit der Stimme machen|唱歌。
schleifen|w|schleifen|Verb · schleift, schliff, hat geschliffen|scharf machen|磨利。
schere|w|die Schere, -n|Nomen|Damit schneidet man Papier.|剪刀。
drehen|w|drehen|Verb · dreht, drehte, hat gedreht|im Kreis bewegen|轉動。
maentelchen|a|sein Mäntelchen nach dem Wind hängen|Redewendung|immer das sagen und tun, was gerade gut für mich ist|見風轉舵、看情勢行事。
anreden|w|jemanden anreden|Verb · redet an, redete an, hat angeredet|mit jemandem zu sprechen beginnen|向（某人）搭話。redete … an 是一組。
wohlgehen|w|Euch geht's wohl.|Wendung|Ihnen geht es gut.|您過得真好。
lustig|w|lustig|Adjektiv|froh, mit guter Laune|快活的。
gueldenerboden|a|Das Handwerk hat einen goldenen Boden.|Sprichwort · gülden = golden|Mit einem Handwerk verdient man immer Geld.|諺語：有一技之長，不愁吃穿。das Handwerk = 手藝。
sooft|w|sooft|Konjunktion|jedes Mal, wenn|每當。
tasche|w|die Tasche, -n|Nomen|Teil von Hose oder Jacke|口袋。
greifen|w|in die Tasche greifen|Verb · greift, griff, hat gegriffen|die Hand in die Tasche stecken|伸手（進口袋）。
eintauschen|w|eintauschen (für / gegen)|Verb · tauscht ein, tauschte ein, hat eingetauscht|durch einen Tausch bekommen|換來。
kriegen|w|kriegen|Verb · kriegt, kriegte, hat gekriegt|bekommen|得到（口語）。
jederzeit|w|jederzeit|Adverb|immer|隨時、每次。
zuhelfenwissen|w|sich zu helfen wissen|Wendung|immer eine Lösung finden|懂得想辦法。
dahinbringen|w|es dahin bringen, dass …|Wendung|es schaffen, dass …|做到……的地步。ihrs = ihr es。
springenhoeren|w|das Geld in der Tasche springen hören|Wendung|viel Geld in der Tasche haben|聽到錢在口袋裡叮噹響。
glueckmachen|w|sein Glück machen|Wendung|reich und glücklich werden|飛黃騰達、得到幸福。
anfangen_tun|f|etwas anfangen|Wendung|hier: Wie soll ich das machen?|這裡是「著手、怎麼做」。
gehoeren|f|zu etwas gehören|Verb · gehört, gehörte, hat gehört|hier: Man braucht dafür …|這裡是「需要、必備」，不是「屬於」。
eigentlich|w|eigentlich|Adverb|genau gesagt|其實。
wetzstein|w|der Wetzstein, -e|Nomen|ein Stein; er macht Messer scharf|磨刀石。
findetsich|w|Das findet sich von selbst.|Wendung|Das kommt automatisch. Kein Problem!|其他的自然會有。
schadhaft|a|schadhaft|Adjektiv|ein bisschen kaputt|有點破損的。
weiternichts|w|weiter nichts als|Wendung|nur|只要……就好。
erden|a|auf Erden|Wendung, alt|auf der Welt|在世上。
sorgen|w|sorgen|Verb · sorgt, sorgte, hat gesorgt|hier: sich Sorgen machen|操心、煩惱。
hinreichen|w|jemandem etwas hinreichen|Verb · reicht hin, reichte hin, hat hingereicht|jemandem etwas geben|遞過去。reichte … hin 是一組。
empfang|w|in Empfang nehmen|Wendung|bekommen, annehmen|接過來、收下。
aufheben_hoch|f|aufheben|Verb · hebt auf, hob auf, hat aufgehoben|hier: vom Boden nehmen|這裡是「從地上撿起來」。同一段後面還有另一個意思！
gewoehnlich|w|gewöhnlich|Adjektiv|normal, nichts Besonderes|普通的。
feldstein|w|der Feldstein, -e|Nomen|ein Stein vom Feld; er kostet nichts|田野裡的石頭（到處都有，不值錢）。
tuechtig|a|tüchtig|Adjektiv|hier: groß und gut|這裡：很棒的、結實的。
schlagenlaesst|w|Darauf lässt es sich gut schlagen.|Wendung · sich lassen + Infinitiv|Darauf kann man gut schlagen.|很適合在上面敲打。sichs = sich es。
nagel|w|der Nagel, Nägel|Nomen|aus Metall; damit hängt man ein Bild auf|釘子。
klopfen|w|gerade klopfen|Verb · klopft, klopfte, hat geklopft|mit dem Hammer schlagen, bis es gerade ist|敲直。
aufheben_bewahren|f|aufheben|Verb · hebt auf, hob auf, hat aufgehoben|hier: behalten, nicht wegwerfen (ordentlich = gut)|這裡是「好好保管」。同一段前面的 hob … auf 是「撿起來」。
aufladen|w|aufladen|Verb · lädt auf, lud auf, hat aufgeladen|etwas Schweres auf den Rücken nehmen|扛起來。lud … auf 是一組。
vergnuegt|w|vergnügt|Adjektiv|froh|愉快的。
leuchten|w|leuchten|Verb · leuchtet, leuchtete, hat geleuchtet|Licht geben, wie eine Lampe|發亮。
glueckshaut|a|in einer Glückshaut geboren sein|Redewendung, alt|immer Glück haben|天生好運。古人相信帶著胎膜出生的孩子有福氣。
ausrufen|w|ausrufen|Verb · ruft aus, rief aus, hat ausgerufen|laut sagen|大聲喊出。
eintreffen|w|eintreffen|Verb · trifft ein, traf ein, ist eingetroffen|hier: Mein Wunsch wird wahr.|（願望）實現。
sonntagskind|w|das Sonntagskind, -er|Nomen|ein Mensch mit viel Glück (am Sonntag geboren)|幸運兒（據說星期天出生的孩子有福氣）。
tagesanbruch|w|der Tagesanbruch|Nomen|der frühe Morgen; die Sonne kommt|破曉、天亮。
beginnen|w|beginnen|Verb · beginnt, begann, hat begonnen|anfangen|開始。
plagen|w|plagen|Verb · plagt, plagte, hat geplagt|Es tut weh oder ist unangenehm.|折磨、使受苦。
hunger|w|der Hunger|Nomen|Man will essen.|飢餓。
vorrat|w|der Vorrat, Vorräte|Nomen|Essen für später|存糧。
aufeinmal|f|auf einmal|Adverb|hier: alles zusammen, nicht in Teilen|這裡是「一次全部」，不是「突然」。
erhandeln|a|erhandeln|Verb · erhandelt, erhandelte, hat erhandelt|durch einen Handel bekommen|交易得來的。
aufzehren|a|aufzehren|Verb · zehrt auf, zehrte auf, hat aufgezehrt|aufessen|吃光。
muehe|w|mit Mühe|Wendung · die Mühe|Es ist schwer für ihn.|吃力地。
augenblick|w|der Augenblick, -e|Nomen|der Moment|片刻。jeden Augenblick = 每走一下就。
erbaermlich|w|erbärmlich|Adjektiv|hier: sehr stark und schlimm|悽慘地、厲害地。
erwehren|a|sich eines Gedankens nicht erwehren können|Wendung, alt · + Genitiv|Man muss immer an etwas denken.|忍不住想。der Gedanke = 念頭。
schnecke|w|die Schnecke, -n|Nomen|ein sehr langsames Tier mit Haus|蝸牛。
brunnen|w|der (Feld-)Brunnen, –|Nomen|Dort holt man Wasser aus der Erde.|（田野裡的）水井。
schleichen|w|geschlichen kommen|Verb · schleicht, schlich, ist geschlichen|sehr langsam gehen|慢慢地挪過來。
ruhen|w|ruhen|Verb · ruht, ruhte, hat geruht|eine Pause machen|休息。
trunk|a|der Trunk|Nomen, alt|etwas zu trinken|飲料、一口水。
damit|f|damit|Konjunktion|hier: Das ist das Ziel. „Er will, dass …“|這裡是連接詞「以便、為了」，不是「用它」。
niedersetzen|w|sich niedersetzen|Verb · setzt sich nieder, setzte sich nieder, hat sich niedergesetzt|sich hinsetzen|坐下。
beschaedigen|w|beschädigen|Verb · beschädigt, beschädigte, hat beschädigt|ein bisschen kaputt machen|損壞。
bedaechtig|a|bedächtig|Adjektiv|langsam und vorsichtig|小心翼翼地。
rand|w|der Rand, Ränder|Nomen|der äußere Teil von etwas|邊緣。
buecken|w|sich bücken|Verb · bückt sich, bückte sich, hat sich gebückt|den Oberkörper nach unten bewegen|彎腰。
versehen|f|sich versehen|Verb · versieht sich, versah sich, hat sich versehen|einen kleinen Fehler machen, nicht aufpassen|一不小心、出了差錯。versah ers = versah er es。
anstossen|w|anstoßen|Verb · stößt an, stieß an, hat angestoßen|leicht gegen etwas kommen|碰到。stieß … an 是一組。
plumpsen|w|hinabplumpsen|Verb · im Text: plumpen (alt)|schwer nach unten fallen: „Plumps!“|撲通一聲掉下去。
tiefe|w|die Tiefe, -n|Nomen|→ tief; weit unten im Brunnen|深處。
versinken|w|versinken|Verb · versinkt, versank, ist versunken|im Wasser nach unten gehen|沉下去。
aufspringen|w|aufspringen|Verb · springt auf, sprang auf, ist aufgesprungen|schnell aufstehen|跳起來。sprang … auf 是一組。
knien|w|niederknien|Verb · kniet nieder, kniete nieder, ist / hat niedergekniet|auf die Knie gehen, z. B. in der Kirche|跪下。
traene|w|die Träne, -n|Nomen|Wasser aus den Augen, wenn man weint|眼淚。這裡是喜極而泣。
gnade|w|jemandem eine Gnade erweisen|Wendung · erweist, erwies, hat erwiesen|Gott tut etwas Gutes für Hans.|（上帝）賜予恩典。
art|w|die Art, -en|Nomen|hier: wie man etwas macht|方式。
ohnedass|w|ohne dass|Konjunktion|Etwas passiert nicht.|而不必、沒有……。
vorwurf|w|sich einen Vorwurf machen|Wendung · der Vorwurf|denken: „Das ist meine Schuld.“|責怪自己。
befreien|w|befreien (von + Dat.)|Verb · befreit, befreite, hat befreit|frei machen|解放、使擺脫。
einzige|w|das Einzige|Adjektiv · einzig|nur das, nichts anderes|唯一的（事物）。
hinderlich|w|hinderlich|Adjektiv|Es stört; es macht den Weg schwer.|礙事的、造成阻礙的。
leichtesherz|w|mit leichtem Herzen|Wendung|froh und ohne Sorgen|心情輕鬆地。leicht = 輕的，正好和前面的 schwer 相反。
last|w|die Last, -en|Nomen|etwas Schweres, das man trägt|重擔。可以是東西，也可以是心裡的負擔。
fort|w|fort|Adverb|weg, weiter|離開、向前。
daheim|w|daheim|Adverb|zu Hause|在家。
`,

  /* Schreibung: alt → heute (nur Rechtschreibung, keine anderen Wörter) */
  schreibung: {
    "gieng":"ging","gienge":"ginge","fieng":"fing","Thier":"Tier","daß":"dass","muß":"muss","mußt":"musst","mußte":"musste","müßt":"müsst",
    "laß":"lass","laßt":"lasst","läßt":"lässt","gewußt":"gewusst","wißt":"wisst","gewiß":"gewiss","geräth":"gerät","gerathet":"geratet",
    "Wirthshaus":"Wirtshaus","Ueber":"Über","vortheilhaft":"vorteilhaft","Vortheil":"Vorteil","Noth":"Not","Schuld sein":"schuld sein",
    "Scheerenschleifer":"Scherenschleifer","Scheere":"Schere","Vorrath":"Vorrat","Thränen":"Tränen",
    "Glücklicher Weise":"Glücklicherweise","euch zu Liebe":"euch zuliebe"
  }
};
