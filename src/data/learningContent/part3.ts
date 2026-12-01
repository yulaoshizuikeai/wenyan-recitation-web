import type { ArticleUnderstanding, PhoneticsEntry } from "../learningContentTypes";

export const understanding3: Record<string, ArticleUnderstanding> = {
  "art_xb1_05": {
    gist: "惠子嫌大葫芦大得装不了东西，干脆砸了。庄子说，不是东西没用，是你不会用。他讲宋人卖不皲手药方的故事：同样的药，有人只能靠漂洗丝絮糊口，有人却拿它帮吴王打赢水战、受封领赏。最后笑惠子心里塞了茅草，怎么不把大葫芦做成腰舟去江湖上漂呢。",
    paragraphGists: [
      "庄子先下断语，说惠子本来就不善于用大东西；接着讲宋人卖药方的故事，说明同一样东西用法不同，结果就天差地别；末了反问惠子为什么不把大葫芦做成腰舟浮游江湖，反倒愁它装不下东西，点出他心思不通。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "以为",
          explanation: "古义是「以之为」，即「把它当作、用它做成」；今义指认为。"
        },
        {
          category: "特殊句式",
          label: "状语后置",
          quote: "拙于用大",
          explanation: "介词结构「于用大」放在形容词「拙」后面，翻译时提前：在使用大东西方面笨拙。"
        },
        {
          category: "特殊句式",
          label: "状语后置",
          quote: "浮乎江湖",
          explanation: "「乎」相当于「于」，「乎江湖」作状语后置，意思是「在江湖上漂浮」。"
        },
        {
          category: "文化常识",
          label: "古代器物",
          quote: "大樽",
          explanation: "「樽」本指古代盛酒的器皿，这里借指系在腰间用来渡水的大葫芦，也叫「腰舟」。"
        }
      ]
    ]
  },
  "art_xb1_06": {
    gist: "墨子说，治理天下先得弄清祸乱从哪里来，答案就在人与人互不相爱：儿子不爱父亲、臣子不爱君王、盗贼偷抢别人，都是只顾自己。反过来，如果天下人都能像爱自己一样爱别人，国与国不攻、家与家不乱，天下自然就太平了。",
    paragraphGists: [
      "墨子先立规矩：治国必须查明祸乱从哪来。他一口断定，乱不是别的原因，就是人们彼此不相爱，以下便列举父子、兄弟、君臣、盗贼各种自私害人的情形。",
      "这一段掉转方向讲正面主张：假如人人相爱如己，不孝不慈、偷盗攻伐就都没了。这是墨子开出的药方，也回应了开头说的「察乱之所自起」。"
    ],
    paragraphNotes: [
      [
        {
          category: "特殊句式",
          label: "判断句",
          quote: "圣人以治天下为事者也",
          explanation: "「……者也」表判断，意思是圣人是把治理天下作为职责的人。"
        },
        {
          category: "特殊句式",
          label: "宾语前置",
          quote: "乱之所自起",
          explanation: "「自起」即「从……起」，「所自起」意思是混乱发生的原因，介词「自」的宾语前置。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "家与家",
          explanation: "「家」在先秦多指卿大夫的封地或家族，和「国」（诸侯封国）相对，不是现代的小家庭。"
        }
      ]
    ]
  },
  "art_xb1_recite_01": {
    gist: "这是一首秦国军中歌谣。士兵们互相招呼：谁说没有衣裳？我们同穿一件袍子。君王发兵，大家就把戈矛修整好，一起上阵杀敌。三章反复咏唱，语气越来越激昂，写出同甘共苦、同仇敌忾的士气。",
    paragraphGists: [
      "第一章以「同袍」起头，说大家连衣服都不分你我；王命出兵，就一起修好戈矛，同仇敌忾。这是全诗的情绪起点。",
      "第二章只把「袍」换成「泽」（内衣），兵器换成矛戟，意思往前推一层：从共同对敌到「偕作」，也就是一起行动起来。",
      "第三章再换成「裳」（下衣）和「甲兵」，落在「偕行」，一同出征。三章层层递进，把团结赴战的情绪推到最高。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "古代服饰",
          quote: "同袍",
          explanation: "「袍」是古代的长衣，白天穿在外面，夜晚可当被子盖，「同袍」表示军中战友同甘共苦。"
        },
        {
          category: "文化常识",
          label: "古代兵器",
          quote: "戈矛",
          explanation: "「戈」是横向勾杀的长柄兵器，「矛」是直刺的长柄兵器，二者常连用代指武器。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "古代服饰",
          quote: "同泽",
          explanation: "「泽」同「襗」，指贴身穿的内衣，比「同袍」更进一层，形容战友亲密无间。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "同裳",
          explanation: "「裳」在古代专指下身穿着的裙子（战裙），上衣叫「衣」，和现代「衣裳」泛指衣服不同。"
        },
        {
          category: "文化常识",
          label: "古代军备",
          quote: "甲兵",
          explanation: "「甲」指铠甲，「兵」指兵器，合起来指全套作战装备。"
        }
      ]
    ]
  },
  "art_xb1_recite_02": {
    gist: "诗从春江月夜的壮阔景色写起，一路写到江月长存、人生短暂的发问，再转到游子思妇两地相思，最后收在落月西沉、离情洒满江树。全篇把景、理、情揉在一起，写尽了月夜下的怅惘与思念。",
    paragraphGists: [
      "开头几句铺开春江、明月、花林、白沙的夜景，江天一色，只余一轮孤月，先把读者带进一个空明澄澈的世界。",
      "面对这轮明月，诗人追问「何人初见月」「何年初照人」，感叹人生代代无穷、江月年年相似，由写景转入哲理，情绪也沉了下来。",
      "最后落到人间相思：游子思妇隔江相望却听不见彼此，想把月光送去给对方；结尾月落江潭、离情摇满江树，把全篇的愁绪收束起来。"
    ],
    paragraphNotes: [
      [],
      [],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "不相闻",
          explanation: "「闻」在古汉语中常指听见、彼此音讯相通，这里指声音和消息无法传递。"
        }
      ]
    ]
  },
  "art_xb1_recite_03": {
    gist: "李白跟朋友喝酒，一上来就感叹时光像黄河水一样奔流不回、人生转眼白头；随即话锋一转，说自己天生有才必有用，钱花光了还会再来，索性痛饮三百杯。后半段越喝越狂，看不上富贵，只愿长醉，最后连五花马、千金裘都拿去换酒，要把万古的愁一口销掉。",
    paragraphGists: [
      "开头两个「君不见」，用黄河奔海和明镜白发两个画面，写时间一去不返、人生易老，先把悲慨的底子铺好。",
      "接着由悲转放：既然天生我材必有用，千金散尽还复来，那就烹羊宰牛、一饮三百杯。这是李白式的自信与豪气，也是劝酒的由头。",
      "最后一段酒酣耳热，说钟鼓馔玉不值得稀罕，古来圣贤都寂寞，只有饮者留名；末了连名马皮裘都拿去换酒，要和友人一起消掉万古愁。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "高堂",
          explanation: "这里指高大的厅堂，不同于后世常用来专指父母的「高堂」。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "会须",
          explanation: "「会须」在唐代口语中是「应当、必须」的意思，不要拆成「会面必须」。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "饮食礼乐",
          quote: "钟鼓馔玉",
          explanation: "「钟鼓」指鸣钟击鼓的富贵排场，「馔玉」形容像玉一样精美的食物，合起来代指富贵生活。"
        },
        {
          category: "词类活用",
          label: "形容词作动词",
          quote: "不足贵",
          explanation: "「贵」本是形容词，这里作动词，意为「看重、珍视」，「不足贵」即不值得珍视。"
        }
      ]
    ]
  },
  "art_xb1_recite_04": {
    gist: "苏轼梦见去世十年的妻子王弗，写下这首词。上片写生死相隔、孤坟千里，自己风尘满面、鬓发如霜，怕见了面也认不出；下片写梦里回到故乡，妻子正在小窗前梳妆，两人相看无语，只有泪流满面。梦醒后想到年年明月夜、矮松冈，格外断肠。",
    paragraphGists: [
      "上片写梦前的现实：妻子去世已十年，生死两隔，孤坟远在千里，凄凉没处诉说；再想到自己饱经风霜、鬓发斑白，纵使相逢恐怕也认不出来。",
      "下片写梦境：忽然回到故乡，看见妻子在小窗前梳妆，两人相对无言、泪下千行。结尾推想以后年年月夜在坟前思念，把悲痛拉到无尽的将来。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "思量",
          explanation: "在宋词中「思量」多指思念、想念，和现代汉语「考虑、斟酌」的意思不同。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "古代居室",
          quote: "轩窗",
          explanation: "「轩」指有窗槛的小屋或长廊，「小轩窗」即带有窗户的小房间。"
        }
      ]
    ]
  },
  "art_xb2_01": {
    gist: "司马迁写屈原被谗言离间、忠而见疑，忧愤之下作《离骚》，并解释「离骚」就是遭遇忧患的意思。他称赞《离骚》兼有《国风》《小雅》之长，上称帝喾、下道齐桓，讲透了道德和治乱。最后说屈原志向高洁、品行方正，身处污泥而不染，可与日月争光。",
    paragraphGists: [
      "先交代屈原作《离骚》的缘由：怀王听信谗言、忠良不容，屈原忧愤成篇。司马迁用「人穷则反本」解释他为什么呼天呼父母，结论是《离骚》由怨而生。",
      "这一段评价《离骚》的内容：它兼有《国风》的含蓄和《小雅》的讽刺而不失分寸，取材上及帝喾、下至齐桓汤武，用来讥刺当世，道德与治乱的道理都讲透了。",
      "最后评《离骚》的文辞和人格：文字简约、辞意委婉，志洁行廉，托物寄意深远；屈原像蝉蜕壳一样跳出污泥，不受世俗污染，这种志节可与日月争光。"
    ],
    paragraphNotes: [
      [
        {
          category: "词类活用",
          label: "形容词作名词",
          quote: "方正之不容也",
          explanation: "「方正」指端方正直的人，形容词作名词；上文的「明」「邪曲」「公」也是形容词作名词。"
        },
        {
          category: "特殊句式",
          label: "被动句",
          quote: "信而见疑，忠而被谤",
          explanation: "「见」「被」都表被动，意思是诚实却被怀疑，忠心却遭到诽谤。"
        },
        {
          category: "古今异义",
          label: "古今异义",
          quote: "人穷则反本",
          explanation: "「穷」在古汉语中多指处境困窘、走投无路，不是「贫穷」；「反本」即追念本源。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "文学典籍",
          quote: "《国风》好色而不淫，《小雅》怨诽而不乱",
          explanation: "《国风》《小雅》都是《诗经》的组成部分。「好色」指描写男女之情，「不淫」指不过分；「怨诽」指讽刺怨恨，「不乱」指不违背礼法。"
        },
        {
          category: "词类活用",
          label: "名词作状语",
          quote: "上称帝喾，下道齐桓",
          explanation: "「上」「下」以及后文的「中」都是方位名词作状语，分别译为「向上」「向下」「往中间」。"
        }
      ],
      [
        {
          category: "词类活用",
          label: "名词作状语",
          quote: "蝉蜕于浊秽",
          explanation: "「蝉」是名词作状语，意思是「像蝉蜕壳一样」，形象写出屈原摆脱污浊环境。"
        },
        {
          category: "特殊句式",
          label: "判断句",
          quote: "皭然泥而不滓者也",
          explanation: "「……者也」表判断，意思是（屈原）是洁白超拔、身处污泥而不被污染的人。"
        }
      ]
    ]
  },
  "art_xb2_02": {
    gist: "这段写苏武被匈奴扣留后的遭遇：先被关进地窖断水断粮，他啃雪吞毡毛撑着不死；又被迁到北海放公羊，说等公羊产奶才放他回去。他在那儿挖野鼠、收草籽活命，始终拄着汉朝符节放牧，节上的毛都掉光了。十九年后回国，须发全白。",
    paragraphGists: [
      "单于见硬的不行，就把苏武扔进大窖里不给吃喝。苏武卧雪吞毡，几天没死，匈奴以为神；于是把他迁到北海，让他放公羊，说羊产奶才放归。",
      "北海没粮食，苏武挖野鼠、收草籽充饥，仍拄着汉节放羊，节旄都掉光了。几年后於靬王欣赏他的手艺，给他衣食；於靬王死后，李陵又到海上为他设酒。",
      "收束全段：苏武在匈奴共十九年，出去时正当壮年，回来时胡须头发全白了，一句话写尽漫长岁月和坚守的代价。"
    ],
    paragraphNotes: [
      [
        {
          category: "词类活用",
          label: "使动用法",
          quote: "单于愈益欲降之",
          explanation: "「降」本是不及物动词，这里作使动用，意思是「使他投降」。"
        },
        {
          category: "词类活用",
          label: "名词作动词",
          quote: "天雨雪",
          explanation: "「雨」本是名词，这里作动词，读 yù，意思是「下（雪）」。"
        },
        {
          category: "词类活用",
          label: "名词作动词",
          quote: "羝乳乃得归",
          explanation: "「乳」本是名词，这里作动词，意思是「生子、产奶」。"
        }
      ],
      [
        {
          category: "词类活用",
          label: "名词作动词",
          quote: "杖汉节牧羊",
          explanation: "「杖」本是名词（拐杖），这里作动词，意思是「拄着、拿着」。"
        },
        {
          category: "词类活用",
          label: "名词作动词",
          quote: "武能网纺缴，檠弓弩",
          explanation: "「网」意为结网；「檠」本指矫正弓弩的器具，这里作动词，意为用檠矫正弓弩。"
        },
        {
          category: "文化常识",
          label: "古代使节",
          quote: "汉节",
          explanation: "「节」是古代使臣出使时所持的凭证，用竹竿制成，上缀牦牛尾（节旄），象征朝廷权威。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "强壮",
          explanation: "这里指壮年（苏武出使时约四十岁），和现代汉语形容身体健壮的意思不同。"
        }
      ]
    ]
  },
  "art_xb2_03": {
    gist: "这段写秦始皇靠六代积累的国力统一天下，南取百越、北却匈奴，又焚书坑儒、收兵器铸金人，自以为关中险固、子孙万世。可一个平民发难，秦朝就土崩瓦解。贾谊由此下结论：秦亡不在实力不够，而在统一后不施仁义，攻和守的形势已经变了。",
    paragraphGists: [
      "先写始皇继承六代基业，以雷霆之势吞并诸侯、登上帝位，鞭笞天下，声威震动四海，把秦的极盛推到顶点。",
      "接着写对外武功：南取百越设郡，北派蒙恬筑长城、驱逐匈奴，胡人不敢南下牧马，勇士不敢拉弓报仇，四面都被压服。",
      "再写对内的高压：废先王之道、焚百家之书来愚弄百姓，毁名城、杀豪杰、收兵器铸成十二金人，削弱民间的反抗力量。",
      "然后写始皇的自信：以华山为城、黄河为池，良将劲弩守要害，自以为关中固若金汤，是子孙万世的基业。这里铺得越满，后面的崩塌越刺眼。",
      "最后陡然转折：这样强大的秦，被一个平民发难就宗庙尽毁、身死国亡。贾谊点明原因——不施仁义，攻守之势已经不同，这就是全文的结论。"
    ],
    paragraphNotes: [
      [
        {
          category: "词类活用",
          label: "使动用法",
          quote: "吞二周而亡诸侯",
          explanation: "「亡」本是不及物动词，这里作使动用，意思是「使诸侯国灭亡」。"
        },
        {
          category: "文化常识",
          label: "地理称谓",
          quote: "制六合",
          explanation: "「六合」指天地四方（东、南、西、北、上、下），代指整个天下。"
        }
      ],
      [
        {
          category: "词类活用",
          label: "名词作状语",
          quote: "南取百越之地",
          explanation: "「南」是方位名词作状语，意思是「向南」；后文的「北筑长城」「南下」也是同样用法。"
        },
        {
          category: "词类活用",
          label: "使动用法",
          quote: "却匈奴七百余里",
          explanation: "「却」本是不及物动词（退却），这里作使动用，意思是「使匈奴退却（击退匈奴）」。"
        }
      ],
      [
        {
          category: "词类活用",
          label: "使动用法",
          quote: "以愚黔首",
          explanation: "「愚」本是形容词，这里作使动用，意思是「使百姓愚昧」；后文「以弱天下之民」中「弱」也是使动。"
        },
        {
          category: "古今异义",
          label: "古今异义",
          quote: "收天下之兵",
          explanation: "「兵」在先秦两汉多指兵器、武器，不是现代的士兵。"
        },
        {
          category: "文化常识",
          label: "古代称谓",
          quote: "黔首",
          explanation: "战国和秦代对普通百姓的称呼，因为平民用黑巾包头，故称「黔首」（黔，黑色）。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "因河为池",
          explanation: "「河」在古代专指黄河，「池」指护城河，整句意思是依靠黄河作为护城河。"
        },
        {
          category: "特殊句式",
          label: "判断句",
          quote: "子孙帝王万世之业也",
          explanation: "「……也」表判断，意思是（关中）是子孙称帝称王万世传下去的基业。"
        }
      ],
      [
        {
          category: "词类活用",
          label: "使动用法",
          quote: "序八州而朝同列",
          explanation: "「序」意为使……有序排列；「朝」是使动用法，意为「使同列诸侯前来朝拜」。"
        },
        {
          category: "特殊句式",
          label: "被动句",
          quote: "身死人手，为天下笑者",
          explanation: "「为」表被动，意思是死在别人手里，被天下人耻笑。"
        },
        {
          category: "特殊句式",
          label: "宾语前置",
          quote: "仁义不施",
          explanation: "「不施仁义」的倒装，宾语「仁义」前置以强调，意思是「不施行仁义」。"
        }
      ]
    ]
  },
  "art_xb2_04": {
    gist: "欧阳修借后唐庄宗李存勖的成败说事：庄宗牢记父亲遗命，出生入死灭掉仇敌，何等意气风发；天下安定后却沉溺享乐，几十个伶人就把国家搞垮了。文章由此提出「忧劳兴国、逸豫亡身」，告诫人们祸患往往从小处积累，聪明勇敢的人也常栽在自己迷恋的东西上。",
    paragraphGists: [
      "开篇提出论点：盛衰之理，虽说是天命，难道不是人事吗？推究庄宗得天下和失天下的原因，就可以明白。",
      "这一句是全文的议论核心：勤劳忧患能让国家兴盛，安逸享乐会让自己败亡。它承接前文庄宗先盛后衰的对比，把具体史事上升为普遍道理。",
      "结尾再推一层：灾祸常由细小疏忽累积而成，有智有勇的人多半被自己沉迷的东西困住，何止是伶人误国。这一句把话题从史事扩展到对所有当权者的告诫。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "人事",
          explanation: "这里指人的作为、人为的努力，和现代指工作岗位或人情世故不同。"
        }
      ],
      [
        {
          category: "特殊句式",
          label: "状语后置",
          quote: "系燕父子以组",
          explanation: "介词结构「以组」（用绳索）放在动词「系」后面，翻译时提前：用绳索捆绑燕王父子。"
        },
        {
          category: "词类活用",
          label: "名词作动词",
          quote: "函梁君臣之首",
          explanation: "「函」本是名词（木匣），这里作动词，意思是「用木匣装盛」。"
        },
        {
          category: "词类活用",
          label: "名词作状语",
          quote: "一夫夜呼，乱者四应",
          explanation: "「夜」意为「在夜里」，「四」意为「从四面」，「仓皇东出」的「东」意为「向东」，都是名词作状语。"
        },
        {
          category: "词类活用",
          label: "使动用法",
          quote: "忧劳可以兴国，逸豫可以亡身",
          explanation: "「兴」「亡」都是使动用法，分别是「使国家兴盛」「使自身灭亡」。"
        }
      ],
      [
        {
          category: "特殊句式",
          label: "被动句",
          quote: "为天下笑",
          explanation: "「为」表被动，意思是「被天下人耻笑」。"
        },
        {
          category: "特殊句式",
          label: "被动句",
          quote: "智勇多困于所溺",
          explanation: "「于」表被动，「困于所溺」即「被自己沉迷的事物所困住」。"
        }
      ]
    ]
  },
  "art_xb2_recite_01": {
    gist: "这首诗写边塞征战。开头写将士辞家出征、气势昂扬，越往后越沉痛：士兵在前方拼死，将军帐里还在歌舞；深秋大漠、孤城落日，守军越打越少；家中妻子断肠，征人回头也望不见故乡。结尾感叹沙场之苦，怀念爱兵如子的李广。",
    paragraphGists: [
      "这一联把前后方放在一起对照：士兵在阵前死伤过半，将军帐下还在歌舞升平。一句写尽军中苦乐不均，是全诗最锋利的讽刺。",
      "镜头转到战场：深秋大漠草都枯了，孤城落日下能战的兵越来越少，写出边塞的荒凉和战事的惨烈。",
      "结尾以感叹收束：沙场征战这样苦，人们至今还怀念李广那样的良将。言外之意是当今天子用人不当、将帅不恤士卒。"
    ],
    paragraphNotes: [
      [],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "穷秋",
          explanation: "「穷」这里是「尽、深」的意思，「穷秋」指深秋，不是贫穷的秋天。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "历史典故",
          quote: "李将军",
          explanation: "指西汉名将李广。他爱惜士兵、与士卒同甘共苦，诗中用来反衬当时唐军将领的不恤士卒。"
        }
      ]
    ]
  },
  "art_xb2_recite_02": {
    gist: "这首诗专写李凭弹箜篌的技艺。深秋一弹，空山流云都凝住不动，湘妃素女也发愁。中间用玉石碎裂、凤凰鸣叫、芙蓉泣露、香兰含笑来形容乐声；再写乐声震破补天的石头、引来秋雨，连神妪、老鱼、瘦蛟都跟着动起来。结尾写月宫吴刚、玉兔听得入神，彻夜不眠。",
    paragraphGists: [
      "这两句用四种物象来比乐声：像昆仑玉碎那样清脆，像凤凰鸣叫那样嘹亮，像芙蓉泣露那样幽怨，又像香兰含笑那样和悦，把抽象的音乐写得看得见摸得着。",
      "这两句把想象推到天上：乐声冲到女娲补天的地方，震破石头，惹下秋雨，极言其激越震撼。下文写神灵鱼龙都被音乐打动，都是由这一句生发开去。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "地理物产",
          quote: "昆山",
          explanation: "指昆仑山，古代以出产美玉著名，诗中用「昆山玉碎」比喻箜篌声清脆悦耳。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "神话典故",
          quote: "女娲炼石补天",
          explanation: "古代神话中女娲炼五色石补天，诗人借此夸张形容箜篌乐声高亢激越，直冲云霄。"
        }
      ]
    ]
  },
  "art_xb2_recite_03": {
    gist: "诗人由锦瑟的五十根弦起兴，一弦一柱都让他想起逝去的年华。中间连用庄周梦蝶、望帝化鹃、鲛人泣珠、蓝田玉烟四个典故，写人生如梦、哀怨难明、美好又迷离。最后说这些情感何必等到日后追忆，当时就已经惘然若失了。",
    paragraphGists: [
      "开头借锦瑟发问：好端端的瑟为什么有五十根弦？一弦一柱都勾起对青春年华的追想。全诗的怅惘由此起头。",
      "中间两联四个典故叠在一起：庄周梦蝶说不清是梦是醒，望帝化鹃寄托哀怨，沧海月明是鲛人泪珠，蓝田日暖是良玉生烟。意象华美又朦胧，把说不出的怅恨都化进画面里。",
      "结尾直抒：这种情感哪里要等到以后追忆才觉可惜，就在当时已经茫然若失了。一句收住全篇，把怅惘推到更深一层。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "古代乐器",
          quote: "锦瑟",
          explanation: "绘有华丽花纹的瑟。传说古瑟原本五十弦，因声音过于悲哀被黄帝劈为二十五弦。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "历史典故",
          quote: "庄生晓梦迷蝴蝶",
          explanation: "出自《庄子·齐物论》，庄周梦见自己变成蝴蝶，醒后分不清是自己梦蝴蝶还是蝴蝶梦自己，常用来写人生如梦的迷惘。"
        },
        {
          category: "文化常识",
          label: "神话典故",
          quote: "望帝春心托杜鹃",
          explanation: "相传战国时蜀国君主望帝（杜宇）退位后魂化为杜鹃鸟，春夜悲啼，常用来寄托哀怨思归之情。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "可待",
          explanation: "「可待」在这里是「岂待、哪里需要等到」的反问语气，不是「可以等待」。"
        }
      ]
    ]
  },
  "art_xb2_recite_04": {
    gist: "陆游晚年回顾一生。年轻时北望中原意气如山，曾在雪夜乘楼船守瓜洲、秋风中骑马战大散关，何等豪迈。可如今自许为国之长城却一事无成，镜中鬓发已白。想到诸葛亮《出师表》名垂后世，感叹千年来谁能与他相比，也暗含自己报国无门的悲愤。",
    paragraphGists: [
      "这一联用两组画面回忆当年的抗金经历：雪夜楼船守瓜洲渡，秋风铁马战大散关。名词堆叠、不靠动词，却把军旅的雄壮气势全写出来了。",
      "后两句从回忆跌回现实：自比塞上长城却白白落空，镜中两鬓已经斑白；再抬出诸葛亮的《出师表》，感叹千载之下无人能比。既是赞古人，也是自伤壮志未酬。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "古代战具",
          quote: "楼船",
          explanation: "古代高大的战船，船上建有重楼，适合水战；「瓜洲渡」和「大散关」分别是宋金对峙的东西两处要地。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "历史典故",
          quote: "塞上长城",
          explanation: "南朝名将檀道济自称「万里长城」，陆游借此典故自比，感叹自己空有抗金报国之志却报国无门。"
        },
        {
          category: "文化常识",
          label: "历史典籍",
          quote: "出师一表",
          explanation: "指三国时诸葛亮北伐前所写的《出师表》；「伯仲」原指兄弟排行，引申为不相上下。"
        }
      ]
    ]
  },
  "art_xb3_01": {
    gist: "这是一首弃妇诗。女子回忆当初「氓」抱着布来求婚，她送他过淇水，约好秋天成亲；婚后她操持家务、吃苦耐劳，男子却变了心，兄弟还嘲笑她。她用桑叶由茂盛到枯黄比喻感情由盛转衰，劝女子别沉溺于爱情，最后决绝地说：既然你不念旧情，那就算了。",
    paragraphGists: [
      "这一章用桑叶未落、润泽鲜亮起兴，比喻女子年轻貌美、感情正浓；接着以斑鸠贪吃桑葚会醉作比，劝女子不要沉溺情爱，因为男子抽身容易，女子陷进去就难自拔。",
      "结尾回忆当年的誓言说得那么诚恳，没想到他会变心。既然他不念从前，那也就算了，一句话斩断情丝，写出女子痛定之后的决绝。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "无与士耽",
          explanation: "「无」通「毋」，不要；「耽」指沉溺、迷恋，意思是不要和男子过度沉溺于情爱。"
        }
      ],
      [
        {
          category: "特殊句式",
          label: "宾语前置",
          quote: "反是不思",
          explanation: "正常语序是「不思反是」，为了强调「反是」（违背誓言这件事），把宾语提到动词「思」前面。"
        }
      ]
    ]
  },
  "art_xb3_02": {
    gist: "屈原自述身世：他是古帝高阳氏的后裔，父亲叫伯庸，自己生在不凡的日子，父亲给他取了美好的名字。他强调自己既有内在美德，又注重后天修养，披着江离、白芷，把秋兰编成佩饰。接着感叹时光飞逝、草木零落，怕美人迟暮，所以想趁壮年弃秽修善，驾骏马在前引路。",
    paragraphGists: [
      "先说自己的「内美」与「修能」：天生资质好，还不断修养；再写身披香草、佩戴秋兰，用香草象征高洁品德。这是屈原自我形象的定调。",
      "由自身转向时光：日月匆匆不停，春秋更替，草木都会凋零，因而担心美人迟暮。这份忧虑既是惜时，也暗含对君王和国事的担忧，为下文「乘骐骥」「道夫先路」作铺垫。"
    ],
    paragraphNotes: [
      [
        {
          category: "特殊句式",
          label: "状语后置",
          quote: "又重之以修能",
          explanation: "「以修能」放在动词「重之」后面，意思是「再加上美好的才干和修养」。"
        },
        {
          category: "文化常识",
          label: "楚辞意象",
          quote: "江离与辟芷",
          explanation: "「江离」「白芷」「秋兰」都是古代香草，屈原在诗中习惯用香草比喻高洁的品德。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "恐美人之迟暮",
          explanation: "「美人」在《离骚》中常指代贤德的君王或有美德的理想人物，不是单纯指美貌女子。"
        }
      ]
    ]
  },
  "art_xb3_03": {
    gist: "这是汉乐府长篇叙事诗。刘兰芝嫁到焦家，勤劳贤惠却被婆婆嫌弃赶回娘家，焦仲卿与她约定暂别后再接回；兰芝被兄长逼嫁，两人约定同死，最后双双殉情。结尾写两家合葬，坟上松柏梧桐枝叶交错，树中飞出鸳鸯，寄托人们对这对夫妻的同情和祝愿。",
    paragraphGists: [
      "这是兰芝临别时对仲卿的表白：你像磐石，我像蒲苇，蒲苇柔韧不断，磐石坚定不移。两个比喻表明心志，也为后文两人以死守约埋下伏笔。",
      "结尾写合葬后的景象：坟旁松柏梧桐枝叶相连，树中飞出一对鸳鸯相向而鸣。这是浪漫的收束，用美好的幻象安慰读者，也让悲剧更打动人。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "磐石无转移",
          explanation: "「转移」这里指改变、动摇，不像现代汉语多指位置移动或工作调动。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "叶叶相交通",
          explanation: "「交通」在古汉语中是「交错相通」的意思，这里指树叶互相交叠，不是现代的交通运输。"
        }
      ]
    ]
  },
  "art_xb3_04": {
    gist: "李白用夸张的笔法写蜀道之难。一开头就惊呼「危乎高哉」，说蜀道比登天还难；接着写太白鸟道、五丁开山，写山高得连六龙驾日都要绕行，黄鹤飞不过、猿猱也发愁。再写悲鸟子规、连峰绝壁、飞湍瀑布的险恶，最后落到剑阁易守难攻，提醒人们蜀地容易割据作乱，不如早点回家。",
    paragraphGists: [
      "开篇一声惊叹破空而来，直接点题「蜀道之难，难于上青天」；随后追溯蚕丛鱼凫开国的渺茫和五丁开山的神话，给蜀道蒙上传奇色彩。",
      "这一段写山之高险：上有六龙都要回转的高峰，下有冲波逆折的激流，黄鹤飞不过，猿猱也愁攀援；青泥岭百步九折，人在上面伸手可摸星辰，只能抚胸长叹。",
      "再写沿途的荒凉惊险：悲鸟在古木上哀号，子规在月夜里啼叫，令人愁绝；山峰离天不到一尺，枯松倒挂绝壁，飞瀑争喧，水石相击如万壑雷鸣。",
      "最后写剑阁的险要：一夫当关万夫莫开，守将若不是亲信就会变成豺狼；蜀地虎蛇横行、杀人如麻，所以锦城虽好不如早回家。结尾再次咏叹蜀道之难，余音不绝。"
    ],
    paragraphNotes: [
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "危乎高哉",
          explanation: "「危」在古汉语中常指「高」，「危乎高哉」就是「好高啊」，不是现代的危险。"
        },
        {
          category: "特殊句式",
          label: "状语后置",
          quote: "难于上青天",
          explanation: "「于上青天」放在形容词「难」后面，表示比较，意思是「比上青天还要难」。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "神话典故",
          quote: "六龙回日",
          explanation: "古代神话传说太阳神乘着六条龙拉的车子在天上行走，这里说山高得连太阳车都要绕道而行。"
        },
        {
          category: "词类活用",
          label: "为动用法",
          quote: "猿猱欲度愁攀援",
          explanation: "「愁」这里是「为……发愁」，意思是连善于爬山的猿猴想要越过也为攀援发愁。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "去天不盈尺",
          explanation: "「去」在古汉语中是「距离」的意思，「去天不盈尺」即距离天不满一尺。"
        },
        {
          category: "词类活用",
          label: "使动用法",
          quote: "砯崖转石万壑雷",
          explanation: "「转」这里是使动用法，意思是「使石头滚动」。"
        }
      ],
      []
    ]
  },
  "art_xb3_05": {
    gist: "杜甫到成都武侯祠凭吊诸葛亮。先写祠堂在锦官城外柏树森森，阶前碧草自生自绿、叶间黄鹂空自啼鸣，透出人去祠空的冷清；再追念诸葛亮三顾出山、辅佐两朝的功业和忠心，最后叹他出师未捷身先死，让后世英雄都为之落泪。",
    paragraphGists: [
      "前四句写寻访祠堂：地点在锦官城外柏树浓密处，阶前碧草自绿，叶间黄鹂空自啼鸣。用「自」「空」二字，写出无人凭吊的寂寞。",
      "后四句转入怀古：赞刘备三顾、诸葛亮两朝开济的功业与忠心，又痛惜他北伐未成身先死。既是写诸葛亮，也寄托了杜甫自己壮志难酬的感慨。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "古代地名",
          quote: "锦官城",
          explanation: "成都的别称。汉代曾在成都设置锦官管理织锦事务，后人因此把成都叫做锦官城。"
        }
      ],
      [
        {
          category: "文化常识",
          label: "历史典故",
          quote: "三顾频烦",
          explanation: "指东汉末年刘备三次亲自到隆中茅庐拜访诸葛亮，请他出山共商天下大计。"
        },
        {
          category: "古今异义",
          label: "古今异义",
          quote: "两朝开济",
          explanation: "「开」指开创蜀汉基业（刘备朝），「济」指扶助渡过危难（刘禅朝），两字概括诸葛亮辅佐父子两代的事迹。"
        }
      ]
    ]
  },
  "art_xb3_06": {
    gist: "这首词写杭州的繁华美丽。上片总写钱塘自古是东南形胜、三吴都会：烟柳画桥、风帘翠幕、十万人家，钱塘江潮怒卷霜雪，市场上珠宝罗绮争奢斗富。下片写西湖：重湖叠山、三秋桂子、十里荷花，晴天羌笛、夜里菱歌，钓叟莲娃都欢欢喜喜。最后说要把这样的好景画下来，带回朝廷夸耀。",
    paragraphGists: [
      "上片先总写杭州的地位和繁华：地理优越、自古富庶，再铺开烟柳画桥、风帘翠幕、十万人家。下文写江潮和市场，都是在这幅全景上添细节。",
      "下片转到西湖：湖山重叠清丽，秋天的桂花、夏天的荷花各有胜景；晴天有羌笛、夜里有菱歌，老人孩子都乐在其中，写尽杭州人的闲适生活。"
    ],
    paragraphNotes: [
      [
        {
          category: "文化常识",
          label: "地理称谓",
          quote: "三吴都会",
          explanation: "「三吴」一般指吴郡、吴兴、会稽三地（今苏南、浙北一带），「钱塘」是杭州的古称。"
        }
      ],
      [
        {
          category: "古今异义",
          label: "古今异义",
          quote: "三秋桂子",
          explanation: "「三秋」既可指秋季（农历七、八、九月），也常特指桂花盛开的九月。"
        },
        {
          category: "文化常识",
          label: "古代乐器",
          quote: "羌管",
          explanation: "即羌笛，古代流传自西部羌族的横吹管乐器，音色清越。"
        }
      ]
    ]
  }
};

