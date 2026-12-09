// Text from the kanji book, one entry per kanji. [漢字|かんじ] = word with furigana.
const KANJI_BOOK = {
"丈": {
"on": [
[
"ジョウ",
"joo"
]
],
"kun": [
[
"たけ",
"take"
]
],
"imi": "[身|み]のたけ。[強|つよ]いこと。[長|なが]さの[単位|たんい]。",
"words": [
{
"w": "[丈|たけ]",
"r": "take",
"e": "height"
},
{
"w": "[背丈|せたけ]",
"r": "setake",
"e": "height"
},
{
"w": "[袖丈|そでたけ]",
"r": "sodetake",
"e": "length of sleeve"
},
{
"w": "[丈夫|じょうぶ]",
"r": "joobu",
"e": "firm / substantial"
},
{
"w": "[頑丈|がんじょう]",
"r": "ganjoo",
"e": "tough / sturdy"
},
{
"w": "[気丈|きじょう]",
"r": "kijoo",
"e": "stout-hearted / brave"
}
],
"special": [
{
"w": "[大丈夫|だいじょうぶ]",
"r": "daijoobu",
"e": "safe / all right"
}
],
"sentences": [
{
"jp": "[田中|たなか]さんは[笑顔|えがお]で「[大丈夫|だいじょうぶ]ですよ。」と、[私|わたし]を[励|はげ]ましてくれました。",
"en": "Mr. Tanaka smiled and encouraged me by saying “it’s alright.”"
}
]
},
"互": {
"on": [
[
"ゴ",
"go"
]
],
"kun": [
[
"たが-い",
"taga-i"
]
],
"imi": "たがい。かわるがわる。",
"words": [
{
"w": "お[互|たが]い[様|さま]",
"r": "otagaisama",
"e": "the thanks is mutual"
},
{
"w": "[互|たが]い",
"r": "tagai",
"e": "mutually"
},
{
"w": "[互|たが]い[違|ちが]い",
"r": "tagaichigai",
"e": "alternate"
},
{
"w": "[互角|ごかく]",
"r": "gokaku",
"e": "equality"
},
{
"w": "[互換性|ごかんせい]",
"r": "gokansee",
"e": "compatibility"
},
{
"w": "[交互|こうご]",
"r": "koogo",
"e": "alternately"
},
{
"w": "[相互|そうご]",
"r": "soogo",
"e": "mutual / each other"
}
],
"special": [
{
"w": "お[互|たが]いに",
"r": "otagaini",
"e": "mutually / both"
}
],
"sentences": [
{
"jp": "[私|わたし]たちの[町|まち]を[汚|よご]さないように、お[互|たが]いに[気|き]を[付|つ]けましょう。",
"en": "Let’s both be careful not to make our town dirty."
}
]
},
"止": {
"on": [
[
"シ",
"shi"
]
],
"kun": [
[
"と-まる",
"to-maru"
],
[
"と-める",
"to-meru"
]
],
"imi": "とまる。やめる。ふるまい。",
"words": [
{
"w": "[止|と]まる",
"r": "tomaru",
"e": "stop"
},
{
"w": "[行|い]き[止|ど]まり",
"r": "ikidomari",
"e": "dead end"
},
{
"w": "[痛|いた]み[止|ど]め",
"r": "itamidome",
"e": "pain killer"
},
{
"w": "[歯止|はど]め",
"r": "hadome",
"e": "check / drag"
},
{
"w": "[引|ひ]き[止|と]める",
"r": "hikitomeru",
"e": "detain / hold"
},
{
"w": "[止血|しけつ]",
"r": "shiketsu",
"e": "stop bleeding"
},
{
"w": "[休止|きゅうし]",
"r": "kyuushi",
"e": "rest / dormancy"
},
{
"w": "[静止|せいし]",
"r": "seeshi",
"e": "rest / standstill"
},
{
"w": "[制止|せいし]",
"r": "seeshi",
"e": "stop / control"
},
{
"w": "[停止|ていし]",
"r": "teeshi",
"e": "stop"
},
{
"w": "[防止|ぼうし]",
"r": "booshi",
"e": "prevention / head off"
},
{
"w": "[波止場|はとば]",
"r": "hatoba",
"e": "wharf / landing stage",
"m": "★"
}
],
"special": [
{
"w": "[止|と]める",
"r": "tomeru",
"e": "end / stop"
}
],
"sentences": [
{
"jp": "ここに[車|くるま]を[止|と]めてはいけません。",
"en": "You cannot stop your car here."
}
]
},
"工": {
"on": [
[
"コウ",
"koo"
],
[
"ク",
"ku"
]
],
"kun": [],
"imi": "ものを[作|つく]る。しごと。ものを[作|つく]る[人|ひと]。",
"words": [
{
"w": "[工員|こういん]",
"r": "kooin",
"e": "workman"
},
{
"w": "[工業|こうぎょう]",
"r": "koogyoo",
"e": "industry"
},
{
"w": "[工芸|こうげい]",
"r": "koogee",
"e": "craft"
},
{
"w": "[工作|こうさく]",
"r": "koosaku",
"e": "machining / workmanship"
},
{
"w": "[工事|こうじ]",
"r": "kooji",
"e": "work / construction"
},
{
"w": "[工場|こうば]",
"r": "kooba",
"e": "plant / factory"
},
{
"w": "[人工|じんこう]",
"r": "jinkoo",
"e": "man-made / artificial"
},
{
"w": "[加工|かこう]",
"r": "kakoo",
"e": "processing / machining"
},
{
"w": "[細工|さいく]",
"r": "saiku",
"e": "craftsmanship"
},
{
"w": "[大工|だいく]",
"r": "daiku",
"e": "carpenter"
}
],
"special": [
{
"w": "[工場|こうじょう]",
"r": "koojoo",
"e": "plant / factory"
}
],
"sentences": [
{
"jp": "[午後|ごご]6[時|じ]から9[時|じ]まで[工場|こうじょう]でアルバイトしています。",
"en": "I work part time at a factory from 6 to 9 in the evening."
}
]
},
"正": {
"on": [
[
"セイ",
"see"
],
[
"ショウ",
"syoo"
]
],
"kun": [
[
"ただ-しい",
"tada-shii"
],
[
"ただ-す",
"tada-su"
],
[
"まさ",
"masa"
]
],
"imi": "ただしい。なおす。ほんとうの。",
"words": [
{
"w": "[正|ただ]しい",
"r": "tadashii",
"e": "correct"
},
{
"w": "[正|ただ]す",
"r": "tadasu",
"e": "correct / reform"
},
{
"w": "[正解|せいかい]",
"r": "seekai",
"e": "correct interpretation"
},
{
"w": "[正確|せいかく]",
"r": "seekaku",
"e": "precise"
},
{
"w": "[正規|せいき]",
"r": "seeki",
"e": "regular"
},
{
"w": "[正義|せいぎ]",
"r": "seegi",
"e": "justice"
},
{
"w": "[訂正|ていせい]",
"r": "teesee",
"e": "correction"
},
{
"w": "[正体|しょうたい]",
"r": "shootai",
"e": "real nature"
},
{
"w": "[正味|しょうみ]",
"r": "shoomi",
"e": "net / clear"
},
{
"w": "[正面|しょうめん]",
"r": "shoomen",
"e": "front"
}
],
"special": [
{
"w": "[正月|しょうがつ]",
"r": "shoogatsu",
"e": "first days New Year"
}
],
"sentences": [
{
"jp": "[正月|しょうがつ]は[何|なに]をしましたか。[日本人|にほんじん]の[友達|ともだち]の[家|いえ]でおせち[料理|りょうり]を[食|た]べました。",
"en": "What did you do for New Year? I ate Osechi food at my Japanese friend’s house."
}
]
},
"企": {
"on": [
[
"キ",
"ki"
]
],
"kun": [
[
"くわだ-てる",
"kuwada-teru"
]
],
"imi": "くわだてる。[計画|けいかく]する。",
"words": [
{
"w": "[企|くわだ]てる",
"r": "kuwadateru",
"e": "contemplate / propose"
},
{
"w": "[企業|きぎょう]",
"r": "kigyoo",
"e": "firm / company"
},
{
"w": "[企図|きと]",
"r": "kito",
"e": "attempt / intention"
}
],
"special": [
{
"w": "[企画|きかく]",
"r": "kikaku",
"e": "plan / scheme"
}
],
"sentences": [
{
"jp": "[会社|かいしゃ]の[運動会|うんどうかい]を[企画|きかく]したのは、[総務課|そうむか]の[山本|やまもと]さんだ。",
"en": "Company sports day was planned by Mr. Yamamoto of the general affairs section."
}
]
},
"片": {
"on": [
[
"ヘン",
"hen"
]
],
"kun": [
[
"かた",
"kata"
]
],
"imi": "[二|ふた]つあるうちの[一|ひと]つ。かたほう。かけら。わずか。",
"words": [
{
"w": "[片思|かたおも]い",
"r": "kataomoi",
"e": "one-sided love"
},
{
"w": "[片側|かたがわ]",
"r": "katagawa",
"e": "unilateral"
},
{
"w": "[片言|かたこと]",
"r": "katakoto",
"e": "broken language"
},
{
"w": "[片付|かたづ]ける",
"r": "katazukeru",
"e": "neaten / settle"
},
{
"w": "[片手|かたて]",
"r": "katate",
"e": "one-hand"
},
{
"w": "[片方|かたほう]",
"r": "katahoo",
"e": "one side"
},
{
"w": "[片道|かたみち]",
"r": "katamichi",
"e": "one way"
},
{
"w": "[片寄|かたよ]る",
"r": "katayoru",
"e": "biased"
},
{
"w": "[紙片|しへん]",
"r": "shihen",
"e": "piece of paper"
},
{
"w": "[破片|はへん]",
"r": "hahen",
"e": "debris"
}
],
"special": [
{
"w": "[断片|だんぺん]",
"r": "danpen",
"e": "fragment"
}
],
"sentences": [
{
"jp": "[断片的|だんぺんてき]にしか[知識|ちしき]がないため、[授業|じゅぎょう]についていけない。",
"en": "I only have fragmented knowledge of the matter, so I could not follow the lesson."
}
]
},
"干": {
"on": [
[
"カン",
"kan"
]
],
"kun": [
[
"ほ-す",
"ho-su"
],
[
"ひ-る",
"hi-ru"
]
],
"imi": "ほす。かわかす。かわく。かかわる。いくらか。",
"words": [
{
"w": "[干|ほ]し[草|くさ]",
"r": "hoshikusa",
"e": "hay"
},
{
"w": "[干|ほ]し[物|もの]",
"r": "hoshimono",
"e": "clothes for drying"
},
{
"w": "[梅干|うめぼ]し",
"r": "umeboshi",
"e": "pickled plum"
},
{
"w": "[干上|ひあ]がる",
"r": "hiagaru",
"e": "dry up"
},
{
"w": "[干潟|ひがた]",
"r": "higata",
"e": "dry beach"
},
{
"w": "[干物|ひもの]",
"r": "himono",
"e": "dried fish"
},
{
"w": "[潮干狩|しおひが]り",
"r": "shiohigari",
"e": "clam digging"
},
{
"w": "[干渉|かんしょう]",
"r": "kanshoo",
"e": "intervention"
},
{
"w": "[干潮|かんちょう]",
"r": "kanchoo",
"e": "low tide"
},
{
"w": "[若干|じゃっかん]",
"r": "jakkan",
"e": "a little"
}
],
"special": [
{
"w": "[干|ほ]す",
"r": "hosu",
"e": "dry up / air out"
}
],
"sentences": [
{
"jp": "[天気|てんき]がよい[日|ひ]は[布団|ふとん]を[干|ほ]すことにしている。",
"en": "On days that the weather is good, I air out my thick bed quilt."
}
]
},
"症": {
"on": [
[
"ショウ",
"shoo"
]
],
"kun": [],
"imi": "[病気|びょうき]の[性質|せいしつ]や[状態|じょうたい]。",
"words": [
{
"w": "[症候群|しょうこうぐん]",
"r": "shookoogun",
"e": "syndrome"
},
{
"w": "[炎症|えんしょう]",
"r": "enshoo",
"e": "inflammation"
},
{
"w": "[軽症|けいしょう]",
"r": "keeshoo",
"e": "mild"
},
{
"w": "[重症|じゅうしょう]",
"r": "juushoo",
"e": "severely ill"
},
{
"w": "[合併症|がっぺいしょう]",
"r": "gappeeshoo",
"e": "complicated"
},
{
"w": "[不眠症|ふみんしょう]",
"r": "fuminshoo",
"e": "vigilance"
}
],
"special": [
{
"w": "[症状|しょうじょう]",
"r": "shoojoo",
"e": "symptom"
}
],
"sentences": [
{
"jp": "[病院|びょういん]へ[行|い]き、[症状|しょうじょう]が[良|よ]くなってきた。",
"en": "I went to the hospital, and the symptoms have gotten better."
}
]
},
"斗": {
"on": [
[
"ト",
"to"
]
],
"kun": [],
"imi": "ます。ひしゃく。[酒|さけ]や[米|こめ]をはかる[単位|たんい]。1[斗|と]は[約|やく]18リットル。",
"words": [
{
"w": "[斗酒|としゅ]",
"r": "toshu",
"e": "kegs of sake"
},
{
"w": "[北斗七星|ほくとしちせい]",
"r": "hokutoshichisee",
"e": "Great Dipper / Big Dipper"
},
{
"w": "[漏斗|ろうと]",
"r": "rooto",
"e": "funnel"
}
],
"special": [],
"sentences": [],
"note": "picture was cut off: the rest of the words and the example sentence are missing"
},
"不": {
"on": [
[
"フ",
"fu"
],
[
"ブ",
"bu"
]
],
"kun": [],
"imi": "[打|う]ち[消|け]しの[助詞|じょし]。「〜でない」「〜しない」などの[否定|ひてい]をあらわす。",
"words": [
{
"w": "[不安|ふあん]",
"r": "fuan",
"e": "restless / anxiety"
},
{
"w": "[不吉|ふきつ]",
"r": "fukitsu",
"e": "unlucky"
},
{
"w": "[不規則|ふきそく]",
"r": "fukisoku",
"e": "irregularly"
},
{
"w": "[不賛成|ふさんせい]",
"r": "fusansee",
"e": "disapproval"
},
{
"w": "[不正|ふせい]",
"r": "fusee",
"e": "injustice / unfair"
},
{
"w": "[不足|ふそく]",
"r": "fusoku",
"e": "shortage"
},
{
"w": "[不平|ふへい]",
"r": "fuhee",
"e": "discontent"
},
{
"w": "[不明|ふめい]",
"r": "fumee",
"e": "uncertain"
},
{
"w": "[不利|ふり]",
"r": "furi",
"e": "disadvantage"
},
{
"w": "[不用心|ぶようじん]",
"r": "buyoojin",
"e": "carelessness"
}
],
"special": [
{
"w": "[不便|ふべん]",
"r": "fuben",
"e": "inconvenient"
}
],
"sentences": [
{
"jp": "[新|あたら]しいマンションはきれいですが、[交通|こうつう]がちょっと[不便|ふべん]です。",
"en": "The new apartment is beautiful, but transportation is inconvenient."
}
]
},
"生": {
"on": [
[
"セイ",
"see"
],
[
"ショウ",
"shoo"
]
],
"kun": [
[
"い-きる",
"i-kiru"
],
[
"い-かす",
"i-kasu"
],
[
"い-ける",
"i-keru"
],
[
"う-まれる",
"u-mareru"
],
[
"う-む",
"u-mu"
],
[
"お-う",
"o-u"
],
[
"は-える",
"ha-eru"
],
[
"は-やす",
"ha-yasu"
],
[
"き",
"ki"
],
[
"なま",
"nama"
]
],
"imi": "はえる。うむ。いのち。いきいきとしている。",
"words": [
{
"w": "[生|い]きる",
"r": "ikiru",
"e": "live"
},
{
"w": "[長生|ながい]き",
"r": "nagaiki",
"e": "longevity"
},
{
"w": "[生|う]まれる",
"r": "umareru",
"e": "be born"
},
{
"w": "[生|お]い[立|た]ち",
"r": "oitachi",
"e": "background"
},
{
"w": "[生野菜|なまやさい]",
"r": "namayasai",
"e": "raw vegetable"
},
{
"w": "[生活|せいかつ]",
"r": "seekatsu",
"e": "life / living"
},
{
"w": "[生産|せいさん]",
"r": "seesan",
"e": "production"
},
{
"w": "[生年月日|せいねんがっぴ]",
"r": "seenengappi",
"e": "date of birth"
},
{
"w": "[生物|せいぶつ]",
"r": "seebutsu",
"e": "creature / organism"
},
{
"w": "[一生|いっしょう]",
"r": "isshoo",
"e": "lifetime"
}
],
"special": [
{
"w": "[先生|せんせい]",
"r": "sensee",
"e": "teacher / instructor"
},
{
"w": "[学生|がくせい]",
"r": "gakusee",
"e": "student"
}
],
"sentences": [
{
"jp": "[教室|きょうしつ]に[先生|せんせい]と[学生|がくせい]がいます。",
"en": "There are students and teachers in the classroom."
}
]
},
"兼": {
"on": [
[
"ケン",
"ken"
]
],
"kun": [
[
"か-ねる",
"ka-neru"
]
],
"imi": "[二|ふた]つ[以上|いじょう]のものを[合|あ]わせもつ。かねる。",
"words": [
{
"w": "[気兼|きが]ね",
"r": "kigane",
"e": "constraint"
},
{
"w": "[兼業|けんぎょう]",
"r": "kengyoo",
"e": "side business"
},
{
"w": "[兼職|けんしょく]",
"r": "kenshoku",
"e": "pluralism / more than one job"
},
{
"w": "[兼任|けんにん]",
"r": "kennin",
"e": "plural offices"
},
{
"w": "[兼備|けんび]",
"r": "kenbi",
"e": "combination"
},
{
"w": "[兼務|けんむ]",
"r": "kenmu",
"e": "plural offices / another office"
},
{
"w": "[兼用|けんよう]",
"r": "ken-yoo",
"e": "double use"
}
],
"special": [
{
"w": "[兼|か]ねる",
"r": "kaneru",
"e": "combine"
}
],
"sentences": [
{
"jp": "[部屋|へや]が[狭|せま]いので、[居間|いま]とキッチンを[兼|か]ねている。",
"en": "The room is small, so the kitchen and living room are combined."
}
]
},
"廉": {
"on": [
[
"レン",
"ren"
]
],
"kun": [],
"imi": "いさぎよい。[欲|よく]がない。[値段|ねだん]がやすい。",
"words": [
{
"w": "[廉潔|れんけつ]",
"r": "renketsu",
"e": "honest"
},
{
"w": "[廉売|れんばい]",
"r": "renbai",
"e": "bargain sale"
},
{
"w": "[清廉|せいれん]",
"r": "seeren",
"e": "upright / honest"
},
{
"w": "[低廉|ていれん]",
"r": "teeren",
"e": "inexpensive / cheap"
},
{
"w": "[破廉恥|はれんち]",
"r": "harenchi",
"e": "brazen / insolent"
}
],
"special": [
{
"w": "[廉価|れんか]",
"r": "renka",
"e": "inexpensive / cheap"
}
],
"sentences": [
{
"jp": "このパソコンは[製造|せいぞう]コストを[下|さ]げた[廉価商品|れんかしょうひん]です。",
"en": "Production costs on this computer have been lowered so this is an inexpensive product."
}
]
},
"事": {
"on": [
[
"ジ",
"ji"
],
[
"ズ",
"zu"
]
],
"kun": [
[
"こと",
"koto"
]
],
"imi": "しごと。できごと。つかえる。",
"words": [
{
"w": "[仕事|しごと]",
"r": "shigoto",
"e": "work / business"
},
{
"w": "[物事|ものごと]",
"r": "monogoto",
"e": "matter"
},
{
"w": "[出来事|できごと]",
"r": "dekigoto",
"e": "happening"
},
{
"w": "[事業|じぎょう]",
"r": "jigyoo",
"e": "project / business"
},
{
"w": "[事件|じけん]",
"r": "jiken",
"e": "accident / case"
},
{
"w": "[家事|かじ]",
"r": "kaji",
"e": "domestic chores"
},
{
"w": "[大事|だいじ]",
"r": "daiji",
"e": "important"
},
{
"w": "[無事|ぶじ]",
"r": "buji",
"e": "secure / safe"
},
{
"w": "[好事家|こうずか]",
"r": "koozuka",
"e": "dilettante / person of unusual taste"
}
],
"special": [
{
"w": "[返事|へんじ]",
"r": "henji",
"e": "response"
}
],
"sentences": [
{
"jp": "[出席|しゅっせき]をとります。[名前|なまえ]を[呼|よ]ばれたら、[返事|へんじ]をしてください。",
"en": "I will take attendance. When I call your name, please respond."
}
]
},
"冊": {
"on": [
[
"サツ",
"satsu"
],
[
"サク",
"saku"
]
],
"kun": [],
"imi": "[字|じ]や[絵|え]をかいてとじた[書物|しょもつ]。[書物|しょもつ]を[数|かぞ]えることば。",
"words": [
{
"w": "[冊子|さっし]",
"r": "sasshi",
"e": "booklet"
},
{
"w": "[冊数|さっすう]",
"r": "sassuu",
"e": "number of books"
},
{
"w": "1[冊|さつ]",
"r": "issatsu",
"e": "one copy"
},
{
"w": "[小冊子|しょうさっし]",
"r": "shoosasshi",
"e": "booklet"
},
{
"w": "[短冊|たんざく]",
"r": "tanzaku",
"e": "strip of paper"
}
],
"special": [
{
"w": "[別冊|べっさつ]",
"r": "bessatsu",
"e": "separate volume / extra issue"
}
],
"sentences": [
{
"jp": "この[教科書|きょうかしょ]には、[本冊|ほんさつ]のほかに[別冊|べっさつ]もある。",
"en": "This textbook comes with the magazine itself and also another separate volume."
}
]
},
"皿": {
"on": [],
"kun": [
[
"さら",
"sara"
]
],
"imi": "さら。[食|た]べ[物|もの]などをもる、[浅|あさ]くて[平|ひら]たいうつわ。",
"words": [
{
"w": "[皿|さら]",
"r": "sara",
"e": "dish"
},
{
"w": "[絵皿|えざら]",
"r": "ezara",
"e": "palette"
},
{
"w": "[小皿|こざら]",
"r": "kozara",
"e": "small plate"
},
{
"w": "[灰皿|はいざら]",
"r": "haizara",
"e": "ashtray"
}
],
"special": [
{
"w": "[大皿|おおざら]",
"r": "oozara",
"e": "big dish / platter"
}
],
"sentences": [
{
"jp": "[刺身|さしみ]を[大皿|おおざら]に[盛|も]り[付|つ]け、パーティーを[華|はな]やかに[彩|いろど]る。",
"en": "By presenting sliced raw fish on a platter, it makes a party colorful and splendid."
}
]
}
};
