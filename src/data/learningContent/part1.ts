import type { ArticleUnderstanding, PhoneticsEntry } from "../learningContentTypes";

export const understanding1: Record<string, ArticleUnderstanding> = {
  "art_bx1_01": {
    gist: "秋天一个人站在橘子洲头，看湘江北去，满山红叶，江水碧透，百舸争流，鹰飞鱼游，忍不住发问：这片天地的盛衰到底由谁主宰。下片回想当年和一群同学在此同游，那时大家正当少年，气盛才高，敢于评论国事、看轻权贵，末尾想起在江心击水、浪头挡住飞舟的情景。整首词一景一忆，写的是一批年轻人的抱负和豪气。",
    paragraphGists: [
      "写眼前秋景：独自立在寒秋的橘子洲头，看到万山红遍、漫江碧透、鹰击长空、鱼翔浅底，万物都在霜天里争自由，于是抬头追问苍茫大地谁主沉浮。",
      "转到回忆：当年带着一群同伴来这里游历，那时同学少年、风华正茂、书生意气，指点江山、激扬文字，把当年的万户侯视如粪土；结尾问一句还记得吗，当年在江心游泳，浪头几乎挡住了飞舟。"
    ],
    paragraphNotes: [
      [
        { category: "词类活用", label: "名词作状语", quote: "湘江北去", explanation: "“北”是名词作状语，意思是“向北”，翻译为“湘江向北流去”。" }
      ],
      [
        { category: "词类活用", label: "意动用法", quote: "粪土当年万户侯", explanation: "“粪土”是名词用作意动，意思是“把……看作粪土”，表现对权贵的蔑视。" },
        { category: "文化常识", label: "爵位", quote: "万户侯", explanation: "汉代封侯食邑万户叫万户侯，这里泛指高官显贵、大军阀。" }
      ]
    ]
  },
  "art_bx1_02": {
    gist: "一群妇女在田野里采车前草，一边采一边唱，反复唱“采呀采呀”。从动手采下、拾起来，到成把捋下，再到用衣襟兜满带回家。全诗只换了几个动词，却把劳动的步骤和轻快的情绪都唱了出来。",
    paragraphGists: [
      "开头唱采摘：采呀采呀采芣苢，先动手把它采下来，采到了手里。",
      "动作接着往前推：一颗一颗拾起来，再顺着茎成把地抹取下来。",
      "最后是装：用衣襟兜着，再把衣襟掖进腰带里，满满当当地带回家。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "薄言采之", explanation: "“薄”“言”在这里都是没有实义的发语词和语助词，不像现代汉语里指“厚薄”或“说话”，不用译出。" }
      ],
      [],
      []
    ]
  },
  "art_bx1_03": {
    gist: "一家人冒雨抢插秧苗：丈夫抛秧，妻子接住，小儿子背着秧苗，大儿子往田里插。他们把斗笠当头盔、蓑衣当铠甲，雨水从头淋到肩胛。喊他们吃早饭歇一会儿，他们低头拔秧根本没听见。写的是农忙时节一家老小拼命干活的样子。",
    paragraphGists: [
      "全诗一段，先是四口人分工抛、接、背、插的忙碌画面，再把斗笠蓑衣比作头盔铠甲，说雨中劳作像打仗一样；末句写家人喊他们吃早饭歇一歇，他们低头拔秧全不理会，反衬出抢种的紧张。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "方言词", quote: "唤渠朝餐歇半霎", explanation: "“渠”在宋代口语和吴语中是第三人称代词“他（们）”，不像现代常指“水渠”；这里指家人喊农人们歇会儿吃早饭。" }
      ]
    ]
  },
  "art_bx1_04": {
    gist: "曹操在宴席上对着酒唱歌，感叹人生短促、愁思难消，只有酒能暂时解忧。他一遍遍念叨对贤才的渴求，像思念心上人一样惦记着有才能的人来投奔。最后拿周公吐哺自比，说自己愿意礼贤下士，让天下人心归附。骨子里是求贤若渴、想成就大业的心情。",
    paragraphGists: [
      "对酒高歌，感叹人生像朝露一样短暂，过去的时光太多，慷慨之中忧思难忘，问什么能解忧，答案只有酒。",
      "借《诗经》成句写思贤：青青子衿、悠悠我心，是因为惦记贤才才沉吟至今；接着想象贤才到来时鼓瑟吹笙的热闹场面。",
      "明月高悬却摘不到，忧思从心里涌出，断不了；又想到客人远道而来、久别重逢设宴叙旧，越发显出对人才的情意。",
      "月明星稀、乌鹊绕树找不到可栖的枝，比喻贤才无处投奔；结尾以山不厌高、海不厌深、周公吐哺收束，表明广纳贤才、天下归心的志向。"
    ],
    paragraphNotes: [
      [
        { category: "特殊句式", label: "宾语前置", quote: "何以解忧", explanation: "疑问代词“何”作介词“以”的宾语，前置到“以”前面，正常语序是“以何解忧”，译为“用什么来排解忧愁”。" },
        { category: "文化常识", label: "借代", quote: "唯有杜康", explanation: "杜康是传说中最先造酒的人，古诗文中常用来直接代指酒。" }
      ],
      [
        { category: "文化常识", label: "服饰代称", quote: "青青子衿", explanation: "“子衿”是周代读书人穿的青色衣领服装，这里用来代指有才能的读书人、贤才。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "枉用相存", explanation: "“存”在古汉语中常指“问候、探望”，不同于现代的“存在、保存”；整句指客人屈驾远来探望我。" }
      ],
      [
        { category: "词类活用", label: "名词作状语", quote: "乌鹊南飞", explanation: "“南”是名词作状语，意思是“向南”，译为“乌鹊向南飞去”。" },
        { category: "文化常识", label: "历史典故", quote: "周公吐哺", explanation: "周公吃饭时听说贤士求见，常常吐出嘴里的食物急忙去接待，后用来比喻礼贤下士、求贤若渴。" }
      ]
    ]
  },
  "art_bx1_05": {
    gist: "陶渊明说自己从小就不合世俗，本性爱山水，却误入官场一待很多年。像笼中鸟思念旧林、池中鱼思念故渊一样，他终于回乡下开荒种地。接着一路细写住处和周围的景象：几亩宅地、八九间草屋、榆柳桃李、远处村落炊烟、深巷狗叫鸡鸣。最后一句“复得返自然”，把从官场脱身的轻松全说出来了。",
    paragraphGists: [
      "先交代本性：年轻时就没有迎合世俗的性情，天生爱山林，误落仕途这张网，一别就是很多年。",
      "用羁鸟恋旧林、池鱼思故渊作比写思归之心，然后落到行动：到南野开荒，安守本分回到田园。",
      "写田园居所：宅地十来亩，草屋八九间，榆柳遮着后檐，桃李排列在堂前。",
      "视线由近到远：远处村落隐隐约约，炊烟轻柔，深巷里狗叫，桑树顶上鸡鸣，一片安静的人间烟火。",
      "收尾写心境：庭院没有杂事打扰，空屋里有的是闲工夫；想起从前困在樊笼里的日子，庆幸自己终于回到自然。"
    ],
    paragraphNotes: [
      [],
      [],
      [],
      [
        { category: "特殊句式", label: "状语后置", quote: "狗吠深巷中", explanation: "介词短语“（于）深巷中”放在动词“吠”后面，省略了介词“于”，正常语序是“狗于深巷中吠”。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "虚室有余闲", explanation: "“虚室”在古文中指静室、空阔安静的屋子，不是现代“虚幻的房间”。" }
      ]
    ]
  },
  "art_bx1_06": {
    gist: "李白听人说天姥山高峻，动了游兴，梦里一夜飞过镜湖、登上高入青云的山路，看见海上日出、听到天鸡。梦境越走越奇：熊咆龙吟、云雨变幻、雷电劈开石门，洞天里仙人成群降临。忽然惊醒，只剩枕席，于是他感叹人间行乐也像一场梦，最后直说：不愿低头弯腰侍奉权贵，只想去名山访道。",
    paragraphGists: [
      "起笔用瀛洲难求反衬天姥可睹：越人说的天姥山高得连天，气势压过五岳、盖过赤城，天台山在它面前都要向东南倾倒。",
      "因这传说入梦：一夜飞过镜湖，月色送我到剡溪，谢灵运的旧住处还在，渌水荡漾、猿声清亮；穿上谢公屐登上青云梯，半山腰看见海上日出，听见天鸡鸣叫。",
      "梦境深处：山路千回百转，迷花倚石之间天色忽暗；熊咆龙吟震动岩泉山林，云要下雨、水起烟雾；雷电劈开石门，洞天中日月照耀金银台，仙人以霓为衣、以风为马纷纷而下；忽然心惊梦醒，只剩枕席，梦里的烟霞全没了。",
      "醒后议论：人间行乐也像这场梦，古来万事都随东流水；与友人告别，说要把白鹿放在青崖间，想走就骑去访名山；最后一句直抒胸臆——怎能低头哈腰侍奉权贵，让自己高兴不起来。"
    ],
    paragraphNotes: [
      [
        { category: "文化常识", label: "名山", quote: "势拔五岳掩赤城", explanation: "“五岳”指东岳泰山、西岳华山、南岳衡山、北岳恒山、中岳嵩山，古代视为天下名山之首。" },
        { category: "词类活用", label: "名词作状语", quote: "对此欲倒东南倾", explanation: "“东南”是方位名词作状语，意思是“向东南方”，译为“对着天姥山好像要向东南方倾倒”。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "脚著谢公屐", explanation: "“著”在古汉语中作动词指“穿、戴”，读 zhuó；“谢公屐”是谢灵运特制的上下山木屐。" }
      ],
      [
        { category: "词类活用", label: "使动用法", quote: "栗深林兮惊层巅", explanation: "“栗”和“惊”都是使动用法，分别是“使……战栗”“使……震惊”，译为“使深林战栗、使层巅震惊”。" },
        { category: "词类活用", label: "名词作动词", quote: "云青青兮欲雨", explanation: "“雨”是名词用作动词，“下雨”，整句译为“云层黑沉沉的快要下雨了”。" },
        { category: "词类活用", label: "使动用法", quote: "虎鼓瑟兮鸾回车", explanation: "“回”是使动用法，“使……回转、掉转方向”，译为“老虎弹瑟，鸾鸟拉着车回转”。" }
      ],
      [
        { category: "词类活用", label: "名词作状语", quote: "古来万事东流水", explanation: "“东”是名词作状语，“向东”，译为“像水一样向东流去”。" },
        { category: "古今异义", label: "古今异义", quote: "使我不得开心颜", explanation: "“开心颜”在这里是“舒展胸怀、露出笑脸”，不是现代的形容词“开心”。" }
      ]
    ]
  },
  "art_bx1_07": {
    gist: "杜甫重阳登高，前两联写景：风急天高、猿声哀切、鸟儿盘旋，无边落木萧萧而下，长江滚滚奔来，气象苍凉又阔大。后两联写自己：常年漂泊在外、年老多病独自登台，时局艰难让白发越来越多，穷困中刚把浊酒也停了。八句都对仗，写尽身世之悲。",
    paragraphGists: [
      "首联写眼前：风急天高，猿声凄哀，水清沙白，鸟儿盘旋着不肯落下。",
      "颔联把视野放大：无边的落叶萧萧而下，不尽的长江滚滚奔来，壮阔中透出萧瑟。",
      "颈联转写自身：万里漂泊、悲秋作客，一生多病，如今一个人登上高台。",
      "尾联收束：时局艰难、心中苦恨，两鬓白得像浓霜；穷困潦倒中刚刚停了那杯浊酒，连借酒消愁都不行了。"
    ],
    paragraphNotes: [
      [],
      [
        { category: "古今异义", label: "古今异义", quote: "无边落木萧萧下", explanation: "“落木”在古诗中指落叶（树叶），不是现代汉语里“倒下的木头”。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "百年多病独登台", explanation: "“百年”在这里不是指一百年，而是借指人的晚年、暮年。" }
      ],
      [
        { category: "词类活用", label: "使动用法", quote: "艰难苦恨繁霜鬓", explanation: "“繁”是形容词用作使动，意思是“使……增多”，整句说时局艰难让人心里极其遗憾，白发也增多了。" }
      ]
    ]
  },
  "art_bx1_08": {
    gist: "白居易在浔阳江头送客，听见邻船传来琵琶声，请出弹琵琶的女子。她弹得极好，一曲里既有急雨般的激昂，也有私语般的低回，听得满船人不敢出声。女子随后自述身世：原是京城名妓，年老色衰嫁给商人，商人重利远行，她独守空船。诗人想到自己被贬的处境，说出“同是天涯沦落人”，请她再弹一曲，最后满座落泪，他的青衫都湿透了。",
    paragraphGists: [
      "秋夜浔阳江头送客，枫叶荻花在风里瑟瑟作响；主客下马、上船，举杯却无音乐，醉也醉不畅快，分别在即，只见茫茫江心浸着一轮月影。",
      "忽然听见江面传来琵琶声，主人忘了回去、客人不肯开船；循声相问，移船靠近、添酒点灯重新开宴，千呼万唤那人才出来，还抱着琵琶遮住半张脸。接着细写弹奏：转轴拨弦、低眉信手，从《霓裳》《六幺》到大珠小珠落玉盘，从莺语泉流到无声胜有声，再到银瓶乍破、铁骑突出，最后一划如裂帛，四弦齐响后满船寂静，只见江心秋月。",
      "女子放下拨子、整顿衣裳，自述身世：本是京城女子，十三岁学成琵琶，名列教坊第一部，弹罢能让名师叹服，妆成常被同行嫉妒，五陵少年争着送缠头；年复一年地欢笑，弟弟从军、阿姨去世，容颜渐老，门前冷落，只好嫁给商人；商人重利轻别，上月买茶去了，她独守空船，夜深梦见少年旧事，哭醒后脂粉和泪水纵横。",
      "诗人先听琵琶已叹息，再听这番话更增感慨，说出“同是天涯沦落人，相逢何必曾相识”；接着讲自己去年辞别京城、贬居浔阳，地方偏僻没有音乐，住近湓江低湿，黄芦苦竹绕宅而生，早晚只听见杜鹃啼血、猿猴哀鸣，春江花朝、秋月之夜只能独自喝酒，山歌村笛也嘈杂难听；今夜听她弹奏如闻仙乐，请她再坐一会儿弹一曲，他要为她写一首《琵琶行》。",
      "女子被这话触动，站了很久，回座紧弦，曲调转急，凄切得不像刚才的声音，满座再听都掩面哭泣；问谁哭得最厉害，江州司马的青衫已经湿透。"
    ],
    paragraphNotes: [
      [
        { category: "文化常识", label: "乐器代称", quote: "举酒欲饮无管弦", explanation: "“管”指竹制吹奏乐器，“弦”指丝弦乐器，合起来“管弦”代指音乐。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "铁骑突出刀枪鸣", explanation: "“突出”在古文中是“突然冲出”，不同于现代的“显眼、超出一般”。" }
      ],
      [
        { category: "文化常识", label: "官署", quote: "名属教坊第一部", explanation: "“教坊”是唐代管理宫廷音乐和艺人训练的官署，第一部是其中技艺最高的部门。" },
        { category: "古今异义", label: "古今异义", quote: "老大嫁作商人妇", explanation: "“老大”在古汉语中指“年纪大了”，不是现代说的“排行第一或首领”。" }
      ],
      [
        { category: "文化常识", label: "文体", quote: "为君翻作《琵琶行》", explanation: "“行”是古代诗歌的一种体裁（乐府歌行体），篇幅较长、句式灵活、重在叙事抒情。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "凄凄不似向前声", explanation: "“向前”在古文中指“刚才、先前”，不同于现代的方位词“朝前”。" },
        { category: "文化常识", label: "官服制度", quote: "江州司马青衫湿", explanation: "唐代官服按品级分色，八、九品低级官员穿青色衣服，白居易当时被贬为江州司马，故称“青衫”。" }
      ]
    ]
  },
  "art_bx1_09": {
    gist: "苏轼站在赤壁边上，看大江东去、乱石穿空、惊涛拍岸，想起三国时周瑜在这里大破曹军。下片想象周瑜当年的英姿：小乔初嫁，羽扇纶巾，谈笑之间敌船灰飞烟灭。回头对照自己早生白发、功业无成，最后用“人生如梦，一尊还酹江月”把自己劝开。",
    paragraphGists: [
      "上片写景怀古：大江东去，浪涛淘尽千古风流人物；故垒西边，人们说就是周瑜破曹的赤壁；乱石穿空、惊涛拍岸、卷起千堆雪，江山如画，一时涌现多少豪杰。",
      "下片先想周瑜：遥想公瑾当年，小乔刚嫁给他，雄姿英发，手摇羽扇、头戴纶巾，谈笑之间敌人的战船就灰飞烟灭；再转回自己，神游故国，多情的人该笑我早生白发；最后说人生如梦，还是举杯把酒洒向江上的明月。"
    ],
    paragraphNotes: [
      [
        { category: "词类活用", label: "名词作状语", quote: "大江东去", explanation: "“东”是方位名词作状语，“向东”，译为“长江向东流去”。" }
      ],
      [
        { category: "特殊句式", label: "倒装句", quote: "故国神游，多情应笑我，早生华发", explanation: "正常语序应为“神游故国，应笑我多情，早生华发”，为了押韵和词律把宾语和主谓成分作了倒装。" }
      ]
    ]
  },
  "art_bx1_10": {
    gist: "辛弃疾登上京口北固亭，想起孙权、刘裕这些曾在京口建功的英雄，感叹他们的风流已被雨打风吹去。下片用宋文帝元嘉年间草率北伐、惨败北顾的教训警告当权者，又回忆四十三年前扬州一带的烽火，看到佛狸祠下百姓照旧祭祀，忧心人们已经忘了国耻，最后以廉颇自比，问朝廷还肯不肯用自己。",
    paragraphGists: [
      "上片怀古：千古江山依旧，却再也找不到孙权那样的英雄；当年的舞榭歌台、风流人物都被雨打风吹而去；斜阳草树、寻常巷陌，人们说刘裕曾在这里住过；想当年他金戈铁马，气吞万里如虎。",
      "下片借古讽今：元嘉年间草率出兵，想学霍去病封狼居胥，结果只落得仓皇北顾；四十三年过去，向北望去还记得扬州路上的烽火；不忍回头，佛狸祠下已是一片神鸦社鼓的祭祀景象；最后借廉颇的典故发问：还有谁来问一句，廉颇老了，还能不能吃饭？"
    ],
    paragraphNotes: [
      [
        { category: "特殊句式", label: "倒装句", quote: "英雄无觅孙仲谋处", explanation: "正常语序是“无处觅孙仲谋这样的英雄”，把“英雄”提到句首强调，是诗词中常见的倒装语序。" }
      ],
      [
        { category: "文化常识", label: "年号", quote: "元嘉草草", explanation: "“元嘉”是南朝宋文帝刘义隆的年号；元嘉二十七年宋文帝草率北伐失败，这里用来借古讽今。" },
        { category: "文化常识", label: "历史典故", quote: "封狼居胥", explanation: "西汉霍去病追击匈奴到狼居胥山筑坛祭天，后世常用来指建立显赫战功。" }
      ]
    ]
  },
  "art_bx1_11": {
    gist: "李清照晚年写愁的名篇。开头十四个叠字写心神不定、四处寻找却什么也找不到的空落。接着写天气乍暖还寒、几杯淡酒挡不住晚来的急风、大雁飞过还是旧时相识，样样都勾起伤心。下片写满地黄花没人来采、独自守着窗子熬到天黑、梧桐叶上细雨滴到黄昏，最后说这种光景，一个“愁”字根本说不完。",
    paragraphGists: [
      "开头用一连串叠字写恍惚凄清的心境；天气忽暖忽寒最难调养，三杯两盏淡酒挡不住傍晚的急风；大雁飞过，正是旧时相识，更添伤心。",
      "满地黄花堆积，人已憔悴到极点，如今还有谁来摘；守着窗子一个人怎么熬到天黑；梧桐叶上又下起细雨，到黄昏点点滴滴；这样的光景，一个愁字怎么说得尽。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "最难将息", explanation: "“将息”在宋代词中指“调养、休息”，不同于现代汉语的“将要停止”。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "这次第", explanation: "“次第”在宋代口语和诗词中指“光景、情形”，不同于现代的“次序、顺序”。" }
      ]
    ]
  },
  "art_bx1_12": {
    gist: "荀子讲学习不能停。他先说学习能改变人，就像青出于蓝、冰寒于水，木料经矫正能变直；再说要善于借助外物，登高招手、顺风呼喊、乘车乘船都能事半功倍；最后讲积累和坚持，积土成山、积水成渊，不积跬步无以至千里，锲而不舍金石可镂，用心专一才见成效。",
    paragraphGists: [
      "开门见山提出中心论点：学习不可以停止。",
      "用青出于蓝、冰寒于水、木輮为轮三个比喻说明学习能改造人，再归结到君子博学并且每天反省自己，就能心智明达、行为少犯错。",
      "用自己的体会作比：整天空想不如片刻学习，踮脚远望不如登高看得广；登高招手、顺风呼喊、乘车骑马、乘船渡河，靠的都是借助外物；所以君子天资并无特异，只是善于借助外物。",
      "讲积累与坚持：积土成山、积水成渊、积善成德；不积跬步走不到千里，不积小流成不了江海；骏马一跳不过十步，劣马拉车十天也能走远，功夫就在不放弃；蚯蚓用心专一，所以上吃泥土下饮泉水，螃蟹心浮气躁，连安身的地方都没有。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "学不可以已", explanation: "“已”在古文中常作动词“停止”，不同于现代常见的“已经”。" }
      ],
      [
        { category: "特殊句式", label: "状语后置", quote: "取之于蓝，而青于蓝", explanation: "介词结构“于蓝”放在动词“取”和形容词“青”后面，分别表示“从靛青里提取”和“比靛青更青”。" },
        { category: "特殊句式", label: "判断句", quote: "輮使之然也", explanation: "句末用“也”字收束，表示判断，译为“这是火烤使它变成这样的”。" },
        { category: "词类活用", label: "名词作状语", quote: "君子博学而日参省乎己", explanation: "“日”是名词作状语，“每天”，译为“君子广博学习并且每天检查反省自己”。" }
      ],
      [
        { category: "古今异义", label: "古今异义", quote: "非能水也，而绝江河", explanation: "“水”这里名词用作动词“游泳”；“绝”指“横渡”，不同于现代的“断绝”。" },
        { category: "特殊句式", label: "判断句", quote: "善假于物也", explanation: "句末用“也”字表示判断，说明君子的本性并无特别之处，只是善于借助外物罢了。" }
      ],
      [
        { category: "词类活用", label: "名词作状语", quote: "上食埃土，下饮黄泉", explanation: "“上”和“下”都是方位名词作状语，分别译为“向上”“向下”。" },
        { category: "特殊句式", label: "定语后置", quote: "蚓无爪牙之利，筋骨之强", explanation: "中心词“爪牙”“筋骨”放在前面，修饰语“利”“强”放在后面，用“之”连接，正常语序是“利爪牙、强筋骨”。" },
        { category: "古今异义", label: "古今异义", quote: "蟹六跪而二螯", explanation: "“跪”在这里指螃蟹的脚（蟹腿），不同于现代的动词“下跪”。" }
      ]
    ]
  },
  "art_bx1_13": {
    gist: "韩愈针对当时士大夫耻于从师的风气，讲从师的必要。他说老师是传道、授业、解惑的人，有道的地方就有老师，不该看年龄大小和地位高低。第二段批评今人反而不如古人和巫医乐师百工，第三段举孔子无常师为例，说明弟子不必不如师、师不必贤于弟子。",
    paragraphGists: [
      "正面立论：古代求学的人一定有老师；老师是传道受业解惑的；人不可能生下来就懂，有疑惑不从师就永远解不开；因此不论地位贵贱、年龄长少，道在哪里，老师就在哪里。",
      "批评现实：师道失传已经很久，古代圣人尚且从师，今人却以从师为耻，所以圣者更圣、愚者更愚；爱孩子懂得择师，自己却耻于从师，这是学了小的丢了大的；巫医乐师百工不以相互学习为耻，士大夫反而聚在一起嘲笑，见识竟还不如他们。",
      "举例论证：圣人没有固定的老师，孔子曾向郯子、苌弘、师襄、老聃学习，这几人的贤能都不如孔子，可见弟子不一定不如老师，老师也不一定比弟子贤能，只是闻道有先后、术业有专攻，如此而已。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "古之学者必有师", explanation: "“学者”在古文中指“求学的人”，不同于现代专门从事学术研究的人。" },
        { category: "特殊句式", label: "判断句", quote: "师者，所以传道受业解惑也", explanation: "“……者，……也”是典型判断句，“所以”表示“用来……的（人）”，译为“老师，是用来传授道理、教授学业、解答疑难的人”。" },
        { category: "词类活用", label: "意动用法", quote: "吾从而师之", explanation: "“师”是名词的意动用法，意思是“把……当作老师”，译为“我跟从他并把他当作老师”。" }
      ],
      [
        { category: "词类活用", label: "意动用法", quote: "而耻学于师", explanation: "“耻”是形容词的意动用法，“以……为羞耻”，译为“却把向老师学习当作羞耻”。" },
        { category: "古今异义", label: "古今异义", quote: "小学而大遗", explanation: "“小学”在这里指“小的方面（句读）要学习”，是“小”和“学”两个词，不同于现代指初级学校。" },
        { category: "特殊句式", label: "宾语前置", quote: "句读之不知，惑之不解", explanation: "用“之”把宾语“句读”“惑”提到动词“不知”“不解”前面，正常语序是“不知句读，不解惑”。" }
      ],
      [
        { category: "特殊句式", label: "状语后置", quote: "师不必贤于弟子", explanation: "介词结构“于弟子”放在形容词“贤”后面作状语，译为“老师不一定比弟子贤能”。" }
      ]
    ]
  },
  "art_bx1_14": {
    gist: "苏轼和客人在秋夜泛舟赤壁，清风明月，本来很快乐；客人吹箫悲歌，感叹曹操那样的英雄如今也找不到，何况自己像蜉蝣一样寄身天地、沧海一粟。苏轼用水和月来开解：从变化的一面看，万物一刻不停；从不变的一面看，物和我都是无穷的，江上清风、山间明月取之不尽。",
    paragraphGists: [
      "开篇交代时间地点：壬戌年秋天七月十六，与客人泛舟赤壁之下，清风徐来、水波不兴；举酒劝客，诵明月之诗、歌窈窕之章；月亮从东山升起，徘徊在斗牛之间，白露横江、水光接天；任凭小船漂在茫茫江面，飘飘然像凌空驾风，又像脱离尘世羽化登仙。",
      "写饮酒放歌与箫声：客人吹洞箫倚着歌声伴奏，箫声呜呜，像怨像慕、像泣像诉，余音袅袅；舞幽壑之潜蛟，泣孤舟之嫠妇。",
      "写客人的感叹：从“月明星稀，乌鹊南飞”想到曹操当年破荆州、下江陵，舳舻千里、旌旗蔽空，何等英雄，如今又在哪里；何况你我渔樵江上、与鱼虾麋鹿为伴，像蜉蝣寄身天地、大海里一粒米，哀叹一生太短而长江无穷，想携飞仙、抱明月却做不到，只能把余音托给悲风。",
      "苏轼反问客人可懂水与月：江水日夜流去却未尝消失，月亮有圆有缺却终究没有增减；从变化的一面看，天地万物连一瞬都留不住，从不变的一面看，物和我都是无穷的，又何必羡慕；况且天地之物各有其主，不是自己的就一毫也不取，只有江上清风、山间明月，耳朵听到就是声音、眼睛看到就是颜色，取之不尽、用之不竭，这是造物者的无穷宝藏，你我可以一同享用。"
    ],
    paragraphNotes: [
      [
        { category: "文化常识", label: "纪日法", quote: "七月既望", explanation: "古人称农历每月十五为“望”，十六日为“既望”，即望日之后一天。" },
        { category: "特殊句式", label: "状语后置", quote: "苏子与客泛舟游于赤壁之下", explanation: "介词结构“于赤壁之下”放在动词“游”后面，正常语序是“于赤壁之下泛舟游”。" }
      ],
      [
        { category: "特殊句式", label: "定语后置", quote: "客有吹洞箫者", explanation: "中心词“客”在前，定语“吹洞箫”在后，用“者”收束，译为“有位会吹洞箫的客人”。" },
        { category: "词类活用", label: "使动用法", quote: "舞幽壑之潜蛟，泣孤舟之嫠妇", explanation: "“舞”和“泣”都是动词使动用法，分别是“使……起舞”“使……哭泣”，形容箫声感人。" }
      ],
      [
        { category: "特殊句式", label: "宾语前置", quote: "何为其然也", explanation: "疑问代词“何”作介词“为”的宾语，前置到“为”前面，正常语序是“为何其然也”，译为“为什么会这样呢”。" },
        { category: "特殊句式", label: "被动句", quote: "此非孟德之困于周郎者乎", explanation: "用“于”引出动作发出者“周郎”，表示被动，译为“这不是曹孟德被周瑜围困的地方吗”。" },
        { category: "词类活用", label: "名词作动词", quote: "顺流而东也", explanation: "“东”是方位名词用作动词，“向东进发”，译为“顺着水流向东进发”。" },
        { category: "词类活用", label: "意动用法", quote: "侣鱼虾而友麋鹿", explanation: "“侣”和“友”都是名词的意动用法，分别是“把……当作伴侣”“把……当作朋友”。" }
      ],
      [
        { category: "特殊句式", label: "宾语前置", quote: "而又何羡乎", explanation: "疑问代词“何”作动词“羡”的宾语，前置到“羡”前面，正常语序是“而又羡何乎”，译为“又羡慕什么呢”。" }
      ]
    ]
  },
  "art_bx1_15": {
    gist: "姚鼐记自己冒雪登泰山、在山顶看日出的经过。十二月从京城出发，经齐河、长清，穿山谷到泰安，和朱孝纯从南麓登七千多级石阶，冰滑难走；上到山顶见苍山负雪、晚照如画。第二天五更在日观峰等日出，看云海翻涌、天边一线异色化成五彩、红日升起。",
    paragraphGists: [
      "写登山：乾隆三十九年十二月从京城冒风雪出发，经齐河、长清，穿泰山西北谷，越过长城到泰安；这月丁未和朱子颖从南麓上山，四十五里路全是石阶，共七千多级；沿中谷绕泰安城，走了一小半，越过中岭，再顺着西谷到山顶；一路迷雾冰滑，石阶几乎没法踩；上到山顶，青山负雪，雪光照亮南天，晚日照着城郭，汶水、徂徕像画一样，半山腰的云雾像一条带子。",
      "写日出：戊申月底五更，和子颖坐在日观峰等日出，大风卷起积雪打脸，亭子东边脚下全是云；渐渐看见云中几十个白点像骰子，那是山峰；天边一线云颜色异常，转眼变成五彩；太阳升起，红得像朱砂，下面有红光摇晃托着，有人说那就是东海；回头望去群峰起伏、山水相间，青白红错杂像画，奇形怪状数不清。"
    ],
    paragraphNotes: [
      [
        { category: "文化常识", label: "地理", quote: "长城之限", explanation: "这里指战国时期齐国修筑的齐长城遗址，是泰安一带的地理界线。" },
        { category: "特殊句式", label: "判断句", quote: "今平顶山是也", explanation: "句末用“也”字收束，“是”作代词“这”，译为“现在的平顶山就是（东谷）”。" },
        { category: "古今异义", label: "古今异义", quote: "道少半", explanation: "“少半”在古文中指“不到一半、将近一半”，不同于现代汉语的“一小半”泛指。" }
      ],
      [
        { category: "文化常识", label: "纪日法", quote: "戊申晦，五鼓", explanation: "“晦”指农历每月的最后一天；“五鼓”即五更，天快亮的时候。" }
      ]
    ]
  },
  "art_bx1_recite_01": {
    gist: "一对青年男女约在城墙角落见面。姑娘故意躲起来不露面，小伙子急得抓头徘徊。姑娘送他一支红管，又送他郊外采来的茅草，他觉得美得特别，因为这是心上人送的。全诗从男子的角度写约会时的焦急和收到礼物的欢喜。",
    paragraphGists: [
      "写赴约：文静的姑娘约我在城角相见，她故意藏着不出现，我急得抓耳挠腮、来回打转。",
      "姑娘送我一支红管，红管色泽鲜明，我喜欢它的美——其实是喜欢送它的人。",
      "她从郊外采来茅草送我，实在好看又特别；并不是草本身多美，而是美人送的。"
    ],
    paragraphNotes: [
      [
        { category: "特殊句式", label: "状语后置", quote: "俟我于城隅", explanation: "介词短语“于城隅”放在动词“俟”后面，正常语序是“于城隅俟我”，译为“在城墙角落等我”。" }
      ],
      [],
      [
        { category: "特殊句式", label: "判断句", quote: "匪女之为美，美人之贻", explanation: "“匪”通“非”，表否定判断；“之”是宾语前置的标志，意思是“不是你（茅草）本身多美，而是美人送的”。" }
      ]
    ]
  },
  "art_bx1_recite_02": {
    gist: "一个人渡过江去采荷花，兰草生长的泽畔芳草很多，采下来却不知道送给谁，因为想念的人远在天边。回头望故乡，长路漫漫，两人心心相印却分居两地，只能带着忧伤过完一生。写的是采芳草想寄远、望乡思人的惆怅。",
    paragraphGists: [
      "涉江采芙蓉，兰泽边上芳草遍地；采下来要送给谁呢？想念的人正在远道。",
      "回头遥望故乡，长路遥远无边；彼此同心却各在一方，只能忧伤到老。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "采之欲遗谁", explanation: "“遗”在这里读 wèi，作动词“赠送”，不同于现代常见的“遗留、遗失”。" }
      ],
      []
    ]
  },
  "art_bx1_recite_03": {
    gist: "李煜被俘后写的绝命词。他问春花秋月什么时候才了结，因为每见美景就更想起往事。昨夜小楼又吹起东风，明月之下不堪回想故国。他猜旧日的雕栏玉砌应该还在，只是人已憔悴改样。最后自问有多少愁，说就像一江春水向东流。写亡国之痛，愁得没有尽头。",
    paragraphGists: [
      "问春花秋月何时才能了结，往事又记得多少；小楼昨夜又起东风，在明月下回望故国，实在受不了。",
      "雕花的栏杆、玉石的台阶应该还在，只是当年的容颜已经改了；问自己能有几多愁，就像一江春水滚滚向东流去。"
    ],
    paragraphNotes: [
      [
        { category: "古今异义", label: "古今异义", quote: "故国不堪回首月明中", explanation: "“故国”在这里指李煜已亡的南唐故都，不同于现代“故乡、祖国”的一般用法。" }
      ],
      []
    ]
  },
  "art_bx1_recite_04": {
    gist: "写牛郎织女七夕相会。上片说纤云弄巧、流星传恨，两人悄悄渡过银河，秋风白露中一年见一次，却胜过人间无数次的相聚。下片说柔情似水、佳期如梦，不忍看鹊桥归路；可最后翻出新意思：只要两情长久，又何必在乎天天守在一起。把传统的离愁写成了通达的爱情观。",
    paragraphGists: [
      "写相会：纤云变幻、流星传恨，银河迢迢，两人悄悄渡过；秋风白露中的这一见，就胜过人间无数次的相守。",
      "写离别与议论：柔情像水，相聚如梦，怎么忍心看那鹊桥归路；可只要两人情意长久，又哪里在乎朝朝暮暮。"
    ],
    paragraphNotes: [
      [
        { category: "文化常识", label: "天文", quote: "银汉迢迢暗度", explanation: "“银汉”是古代对银河的别称，也称天河、星汉。" }
      ],
      []
    ]
  },
  "art_bx2_01": {
    gist: "孔子点名问曾皙的志向。曾皙弹瑟的声音渐渐停下，铿的一声放下瑟站起来，说自己的志向和三位同门不同；孔子说有什么关系，各说各的志向。曾皙说暮春时带人在沂水边沐浴、舞雩台上吹风、一路唱着歌回来，孔子长叹一声说“我赞同曾皙”。",
    paragraphGists: [
      "孔子点名问曾皙：点，你怎么样？曾皙弹瑟的声音渐渐停下，铿的一声放下瑟站起来，说自己的志向和三位同门不同；孔子说有什么关系，各说各的志向。",
      "曾皙的回答：暮春时节，春装已经做好，带五六个成年人、六七个少年，在沂水边沐浴，在舞雩台上吹风，一路唱着歌回来；孔子长叹一声说“我赞同曾皙”。"
    ],
    paragraphNotes: [
      [
        { category: "特殊句式", label: "状语后置", quote: "异乎三子者之撰", explanation: "“乎”相当于“于”，介词结构“乎三子者之撰”放在形容词“异”后面，正常语序是“乎三子者之撰异”，译为“和他们三位说的志向不同”。" }
      ],
      [
        { category: "特殊句式", label: "状语后置", quote: "浴乎沂，风乎舞雩", explanation: "两处“乎”都相当于“在”，介词结构“乎沂”“乎舞雩”放在动词后，译为“在沂水里沐浴，在舞雩台上吹风”。" },
        { category: "词类活用", label: "名词作动词", quote: "风乎舞雩", explanation: "“风”是名词用作动词，“吹风、乘凉”，译为“在舞雩台上吹风”。" },
        { category: "古今异义", label: "古今异义", quote: "吾与点也", explanation: "“与”在古文中作动词“赞成、赞同”，不同于现代的介词“和、跟”。" }
      ]
    ]
  }
};