export const phonetics3: Record<string, PhoneticsEntry[]> = {
  "art_xb1_05": [
    { word: "瓠", pinyin: "hù", context: ["大瓠之种", "瓠落无所容"], meaning: "葫芦" },
    {
      word: "龟",
      pinyin: "jūn",
      meaning: "同「皲」，皮肤受冻开裂；不龟手即手不生冻疮",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "皲",
        originalMeaning: "指龟类动物，读 guī",
        contextMeaning: "同「皲」，皮肤受冻开裂",
        exampleQuote: "宋人有善为不龟手之药者"
      }
    },
    { word: "洴澼絖", pinyin: "píng pì kuàng", meaning: "在水中漂洗丝絮" },
    { word: "鬻", pinyin: "yù", meaning: "卖" },
    { word: "掊", pinyin: "pǒu", meaning: "击破，砸烂" },
    { word: "呺", pinyin: "xiāo", meaning: "呺然，空虚而巨大的样子" },
    {
      word: "五石",
      pinyin: "wǔ dàn",
      meaning: "五石，容量单位，十斗为一石",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "石（dàn）",
        originalMeaning: "本义为石头，读 shí",
        contextMeaning: "破读为 dàn，古代容量单位，十斗为一石",
        exampleQuote: "我树之成而实五石"
      }
    },
    { word: "樽", pinyin: "zūn", meaning: "本指酒器，这里指系在腰间渡水的葫芦，即腰舟" }
  ],
  "art_xb1_06": [
    { word: "焉", pinyin: "yān", meaning: "于是，才" },
    { word: "亏", pinyin: "kuī", meaning: "损害" },
    {
      word: "恶",
      pinyin: "wū",
      meaning: "同「乌」，怎么、哪里",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "乌",
        originalMeaning: "常用义为凶恶、厌恶，读 è 或 wù",
        contextMeaning: "同「乌」，疑问代词，怎么、哪里",
        exampleQuote: "恶施不孝"
      }
    },
    {
      word: "亡",
      pinyin: "wú",
      meaning: "同「无」，没有",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "无",
        originalMeaning: "常用义为逃跑、灭亡，读 wáng",
        contextMeaning: "同「无」，没有",
        exampleQuote: "故盗贼有亡"
      }
    },
    {
      word: "当",
      pinyin: "cháng",
      context: "当察乱之所自起",
      meaning: "同「尝」，尝试",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "尝",
        originalMeaning: "常用义为应当、面对，读 dāng",
        contextMeaning: "同「尝」，尝试",
        exampleQuote: "当察乱之所自起"
      }
    },
    { word: "贼", pinyin: "zéi", context: ["乱臣贼子", "贼其君"], meaning: "伤害，残害" }
  ],
  "art_xb1_recite_01": [
    { word: "袍", pinyin: "páo", meaning: "长衣，这里指战袍" },
    {
      word: "泽",
      pinyin: "zé",
      meaning: "同「襗」，贴身的内衣",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "襗",
        originalMeaning: "本义为聚水之地、光泽",
        contextMeaning: "同「襗」，贴身穿的内衣",
        exampleQuote: "岂曰无衣？与子同泽"
      }
    },
    { word: "戈", pinyin: "gē", meaning: "古代长柄兵器" },
    { word: "戟", pinyin: "jǐ", meaning: "古代一种合戈、矛为一体的兵器" },
    { word: "偕", pinyin: "xié", meaning: "一同，一起" },
    {
      word: "裳",
      pinyin: "cháng",
      meaning: "下衣，这里指战裙",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "裳（cháng）",
        originalMeaning: "现代多读轻声 shang（衣裳）",
        contextMeaning: "古音读 cháng，指古代下身穿着的战裙、下衣",
        exampleQuote: "岂曰无衣？与子同裳"
      }
    }
  ],
  "art_xb1_recite_02": [
    { word: "滟滟", pinyin: "yàn yàn", meaning: "波光闪动、水光荡漾的样子" },
    { word: "霰", pinyin: "xiàn", meaning: "小冰粒，这里形容月光下的花林" },
    { word: "汀", pinyin: "tīng", meaning: "水边平地、沙洲" },
    { word: "纤尘", pinyin: "xiān chén", meaning: "细微的灰尘" },
    { word: "芳甸", pinyin: "fāng diàn", meaning: "花草丛生的郊野" },
    {
      word: "裴回",
      pinyin: "péi huái",
      meaning: "同「徘徊」，来回移动",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "徘徊",
        originalMeaning: "「裴」本为姓氏或长衣貌，「回」为旋转",
        contextMeaning: "同「徘徊」，来回移动、流连不前",
        exampleQuote: "可怜楼上月裴回"
      }
    },
    { word: "砧", pinyin: "zhēn", meaning: "捣衣石" },
    { word: "碣石", pinyin: "jié shí", meaning: "山名，在今河北昌黎一带" },
    {
      word: "扁舟",
      pinyin: "piān zhōu",
      meaning: "小船",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "扁（piān）",
        originalMeaning: "常见义为平而薄，读 biǎn",
        contextMeaning: "破读为 piān，意为小，扁舟即小船",
        exampleQuote: "谁家今夜扁舟子"
      }
    }
  ],
  "art_xb1_recite_03": [
    {
      word: "将进酒",
      pinyin: "qiāng jìn jiǔ",
      meaning: "请饮酒；将，请",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "请",
        originalMeaning: "「将」常用义为将要、带领，读 jiāng 或 jiàng",
        contextMeaning: "古乐府旧题，「将」破读为 qiāng，意为请",
        exampleQuote: "将进酒，杯莫停"
      }
    },
    { word: "樽", pinyin: "zūn", meaning: "酒杯" },
    { word: "馔玉", pinyin: "zhuàn yù", meaning: "珍贵精美的饮食" },
    { word: "会须", pinyin: "huì xū", meaning: "应当，应该" },
    { word: "恣", pinyin: "zì", meaning: "放纵，尽情" },
    { word: "谑", pinyin: "xuè", meaning: "开玩笑，戏谑" },
    { word: "沽", pinyin: "gū", meaning: "买" },
    { word: "裘", pinyin: "qiú", meaning: "皮衣" }
  ],
  "art_xb1_recite_04": [
    { word: "思量", pinyin: "sī liáng", meaning: "思念，想念" },
    { word: "鬓", pinyin: "bìn", meaning: "脸两旁靠近耳朵的头发" },
    { word: "轩", pinyin: "xuān", meaning: "有窗的小屋，这里指小房间" },
    { word: "料得", pinyin: "liào dé", meaning: "料想，想来" },
    { word: "冈", pinyin: "gāng", meaning: "低而平的山脊；短松冈指长着矮松的山冈" }
  ],
  "art_xb2_01": [
    { word: "惨怛", pinyin: "cǎn dá", meaning: "忧伤，悲痛" },
    {
      word: "离",
      pinyin: "lí",
      context: "犹离忧也",
      meaning: "同「罹」，遭受",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "罹",
        originalMeaning: "常用义为离开、分离",
        contextMeaning: "同「罹」，遭受、遭遇",
        exampleQuote: "离骚者，犹离忧也"
      }
    },
    {
      word: "反本",
      pinyin: "fǎn běn",
      meaning: "追念本源；反，同「返」",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "返",
        originalMeaning: "「反」常用义为翻转、相反",
        contextMeaning: "同「返」，返回、追念本源",
        exampleQuote: "人穷则反本"
      }
    },
    { word: "帝喾", pinyin: "dì kù", meaning: "传说中的上古帝王，五帝之一" },
    { word: "靡", pinyin: "mǐ", meaning: "没有，无不" },
    {
      word: "见",
      pinyin: "xiàn",
      context: ["靡不毕见", "举类迩而见义远"],
      meaning: "同「现」，显现、显露",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "现",
        originalMeaning: "常用义为看见，读 jiàn",
        contextMeaning: "同「现」，显现、表现",
        exampleQuote: "靡不毕见"
      }
    },
    {
      word: "指",
      pinyin: "zhǐ",
      context: "其指极大",
      meaning: "同「旨」，主旨、旨趣",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "旨",
        originalMeaning: "常用义为手指、指向",
        contextMeaning: "同「旨」，主旨、意图",
        exampleQuote: "其称文小而其指极大"
      }
    },
    { word: "迩", pinyin: "ěr", meaning: "浅近" },
    {
      word: "间",
      pinyin: "jiàn",
      meaning: "离间，挑拨",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "间（jiàn）",
        originalMeaning: "常用义为中间、空间，读 jiān",
        contextMeaning: "破读为 jiàn，动词，离间、挑拨",
        exampleQuote: "谗人间之，可谓穷矣"
      }
    },
    { word: "濯淖", pinyin: "zhuó nào", meaning: "污泥浊水" },
    { word: "皭然", pinyin: "jiào rán", meaning: "洁白干净的样子" },
    {
      word: "泥",
      pinyin: "niè",
      context: "泥而不滓",
      meaning: "同「涅」，染黑、污染",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "涅",
        originalMeaning: "常用义为泥土、淤泥，读 ní",
        contextMeaning: "同「涅」，染黑，引申为被污染",
        exampleQuote: "皭然泥而不滓者也"
      }
    },
    { word: "滓", pinyin: "zǐ", meaning: "污浊，污染" }
  ],
  "art_xb2_02": [
    {
      word: "单于",
      pinyin: "chán yú",
      meaning: "匈奴君主的称号",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "单（chán）",
        originalMeaning: "「单」常用义为单个、单薄，读 dān",
        contextMeaning: "专名破读为 chán，单于即匈奴最高首领的称号",
        exampleQuote: "律知武终不可胁，白单于"
      }
    },
    { word: "啮", pinyin: "niè", meaning: "咬，啃" },
    {
      word: "旃",
      pinyin: "zhān",
      meaning: "同「毡」，毛毡",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "毡",
        originalMeaning: "本指赤色曲柄旗",
        contextMeaning: "同「毡」，用兽毛压制成的毛毡",
        exampleQuote: "武卧啮雪，与旃毛并咽之"
      }
    },
    { word: "羝", pinyin: "dī", meaning: "公羊" },
    { word: "廪食", pinyin: "lǐn shí", meaning: "官府供给的粮食" },
    {
      word: "去",
      pinyin: "jǔ",
      meaning: "同「弆」，收藏，储藏",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "弆",
        originalMeaning: "常用义为离开、前往，读 qù",
        contextMeaning: "同「弆」（jǔ），收藏、储藏",
        exampleQuote: "掘野鼠去草实而食之"
      }
    },
    { word: "节旄", pinyin: "jié máo", meaning: "符节上装饰的牦牛尾" },
    { word: "於靬", pinyin: "wū jiān", meaning: "匈奴王的称号" },
    { word: "弋射", pinyin: "yì shè", meaning: "用带绳的箭射猎" }
  ],
  "art_xb2_03": [
    { word: "余烈", pinyin: "yú liè", meaning: "遗留下来的功业" },
    { word: "鞭笞", pinyin: "biān chī", meaning: "用鞭子抽打，这里指奴役、统治" },
    { word: "藩篱", pinyin: "fān lí", meaning: "篱笆，这里比喻边防屏障" },
    { word: "黔首", pinyin: "qián shǒu", meaning: "秦代对百姓的称呼" },
    { word: "隳", pinyin: "huī", meaning: "毁坏" },
    { word: "锋镝", pinyin: "fēng dí", meaning: "刀刃和箭头，泛指兵器" },
    { word: "崤函", pinyin: "xiáo hán", meaning: "崤山和函谷关，秦地的险要屏障" },
    {
      word: "有",
      pinyin: "yòu",
      context: "百有余年矣",
      meaning: "同「又」，用于整数和零数之间",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "又",
        originalMeaning: "常用义为拥有、存在，读 yǒu",
        contextMeaning: "同「又」，用于整数和零数之间",
        exampleQuote: "百有余年矣"
      }
    },
    {
      word: "万乘",
      pinyin: "wàn shèng",
      meaning: "万辆兵车，形容国力强大；乘，兵车",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "乘（shèng）",
        originalMeaning: "常用义为乘坐、搭乘，读 chéng",
        contextMeaning: "破读为 shèng，古代一车四马为一乘，万乘指万辆兵车",
        exampleQuote: "然秦以区区之地，致万乘之势"
      }
    }
  ],
  "art_xb2_04": [
    { word: "逸豫", pinyin: "yì yù", meaning: "安逸享乐" },
    { word: "忽微", pinyin: "hū wēi", meaning: "极细小的事" },
    { word: "所溺", pinyin: "suǒ nì", meaning: "沉迷、迷恋的事物" },
    { word: "伶人", pinyin: "líng rén", meaning: "古代宫廷中的乐工、艺人" },
    { word: "仇雠", pinyin: "chóu chóu", meaning: "仇敌" },
    { word: "系", pinyin: "xì", meaning: "捆绑" },
    { word: "组", pinyin: "zǔ", meaning: "丝带、绳索，这里指捆绑用的绳" },
    { word: "函", pinyin: "hán", meaning: "用木匣装，这里指装盛" },
    { word: "抑", pinyin: "yì", meaning: "还是，或者" }
  ],
  "art_xb2_recite_01": [
    { word: "摐", pinyin: "chuāng", meaning: "敲击；摐金即敲击金钲" },
    { word: "旌旆", pinyin: "jīng pèi", meaning: "旗帜" },
    { word: "逶迤", pinyin: "wēi yí", meaning: "曲折绵延的样子" },
    { word: "碣石", pinyin: "jié shí", meaning: "山名，在今河北昌黎一带" },
    { word: "校尉", pinyin: "xiào wèi", meaning: "古代武官名" },
    {
      word: "单于",
      pinyin: "chán yú",
      meaning: "匈奴君主的称号",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "单（chán）",
        originalMeaning: "「单」常用义为单个、单薄，读 dān",
        contextMeaning: "专名破读为 chán，单于即匈奴最高首领的称号",
        exampleQuote: "单于猎火照狼山"
      }
    },
    { word: "凭陵", pinyin: "píng líng", meaning: "依仗气势侵犯" },
    { word: "玉箸", pinyin: "yù zhù", meaning: "玉制筷子，这里比喻思妇的眼泪" },
    { word: "蓟北", pinyin: "jì běi", meaning: "蓟州以北，泛指北方边地" },
    { word: "飘飖", pinyin: "piāo yáo", meaning: "飘荡、遥远的样子" }
  ],
  "art_xb2_recite_02": [
    { word: "箜篌", pinyin: "kōng hóu", meaning: "古代一种弦乐器" },
    { word: "颓", pinyin: "tuí", meaning: "堆积、凝滞；凝云颓不流指流云凝止不动" },
    { word: "江娥", pinyin: "jiāng é", meaning: "指湘妃，传说舜死后她投湘水" },
    { word: "素女", pinyin: "sù nǚ", meaning: "传说中的神女，善鼓瑟" },
    { word: "昆山", pinyin: "kūn shān", meaning: "昆仑山，出产美玉" },
    { word: "神妪", pinyin: "shén yù", meaning: "女神，传说中善弹箜篌的成夫人" },
    { word: "吴质", pinyin: "wú zhì", meaning: "吴刚，传说中在月宫伐桂的人" },
    { word: "寒兔", pinyin: "hán tù", meaning: "月宫中的玉兔" }
  ],
  "art_xb2_recite_03": [
    { word: "瑟", pinyin: "sè", meaning: "古代一种弦乐器" },
    { word: "柱", pinyin: "zhù", meaning: "瑟上架弦的短木" },
    { word: "惘然", pinyin: "wǎng rán", meaning: "失意迷茫、若有所失的样子" },
    { word: "杜鹃", pinyin: "dù juān", meaning: "鸟名，相传为蜀帝杜宇魂魄所化" },
    { word: "沧海", pinyin: "cāng hǎi", meaning: "大海" },
    { word: "蓝田", pinyin: "lán tián", meaning: "山名，在今陕西，以产美玉著名" }
  ],
  "art_xb2_recite_04": [
    { word: "瓜洲", pinyin: "guā zhōu", meaning: "地名，在今江苏扬州南长江边" },
    { word: "大散关", pinyin: "dà sàn guān", meaning: "关名，在今陕西宝鸡西南" },
    {
      word: "塞上",
      pinyin: "sài shàng",
      meaning: "边塞；塞上长城，比喻守边御敌的将领",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "塞（sài）",
        originalMeaning: "常用义为堵塞、塞满，读 sāi 或 sè",
        contextMeaning: "破读为 sài，指边界险要之地、边关",
        exampleQuote: "塞上长城空自许"
      }
    },
    { word: "衰鬓", pinyin: "shuāi bìn", meaning: "稀疏花白的鬓发" },
    { word: "伯仲", pinyin: "bó zhǒng", meaning: "兄弟，引申为不相上下、可以相比" },
    { word: "名世", pinyin: "míng shì", meaning: "闻名于世" }
  ],
  "art_xb3_01": [
    { word: "氓", pinyin: "méng", meaning: "民，这里指诗中的男子" },
    { word: "蚩蚩", pinyin: "chī chī", meaning: "忠厚老实的样子" },
    { word: "愆期", pinyin: "qiān qī", meaning: "延误婚期" },
    { word: "垝垣", pinyin: "guǐ yuán", meaning: "坍坏的墙" },
    { word: "沃若", pinyin: "wò ruò", meaning: "润泽柔嫩的样子" },
    {
      word: "于",
      pinyin: "xū",
      context: "于嗟女兮",
      meaning: "同「吁」，叹词，相当于「唉」",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "吁",
        originalMeaning: "常用义为介词（在、对、向），读 yú",
        contextMeaning: "同「吁」，叹词，表示感叹",
        exampleQuote: "于嗟女兮，无与士耽"
      }
    },
    { word: "耽", pinyin: "dān", meaning: "沉迷，沉溺" },
    {
      word: "说",
      pinyin: "tuō",
      meaning: "同「脱」，解脱、脱身",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "脱",
        originalMeaning: "常用义为说话、劝说，读 shuō 或 shuì",
        contextMeaning: "同「脱」，解脱、脱身",
        exampleQuote: "士之耽兮，犹可说也"
      }
    },
    { word: "汤汤", pinyin: "shāng shāng", meaning: "水势浩大的样子" },
    { word: "咥", pinyin: "xì", meaning: "笑，这里指讥笑" },
    {
      word: "泮",
      pinyin: "pàn",
      meaning: "同「畔」，边际",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "畔",
        originalMeaning: "本义为散开、融解",
        contextMeaning: "同「畔」，边际、岸边",
        exampleQuote: "淇则有岸，隰则有泮"
      }
    }
  ],
  "art_xb3_02": [
    { word: "苗裔", pinyin: "miáo yì", meaning: "后代子孙" },
    { word: "孟陬", pinyin: "mèng zōu", meaning: "正月；陬，正月" },
    { word: "揆", pinyin: "kuí", meaning: "观察，揣度" },
    {
      word: "肇锡",
      pinyin: "zhào cì",
      meaning: "开始赐予；锡，同「赐」",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "赐",
        originalMeaning: "「锡」本义为金属锡，读 xī",
        contextMeaning: "同「赐」，赐予、赋予",
        exampleQuote: "肇锡余以嘉名"
      }
    },
    { word: "扈", pinyin: "hù", meaning: "披，楚地方言" },
    {
      word: "辟芷",
      pinyin: "pì zhǐ",
      meaning: "幽僻处的白芷；辟，同「僻」",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "僻",
        originalMeaning: "「辟」常用义为开辟、躲避，读 pì 或 bì",
        contextMeaning: "同「僻」，幽僻、偏远",
        exampleQuote: "扈江离与辟芷兮"
      }
    },
    { word: "纫", pinyin: "rèn", meaning: "连缀，把东西穿连起来" },
    {
      word: "汩",
      pinyin: "yù",
      meaning: "水流迅疾的样子，这里比喻时光飞逝",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "汩（yù）",
        originalMeaning: "常用义为水声或混乱，读 gǔ",
        contextMeaning: "破读为 yù，水流迅疾的样子，形容时光飞逝",
        exampleQuote: "汩余若将不及兮"
      }
    },
    { word: "搴", pinyin: "qiān", meaning: "拔取" },
    { word: "骐骥", pinyin: "qí jì", meaning: "骏马，比喻贤才" }
  ],
  "art_xb3_03": [
    { word: "磐石", pinyin: "pán shí", meaning: "厚而大的石头" },
    { word: "蒲苇", pinyin: "pú wěi", meaning: "蒲草和苇子，质地柔韧" },
    {
      word: "纫",
      pinyin: "rèn",
      meaning: "同「韧」，柔韧不易折断",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "韧",
        originalMeaning: "本义为引线穿针、连缀",
        contextMeaning: "同「韧」，柔韧、结实不易断",
        exampleQuote: "蒲苇纫如丝，磐石无转移"
      }
    },
    { word: "区区", pinyin: "qū qū", meaning: "诚挚，这里指真情实意" },
    { word: "见录", pinyin: "jiàn lù", meaning: "记着我，挂念我" },
    { word: "交通", pinyin: "jiāo tōng", meaning: "交错相通，这里指枝叶交叠" },
    { word: "彷徨", pinyin: "páng huáng", meaning: "徘徊不定" }
  ],
  "art_xb3_04": [
    { word: "噫吁嚱", pinyin: "yī xū xī", meaning: "惊叹词，表示惊异" },
    { word: "鱼凫", pinyin: "yú fú", meaning: "传说中古蜀国的君主" },
    { word: "猿猱", pinyin: "yuán náo", meaning: "猿猴，猱是一种善于攀援的猴" },
    { word: "扪参", pinyin: "mén shēn", meaning: "伸手摸到参星；扪，摸；参，星宿名" },
    { word: "抚膺", pinyin: "fǔ yīng", meaning: "捶胸、抚胸；膺，胸口" },
    { word: "巉岩", pinyin: "chán yán", meaning: "险峻陡峭的山岩" },
    { word: "喧豗", pinyin: "xuān huī", meaning: "轰响，喧闹声" },
    { word: "砯崖", pinyin: "pīng yá", meaning: "水冲击山崖发出的响声" },
    { word: "崔嵬", pinyin: "cuī wéi", meaning: "高大险峻的样子" },
    { word: "咨嗟", pinyin: "zī jiē", meaning: "叹息" }
  ],
  "art_xb3_05": [
    { word: "丞相", pinyin: "chéng xiàng", meaning: "古代辅佐君主的最高官职，这里指诸葛亮" },
    { word: "锦官城", pinyin: "jǐn guān chéng", meaning: "成都的别称" },
    { word: "森森", pinyin: "sēn sēn", meaning: "树木茂密繁盛的样子" },
    { word: "频烦", pinyin: "pín fán", meaning: "屡次，多次烦劳" },
    { word: "开济", pinyin: "kāi jì", meaning: "开创基业、匡济危难" }
  ],
  "art_xb3_06": [
    { word: "参差", pinyin: "cēn cī", meaning: "高低长短不齐的样子" },
    { word: "天堑", pinyin: "tiān qiàn", meaning: "天然形成的壕沟，这里指钱塘江" },
    { word: "珠玑", pinyin: "zhū jī", meaning: "珍珠，圆的叫珠，不圆的叫玑" },
    { word: "罗绮", pinyin: "luó qǐ", meaning: "轻软的丝织品" },
    {
      word: "重湖",
      pinyin: "chóng hú",
      meaning: "西湖分里湖、外湖，故称重湖",
      isTongjia: true,
      tongjiaDetail: {
        benzi: "重（chóng）",
        originalMeaning: "常用义为重量大、重要，读 zhòng",
        contextMeaning: "破读为 chóng，意为重叠、双层，指西湖里湖与外湖",
        exampleQuote: "重湖叠巘清嘉"
      }
    },
    { word: "叠巘", pinyin: "dié yǎn", meaning: "重重叠叠的山峰" },
    { word: "羌管", pinyin: "qiāng guǎn", meaning: "羌笛" },
    { word: "菱歌", pinyin: "líng gē", meaning: "采菱人唱的歌" },
    { word: "高牙", pinyin: "gāo yá", meaning: "高级官员出行时的仪仗旗帜" },
    { word: "凤池", pinyin: "fèng chí", meaning: "凤凰池，代指朝廷中书省" }
  ]
};