export const phonetics1: Record<string, PhoneticsEntry[]> = {
  "art_bx1_01": [
    { word: "峥嵘", pinyin: "zhēng róng", meaning: "不寻常，不平凡，多形容岁月" },
    { word: "稠", pinyin: "chóu", meaning: "多、密集" },
    { word: "舸", pinyin: "gě", meaning: "大船" },
    { word: "怅", pinyin: "chàng", meaning: "惆怅、感慨" },
    { word: "寥廓", pinyin: "liáo kuò", meaning: "指宇宙高远空旷" },
    { word: "遒", pinyin: "qiú", meaning: "强劲有力" },
    { word: "遏", pinyin: "è", meaning: "阻止" },
    { word: "风华正茂", pinyin: "fēng huá zhèng mào", meaning: "风采和才华正旺盛，形容青年朝气蓬勃" }
  ],
  "art_bx1_02": [
    { word: "芣苢", pinyin: "fú yǐ", meaning: "车前草" },
    { word: "薄言", pinyin: "bó yán", meaning: "发语词，无实义，“薄”是发语词，“言”是语助词" },
    { word: "掇", pinyin: "duō", meaning: "拾取" },
    { word: "捋", pinyin: "luō", meaning: "顺着茎成把地抹取" },
    { word: "袺", pinyin: "jié", meaning: "用衣襟兜着东西" },
    { word: "襭", pinyin: "xié", meaning: "把衣襟掖在腰带里兜东西" }
  ],
  "art_bx1_03": [
    { word: "兜鍪", pinyin: "dōu móu", meaning: "头盔" },
    { word: "胛", pinyin: "jiǎ", meaning: "肩胛" },
    { word: "蓑", pinyin: "suō", meaning: "蓑衣，用草或棕编成的雨具" },
    { word: "渠", pinyin: "qú", meaning: "他，指农人" },
    { word: "半霎", pinyin: "bàn shà", meaning: "极短的时间" }
  ],
  "art_bx1_04": [
    { word: "子衿", pinyin: "zǐ jīn", meaning: "周代读书人的衣领，代指贤才" },
    { word: "杜康", pinyin: "dù kāng", meaning: "相传最早造酒的人，代指酒" },
    { word: "掇", pinyin: "duō", meaning: "摘取" },
    { word: "契阔", pinyin: "qiè kuò", meaning: "久别重逢；契阔谈䜩即久别重逢设宴谈心" },
    {
      word: "䜩",
      pinyin: "yàn",
      context: "契阔谈䜩",
      meaning: "通“宴”，宴饮、欢聚饮酒",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "宴",
        originalMeaning: "古‘燕’字异体，指安闲、燕饮",
        contextMeaning: "通‘宴’，指欢聚饮酒",
        exampleQuote: "契阔谈䜩，心念旧恩"
      }
    },
    { word: "匝", pinyin: "zā", meaning: "周、圈" },
    { word: "吐哺", pinyin: "tǔ bǔ", meaning: "吐出嘴里正在咀嚼的食物，形容礼贤下士" },
    { word: "呦呦", pinyin: "yōu yōu", meaning: "鹿鸣声" },
    { word: "苹", pinyin: "píng", meaning: "艾蒿" }
  ],
  "art_bx1_05": [
    { word: "适俗韵", pinyin: "shì sú yùn", meaning: "顺应世俗的情调气度" },
    { word: "羁鸟", pinyin: "jī niǎo", meaning: "关在笼中的鸟" },
    { word: "守拙", pinyin: "shǒu zhuō", meaning: "守住愚拙的本性，不随流俗" },
    {
      word: "荫",
      pinyin: "yìn",
      meaning: "遮蔽",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "荫（破读）",
        originalMeaning: "读 yīn 时指树荫、阴凉处",
        contextMeaning: "读 yìn，动词，遮蔽、掩映",
        exampleQuote: "榆柳荫后檐，桃李罗堂前"
      }
    },
    { word: "暧暧", pinyin: "ài ài", meaning: "昏暗模糊的样子" },
    { word: "依依", pinyin: "yī yī", meaning: "轻柔隐约的样子，形容炊烟" },
    { word: "墟里", pinyin: "xū lǐ", meaning: "村落" },
    { word: "樊笼", pinyin: "fán lóng", meaning: "关鸟兽的笼子，比喻官场" }
  ],
  "art_bx1_06": [
    { word: "瀛洲", pinyin: "yíng zhōu", meaning: "传说中的海上仙山之一" },
    { word: "天姥", pinyin: "tiān mǔ", meaning: "山名，在今浙江新昌一带" },
    { word: "剡溪", pinyin: "shàn xī", meaning: "水名，在今浙江嵊州一带" },
    { word: "渌水", pinyin: "lù shuǐ", meaning: "清澈的水" },
    { word: "谢公屐", pinyin: "xiè gōng jī", meaning: "谢灵运登山时穿的木屐" },
    {
      word: "殷",
      pinyin: "yǐn",
      meaning: "震动，这里指声音震动岩泉",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "殷（破读）",
        originalMeaning: "读 yīn 时指盛大、深厚或姓氏",
        contextMeaning: "读 yǐn，形容雷声等巨大声音，这里用作动词，指震动",
        exampleQuote: "熊咆龙吟殷岩泉"
      }
    },
    {
      word: "列",
      pinyin: "liè",
      context: "列缺霹雳",
      meaning: "通“裂”，分裂；列缺指闪电",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "裂",
        originalMeaning: "排列、行列",
        contextMeaning: "通‘裂’，分裂；‘列缺’指闪电，形容云层像被撕裂一样",
        exampleQuote: "列缺霹雳，丘峦崩摧"
      }
    },
    { word: "澹澹", pinyin: "dàn dàn", meaning: "水波荡漾的样子" },
    { word: "訇然", pinyin: "hōng rán", meaning: "形容声音很大" },
    { word: "霓", pinyin: "ní", meaning: "彩虹" },
    { word: "摧眉折腰", pinyin: "cuī méi zhé yāo", meaning: "低头弯腰，逢迎奉承" }
  ],
  "art_bx1_07": [
    { word: "渚", pinyin: "zhǔ", meaning: "水中的小块陆地" },
    { word: "回", pinyin: "huí", meaning: "回旋、盘旋" },
    { word: "萧萧", pinyin: "xiāo xiāo", meaning: "树叶飘落的声音" },
    { word: "百年", pinyin: "bǎi nián", meaning: "借指晚年" },
    { word: "苦恨", pinyin: "kǔ hèn", meaning: "极恨，非常遗憾" },
    { word: "繁霜鬓", pinyin: "fán shuāng bìn", meaning: "鬓发白得像浓霜" },
    { word: "潦倒", pinyin: "liáo dǎo", meaning: "衰颓失意" },
    { word: "新停", pinyin: "xīn tíng", meaning: "刚刚停止，指因病戒酒" }
  ],
  "art_bx1_08": [
    { word: "荻花", pinyin: "dí huā", meaning: "芦苇一类植物开的花" },
    { word: "瑟瑟", pinyin: "sè sè", meaning: "形容风吹草木的声音" },
    {
      word: "霓裳",
      pinyin: "ní cháng",
      meaning: "《霓裳羽衣曲》，唐代乐曲名，“裳”读 cháng",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "裳（破读）",
        originalMeaning: "读 shang 时作轻声，如‘衣裳’",
        contextMeaning: "读 cháng，古代指下身的裙裤，这里用于曲名《霓裳羽衣曲》",
        exampleQuote: "初为《霓裳》后《六幺》"
      }
    },
    { word: "六幺", pinyin: "liù yāo", meaning: "唐代乐曲名" },
    { word: "嘈嘈", pinyin: "cáo cáo", meaning: "形容声音粗重急促" },
    {
      word: "间关",
      pinyin: "jiàn guān",
      meaning: "形容鸟鸣声婉转，“间”读 jiàn",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "间（破读）",
        originalMeaning: "读 jiān 时指中间、空间",
        contextMeaning: "读 jiàn，拟声词‘间关’形容黄莺叫声婉转流利",
        exampleQuote: "间关莺语花底滑"
      }
    },
    { word: "幽咽", pinyin: "yōu yè", meaning: "形容声音低微断续" },
    { word: "教坊", pinyin: "jiào fāng", meaning: "唐代管理宫廷音乐的机构" },
    { word: "虾蟆陵", pinyin: "há ma líng", meaning: "长安地名，在城南下马陵附近" },
    { word: "呕哑嘲哳", pinyin: "ōu yā zhāo zhā", meaning: "形容声音嘈杂难听" }
  ],
  "art_bx1_09": [
    { word: "周郎", pinyin: "zhōu láng", meaning: "周瑜，字公瑾" },
    { word: "故垒", pinyin: "gù lěi", meaning: "旧时的营垒" },
    {
      word: "纶巾",
      pinyin: "guān jīn",
      meaning: "青丝带做的头巾，“纶”读 guān",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "纶（破读）",
        originalMeaning: "读 lún 时指钓鱼的丝线或经纶",
        contextMeaning: "读 guān，指用青丝带做的头巾，古时儒将常戴",
        exampleQuote: "羽扇纶巾，谈笑间，樯橹灰飞烟灭"
      }
    },
    { word: "樯橹", pinyin: "qiáng lǔ", meaning: "桅杆和船桨，代指曹操的战船" },
    {
      word: "华发",
      pinyin: "huá fà",
      meaning: "花白的头发，“发”读 fà",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "发（破读）",
        originalMeaning: "读 fā 时指发出、发展",
        contextMeaning: "读 fà，指头发，‘华发’即花白的头发",
        exampleQuote: "多情应笑我，早生华发"
      }
    },
    {
      word: "尊",
      pinyin: "zūn",
      context: "一尊还酹江月",
      meaning: "通“樽”，酒杯",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "樽",
        originalMeaning: "尊敬、地位高",
        contextMeaning: "通‘樽’，指古代盛酒的器具、酒杯",
        exampleQuote: "人生如梦，一尊还酹江月"
      }
    },
    { word: "酹", pinyin: "lèi", meaning: "把酒洒在地上祭奠" }
  ],
  "art_bx1_10": [
    { word: "孙仲谋", pinyin: "sūn zhòng móu", meaning: "孙权，字仲谋" },
    { word: "寄奴", pinyin: "jì nú", meaning: "南朝宋武帝刘裕的小名" },
    { word: "舞榭歌台", pinyin: "wǔ xiè gē tái", meaning: "歌舞的楼台" },
    { word: "元嘉", pinyin: "yuán jiā", meaning: "宋文帝刘义隆的年号" },
    { word: "封狼居胥", pinyin: "fēng láng jū xū", meaning: "霍去病追击匈奴到狼居胥山封山祭天，后指建立战功" },
    {
      word: "佛狸祠",
      pinyin: "bì lí cí",
      meaning: "北魏太武帝拓跋焘（小名佛狸）所建的祠庙，“佛”读 bì",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "佛（破读）",
        originalMeaning: "读 fó 时指佛教、佛陀",
        contextMeaning: "读 bì，音译用字，‘佛狸’是北魏太武帝拓跋焘的小名",
        exampleQuote: "佛狸祠下，一片神鸦社鼓"
      }
    },
    { word: "神鸦社鼓", pinyin: "shén yā shè gǔ", meaning: "祭祀时的乌鸦和社日的鼓声，指百姓已在此祭祀" },
    { word: "可堪", pinyin: "kě kān", meaning: "哪堪、怎能忍受" },
    { word: "廉颇", pinyin: "lián pō", meaning: "战国时赵国名将" }
  ],
  "art_bx1_11": [
    { word: "戚戚", pinyin: "qī qī", meaning: "悲伤忧愁的样子" },
    { word: "乍暖还寒", pinyin: "zhà nuǎn huán hán", meaning: "天气忽然转暖又变冷，“还”读 huán" },
    { word: "将息", pinyin: "jiāng xī", meaning: "调养休息" },
    { word: "怎生", pinyin: "zěn shēng", meaning: "怎么" },
    { word: "次第", pinyin: "cì dì", meaning: "光景、情形" },
    { word: "黄花", pinyin: "huáng huā", meaning: "菊花" },
    { word: "憔悴损", pinyin: "qiáo cuì sǔn", meaning: "憔悴到极点，“损”表示程度极深" },
    { word: "了得", pinyin: "liǎo dé", meaning: "概括得了、说得尽" }
  ],
  "art_bx1_12": [
    { word: "已", pinyin: "yǐ", meaning: "停止" },
    {
      word: "中绳",
      pinyin: "zhòng shéng",
      meaning: "符合墨线，“中”读 zhòng",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "中（破读）",
        originalMeaning: "读 zhōng 时指中间、里面",
        contextMeaning: "读 zhòng，动词，符合、合乎",
        exampleQuote: "木直中绳，輮以为轮，其曲中规"
      }
    },
    {
      word: "輮",
      pinyin: "róu",
      meaning: "用火烤使木材弯曲",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "煣",
        originalMeaning: "车轮的外框",
        contextMeaning: "通‘煣’，指用火烤使木材弯曲",
        exampleQuote: "木直中绳，輮以为轮"
      }
    },
    {
      word: "有",
      pinyin: "yòu",
      context: "虽有槁暴",
      meaning: "通“又”，再",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "又",
        originalMeaning: "拥有、存在",
        contextMeaning: "通‘又’，表示重复或递进，译为‘即使又（晒干）’",
        exampleQuote: "虽有槁暴，不复挺者"
      }
    },
    {
      word: "槁暴",
      pinyin: "gǎo pù",
      meaning: "枯干晒干，“暴”通“曝”，读 pù",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "曝",
        originalMeaning: "读 bào 时指猛烈、急躁或欺凌",
        contextMeaning: "通‘曝’，读 pù，指在太阳下晒干",
        exampleQuote: "虽有槁暴，不复挺者，輮使之然也"
      }
    },
    {
      word: "参省",
      pinyin: "cān xǐng",
      meaning: "检验反省，“省”读 xǐng",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "省（破读）",
        originalMeaning: "读 shěng 时指节约、行政区划",
        contextMeaning: "读 xǐng，指自我反省、检查",
        exampleQuote: "君子博学而日参省乎己"
      }
    },
    {
      word: "知",
      pinyin: "zhì",
      context: "则知明而行无过矣",
      meaning: "通“智”，智慧、见识",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "智",
        originalMeaning: "知道、了解",
        contextMeaning: "通‘智’，指智慧、见识明达",
        exampleQuote: "则知明而行无过矣"
      }
    },
    { word: "跂", pinyin: "qì", meaning: "踮起脚跟" },
    {
      word: "生",
      pinyin: "xìng",
      context: "君子生非异也",
      meaning: "通“性”，天资、资质",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "性",
        originalMeaning: "生长、出生、生命",
        contextMeaning: "通‘性’，指人的天资、资质",
        exampleQuote: "君子生非异也，善假于物也"
      }
    },
    { word: "锲", pinyin: "qiè", meaning: "刻" },
    { word: "跬步", pinyin: "kuǐ bù", meaning: "半步，古人以跨出一脚为跬、两脚为步" },
    { word: "螯", pinyin: "áo", meaning: "螃蟹的钳夹" }
  ],
  "art_bx1_13": [
    {
      word: "受业",
      pinyin: "shòu yè",
      meaning: "传授学业，“受”通“授”",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "授",
        originalMeaning: "接受、得到",
        contextMeaning: "通‘授’，指传授学业",
        exampleQuote: "师者，所以传道受业解惑也"
      }
    },
    {
      word: "句读",
      pinyin: "jù dòu",
      meaning: "文章的断句和停顿，“读”读 dòu",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "读（破读）",
        originalMeaning: "读 dú 时指朗读、阅读",
        contextMeaning: "读 dòu，指文句中间的停顿（句为句终，读为句中停顿）",
        exampleQuote: "彼童子之师，授之书而习其句读者"
      }
    },
    {
      word: "或不焉",
      pinyin: "huò fǒu yān",
      meaning: "有的从师有的不从，“不”通“否”，读 fǒu",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "否",
        originalMeaning: "读 bù 时表示否定",
        contextMeaning: "通‘否’，读 fǒu，表示不（从师）",
        exampleQuote: "或师焉，或不焉，小学而大遗"
      }
    },
    { word: "不齿", pinyin: "bù chǐ", meaning: "看不起，不愿与之同列" },
    { word: "郯子", pinyin: "tán zǐ", meaning: "春秋时郯国国君" },
    { word: "苌弘", pinyin: "cháng hóng", meaning: "周敬王时的大夫" },
    { word: "老聃", pinyin: "lǎo dān", meaning: "即老子" },
    { word: "庸知", pinyin: "yōng zhī", meaning: "哪里管、岂知" },
    { word: "术业有专攻", pinyin: "shù yè yǒu zhuān gōng", meaning: "技艺和学业各有专门的研究" }
  ],
  "art_bx1_14": [
    { word: "既望", pinyin: "jì wàng", meaning: "农历每月十六日" },
    {
      word: "属客",
      pinyin: "zhǔ kè",
      meaning: "向客人劝酒，“属”通“嘱”，读 zhǔ",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "嘱",
        originalMeaning: "读 shǔ 时指归属、类别",
        contextMeaning: "通‘嘱’，读 zhǔ，指劝人饮酒（后文‘举匏樽以相属’同此）",
        exampleQuote: "举酒属客，诵明月之诗"
      }
    },
    {
      word: "冯虚御风",
      pinyin: "píng xū yù fēng",
      meaning: "凌空驾风，“冯”通“凭”",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "凭",
        originalMeaning: "姓氏，或读 féng 指马疾行",
        contextMeaning: "通‘凭’，读 píng，指凭借、凌空",
        exampleQuote: "浩浩乎如冯虚御风，而不知其所止"
      }
    },
    { word: "嫠妇", pinyin: "lí fù", meaning: "寡妇" },
    { word: "愀然", pinyin: "qiǎo rán", meaning: "容色改变、神情严肃的样子" },
    {
      word: "相缪",
      pinyin: "xiāng liáo",
      meaning: "相互盘绕，“缪”通“缭”，读 liáo",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "缭",
        originalMeaning: "读 miù 时指错误（如‘谬误’）",
        contextMeaning: "通‘缭’，读 liáo，指盘绕、环绕",
        exampleQuote: "山川相缪，郁乎苍苍"
      }
    },
    { word: "舳舻", pinyin: "zhú lú", meaning: "船只首尾相接" },
    { word: "匏樽", pinyin: "páo zūn", meaning: "用葫芦做的酒器" },
    { word: "蜉蝣", pinyin: "fú yóu", meaning: "一种朝生暮死的小虫" },
    {
      word: "无尽藏",
      pinyin: "wú jìn zàng",
      meaning: "无穷无尽的宝藏，“藏”读 zàng",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "藏（破读）",
        originalMeaning: "读 cáng 时指躲藏、收藏",
        contextMeaning: "读 zàng，指宝藏、储藏物",
        exampleQuote: "是造物者之无尽藏也"
      }
    }
  ],
  "art_bx1_15": [
    { word: "乘", pinyin: "chéng", meaning: "冒着、趁着，如“乘风雪”" },
    { word: "磴", pinyin: "dèng", meaning: "石阶" },
    { word: "徂徕", pinyin: "cú lái", meaning: "山名，在泰山东南" },
    { word: "戊申晦", pinyin: "wù shēn huì", meaning: "戊申日，这月的最后一天，“晦”指农历月末" },
    { word: "五鼓", pinyin: "wǔ gǔ", meaning: "五更，黎明前" },
    { word: "摴蒱", pinyin: "chū pú", meaning: "古代的一种博戏，这里比喻云中露出的山峰" },
    {
      word: "采",
      pinyin: "cǎi",
      context: "须臾成五采",
      meaning: "通“彩”，色彩、彩霞",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "彩",
        originalMeaning: "摘取、神采",
        contextMeaning: "通‘彩’，指绚丽的色彩",
        exampleQuote: "极天云一线异色，须臾成五采"
      }
    }
  ],
  "art_bx1_recite_01": [
    { word: "姝", pinyin: "shū", meaning: "美丽" },
    { word: "俟", pinyin: "sì", meaning: "等待" },
    { word: "城隅", pinyin: "chéng yú", meaning: "城墙角落等隐蔽的地方" },
    {
      word: "爱而不见",
      pinyin: "ài ér bú xiàn",
      meaning: "“爱”通“薆”，隐藏；“见”通“现”，出现。指故意藏起来不露面",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "薆 / 现",
        originalMeaning: "‘爱’本指喜爱；‘见’本指看见",
        contextMeaning: "‘爱’通‘薆’，隐藏；‘见’通‘现’，出现，合指故意藏起来不露面",
        exampleQuote: "爱而不见，搔首踟蹰"
      }
    },
    { word: "踟蹰", pinyin: "chí chú", meaning: "徘徊不进的样子" },
    { word: "彤管", pinyin: "tóng guǎn", meaning: "红色的管状物，一说红管笔" },
    {
      word: "说怿",
      pinyin: "yuè yì",
      meaning: "喜爱，“说”通“悦”",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "悦",
        originalMeaning: "读 shuō 时指说话、解释",
        contextMeaning: "通‘悦’，读 yuè，指喜欢、高兴",
        exampleQuote: "彤管有炜，说怿女美"
      }
    },
    {
      word: "女",
      pinyin: "rǔ",
      context: ["说怿女美", "匪女之为美"],
      meaning: "通“汝”，你",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "汝",
        originalMeaning: "女性、女子",
        contextMeaning: "通‘汝’，读 rǔ，第二人称代词‘你’（这里指代彤管或茅草）",
        exampleQuote: "说怿女美"
      }
    },
    {
      word: "归",
      pinyin: "kuì",
      context: "自牧归荑",
      meaning: "通“馈”，赠送",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "馈",
        originalMeaning: "读 guī 时指返回、归来",
        contextMeaning: "通‘馈’，读 kuì，指赠送",
        exampleQuote: "自牧归荑，洵美且异"
      }
    },
    { word: "洵", pinyin: "xún", meaning: "实在、确实" },
    {
      word: "匪",
      pinyin: "fěi",
      context: "匪女之为美",
      meaning: "通“非”，不是",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "非",
        originalMeaning: "盗匪，或竹器",
        contextMeaning: "通‘非’，表示否定，相当于‘不是’",
        exampleQuote: "匪女之为美，美人之贻"
      }
    }
  ],
  "art_bx1_recite_02": [
    { word: "芙蓉", pinyin: "fú róng", meaning: "荷花" },
    { word: "兰泽", pinyin: "lán zé", meaning: "长着兰草的低湿之地" },
    { word: "遗", pinyin: "wèi", meaning: "赠送" },
    { word: "还顾", pinyin: "huán gù", meaning: "回头望" },
    { word: "旧乡", pinyin: "jiù xiāng", meaning: "故乡" },
    { word: "漫浩浩", pinyin: "màn hào hào", meaning: "遥远辽阔的样子" },
    { word: "同心", pinyin: "tóng xīn", meaning: "心相连，指夫妻或情人" },
    { word: "离居", pinyin: "lí jū", meaning: "分居两地" }
  ],
  "art_bx1_recite_03": [
    { word: "了", pinyin: "liǎo", meaning: "结束、了结" },
    { word: "故国", pinyin: "gù guó", meaning: "已亡的南唐" },
    { word: "不堪", pinyin: "bù kān", meaning: "不能忍受" },
    { word: "雕栏玉砌", pinyin: "diāo lán yù qì", meaning: "雕花的栏杆和玉石的台阶，代指旧日宫殿" },
    { word: "朱颜", pinyin: "zhū yán", meaning: "红润的面容，这里指当年的人已憔悴" },
    { word: "几多", pinyin: "jǐ duō", meaning: "多少" }
  ],
  "art_bx1_recite_04": [
    { word: "纤云", pinyin: "xiān yún", meaning: "细薄的云彩，“纤”读 xiān" },
    { word: "飞星", pinyin: "fēi xīng", meaning: "流星，指牵牛、织女二星" },
    { word: "银汉", pinyin: "yín hàn", meaning: "银河" },
    { word: "迢迢", pinyin: "tiáo tiáo", meaning: "遥远的样子" },
    {
      word: "暗度",
      pinyin: "àn dù",
      meaning: "悄悄渡过，“度”通“渡”",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "渡",
        originalMeaning: "计量单位、经过、度过",
        contextMeaning: "通‘渡’，指渡过（银河）",
        exampleQuote: "银汉迢迢暗度"
      }
    },
    { word: "金风玉露", pinyin: "jīn fēng yù lù", meaning: "秋风和白露，代指秋夜重逢之时" },
    { word: "胜却", pinyin: "shèng què", meaning: "胜过" },
    { word: "忍顾", pinyin: "rěn gù", meaning: "怎么忍心回头看" },
    { word: "朝朝暮暮", pinyin: "zhāo zhāo mù mù", meaning: "从早到晚，指朝夕相守" }
  ],
  "art_bx2_01": [
    {
      word: "希",
      pinyin: "xī",
      context: "鼓瑟希",
      meaning: "通“稀”，稀疏，指弹瑟的声音渐渐停下来",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "稀",
        originalMeaning: "希望、少",
        contextMeaning: "通‘稀’，稀疏，指弹瑟的声音渐渐停下来",
        exampleQuote: "鼓瑟希，铿尔，舍瑟而作"
      }
    },
    { word: "铿尔", pinyin: "kēng ěr", meaning: "铿的一声，指放下瑟的声音" },
    {
      word: "莫春",
      pinyin: "mù chūn",
      meaning: "即暮春，“莫”通“暮”",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "暮",
        originalMeaning: "读 mò 时指不要、没有",
        contextMeaning: "通‘暮’，读 mù，指晚、暮春（农历三月）",
        exampleQuote: "莫春者，春服既成"
      }
    },
    {
      word: "冠者",
      pinyin: "guàn zhě",
      meaning: "成年人，指行过冠礼的二十岁男子，“冠”读 guàn",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "冠（破读）",
        originalMeaning: "读 guān 时指帽子",
        contextMeaning: "读 guàn，动词，行加冠礼；‘冠者’指行过加冠礼的成年男子",
        exampleQuote: "冠者五六人，童子六七人"
      }
    },
    { word: "舞雩", pinyin: "wǔ yú", meaning: "求雨的祭坛，在曲阜城南" },
    { word: "喟然", pinyin: "kuì rán", meaning: "长叹的样子" }
  ]
};
