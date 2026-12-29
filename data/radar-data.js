// 单文件数据驱动源（参考「宇宙数据」结构）：后续接实时 JSON 只需替换 window.RADAR_DATA
window.RADAR_DATA = {
  "meta": {
    "brand": "潮汐雷达",
    "brandEn": "TIDE RADAR",
    "tagline": "全球市场异动 → A 股板块传导解读",
    "sourceVersion": "2026-08-28",
    "updatedAt": "2026-12-29",
    "mode": "sample-static",
    "modeNote": "v0 静态脱敏演示 · 映射规则来自本地配置库，暂未接入实时行情与交易指令",
    "description": "AI应用与Agent全产业链升级版映射表：覆盖AI营销/Agent/办公/数据要素/制药/芯片设备及港股核心",
    "disclaimer": "仅作公开信息整理与跨市场产业联动研究，不构成任何投资建议、荐股或买卖指令。",
    "marketCounts": {
      "us": 14,
      "hk": 5,
      "jp": 0,
      "kr": 0
    },
    "markets": {
      "us": {
        "label": "美股",
        "code": "US",
        "window": "隔夜收盘 / 盘前"
      },
      "hk": {
        "label": "港股",
        "code": "HK",
        "window": "日内同步"
      },
      "jp": {
        "label": "日股",
        "code": "JP",
        "window": "08:00 开盘领先"
      },
      "kr": {
        "label": "韩股",
        "code": "KR",
        "window": "08:00 开盘领先"
      }
    },
    "totalLinks": 19,
    "stockNames": {"000049": "德赛电池", "000676": "智度股份", "000681": "视觉中国", "000710": "贝瑞基因", "000725": "京东方A", "000938": "紫光股份", "000977": "浪潮信息", "002024": "苏宁易购", "002049": "紫光国微", "002230": "科大讯飞", "002315": "焦点科技", "002371": "北方华创", "002400": "省广集团", "002460": "赣锋锂业", "002475": "立讯精密", "002555": "三七互娱", "002594": "比亚迪", "002709": "天赐材料", "002837": "英维克", "002920": "德赛西威", "300031": "宝通科技", "300058": "蓝色光标", "300229": "拓尔思", "300244": "迪安诊断", "300253": "卫宁健康", "300308": "中际旭创", "300364": "中文在线", "300394": "天孚通信", "300418": "昆仑万维", "300433": "蓝思科技", "300454": "深信服", "300459": "汤姆猫", "300499": "高澜股份", "300502": "新易盛", "300559": "佳发教育", "300624": "万兴科技", "300654": "世纪天鸿", "300661": "圣邦股份", "300676": "华大基因", "300750": "宁德时代", "300766": "每日互动", "300782": "卓胜微", "301171": "易点天下", "301230": "泓博医药", "301236": "软通动力", "301381": "赛维时代", "600036": "招商银行", "600584": "长电科技", "600588": "用友网络", "600699": "均胜电子", "600733": "北汽蓝谷", "600845": "宝信软件", "600986": "浙文互联", "601127": "赛力斯", "601138": "工业富联", "601231": "环旭电子", "601288": "农业银行", "601318": "中国平安", "601360": "三六零", "601398": "工商银行", "601877": "正泰电器", "601900": "南方传媒", "601939": "建设银行", "603019": "中科曙光", "603039": "泛微网络", "603083": "剑桥科技", "603138": "海量数据", "603259": "药明康德", "603496": "恒为科技", "603501": "韦尔股份", "603659": "璞泰来", "603825": "华扬联众", "603893": "瑞芯微", "688008": "澜起科技", "688012": "中微公司", "688031": "星环科技", "688041": "海光信息", "688046": "药康生物", "688095": "福昕软件", "688111": "金山办公", "688222": "成都先导", "688369": "致远互联", "688601": "力芯微", "688981": "中芯国际"}
  },
  "items": [
    {
      "id": "us-2",
      "market": "us",
      "symbols": [
        "APP",
        "TTD"
      ],
      "keywords": [
        "applovin",
        "the trade desk",
        "trade desk"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.82,
      "caveat": "AI营销商业化变现先锋；海外广告算法变现催化，国内出海代理与营销大模型直接受益",
      "concepts": [
        {
          "name": "AI营销",
          "stocks": [
            "301171",
            "300058",
            "000676",
            "002400"
          ],
          "static": true
        },
        {
          "name": "跨境电商",
          "stocks": [
            "002315",
            "301381",
            "603825"
          ],
          "static": true
        },
        {
          "name": "AI应用",
          "stocks": [
            "301171",
            "300058",
            "300418",
            "688111"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-13",
      "market": "us",
      "symbols": [
        "TSM",
        "ASML",
        "AMAT",
        "LRCX"
      ],
      "keywords": [
        "taiwan semiconductor",
        "asml",
        "applied materials"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.8,
      "caveat": "半导体设备/代工：全球半导体景气度风向标，国内自主可控/替代链映射",
      "concepts": [
        {
          "name": "半导体设备",
          "stocks": [
            "002371",
            "688012",
            "688601"
          ],
          "static": true
        },
        {
          "name": "半导体",
          "stocks": [
            "688981",
            "603501",
            "600584"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "hk-2",
      "market": "hk",
      "symbols": [
        "00981",
        "981",
        "01347",
        "1347"
      ],
      "keywords": [
        "中芯国际",
        "华虹半导体",
        "中芯"
      ],
      "channel": "dual",
      "evidence": "L1",
      "strength": "strong",
      "confidence": 0.8,
      "caveat": "AH两地上市半导体龙头：关注AH价差与两地估值联动",
      "concepts": [
        {
          "name": "半导体",
          "stocks": [
            "688981",
            "603501",
            "002371"
          ],
          "static": true
        },
        {
          "name": "芯片",
          "stocks": [
            "688981",
            "603893",
            "300661"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-0",
      "market": "us",
      "symbols": [
        "NVDA"
      ],
      "keywords": [
        "nvidia"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.78,
      "caveat": "配置表产业映射；未验证订单/客户披露，国产替代与出口管制可反转",
      "concepts": [
        {
          "name": "半导体",
          "stocks": [
            "603501",
            "600584",
            "002049",
            "300782"
          ],
          "static": true
        },
        {
          "name": "算力",
          "stocks": [
            "603019",
            "000977",
            "300308",
            "002837"
          ],
          "static": true
        },
        {
          "name": "人工智能",
          "stocks": [
            "603496",
            "000938",
            "300418",
            "002230"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-3",
      "market": "us",
      "symbols": [
        "PLTR",
        "NOW",
        "CRM",
        "PATH"
      ],
      "keywords": [
        "palantir",
        "servicenow",
        "salesforce"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.78,
      "caveat": "企业级 AI 智能体与政务/行业工作流催化；关注国内企业软件适配与订单转化能见度",
      "concepts": [
        {
          "name": "AI Agent",
          "stocks": [
            "601360",
            "603039",
            "301236",
            "688369"
          ],
          "static": true
        },
        {
          "name": "智谱AI",
          "stocks": [
            "300418",
            "603496",
            "002230"
          ],
          "static": true
        },
        {
          "name": "企业级软件",
          "stocks": [
            "600588",
            "688111",
            "300253"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "hk-4",
      "market": "hk",
      "symbols": [
        "02228",
        "2228"
      ],
      "keywords": [
        "晶泰科技",
        "晶泰控股",
        "quantumpharm"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.78,
      "caveat": "港股18C AI制药与机器人自动化龙头；直接映射国内AI医疗/AI制药/自动化实验",
      "concepts": [
        {
          "name": "AI制药",
          "stocks": [
            "688222",
            "301230",
            "688046",
            "603259"
          ],
          "static": true
        },
        {
          "name": "AI医疗",
          "stocks": [
            "000710",
            "300244",
            "300676"
          ],
          "static": true
        },
        {
          "name": "智慧医疗",
          "stocks": [
            "000710",
            "300244",
            "300676"
          ],
          "static": true
        },
        {
          "name": "基因测序",
          "stocks": [
            "000710",
            "300676"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-4",
      "market": "us",
      "symbols": [
        "ADBE",
        "DUOL"
      ],
      "keywords": [
        "adobe",
        "duolingo"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.76,
      "caveat": "软件端 AI 办公与多模态创作；关注国内办公套件订阅与多模态内容生成",
      "concepts": [
        {
          "name": "AI办公",
          "stocks": [
            "688111",
            "300624",
            "688095"
          ],
          "static": true
        },
        {
          "name": "多模态AI",
          "stocks": [
            "300418",
            "300459",
            "300364",
            "000681"
          ],
          "static": true
        },
        {
          "name": "AI教育",
          "stocks": [
            "300654",
            "601900",
            "300559"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-12",
      "market": "us",
      "symbols": [
        "MRVL",
        "ARM",
        "ALAB"
      ],
      "keywords": [
        "marvell",
        "arm holdings",
        "astera labs"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.76,
      "caveat": "AI定制芯片与PCIe高速连接：映射A股高速互联与国产ASIC芯片",
      "concepts": [
        {
          "name": "高速连接器",
          "stocks": [
            "688008",
            "300308",
            "603083"
          ],
          "static": true
        },
        {
          "name": "半导体",
          "stocks": [
            "688041",
            "688008",
            "603501"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-10",
      "market": "us",
      "symbols": [
        "COHR",
        "LITE",
        "FNSR"
      ],
      "keywords": [
        "coherent",
        "lumentum",
        "finisar"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.75,
      "caveat": "光模块/CPO：海外云厂商资本开支直接受益链，A股映射弹性大",
      "concepts": [
        {
          "name": "CPO",
          "stocks": [
            "300308",
            "300502",
            "300394"
          ],
          "static": true
        },
        {
          "name": "光模块",
          "stocks": [
            "300308",
            "300502",
            "603083"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-7",
      "market": "us",
      "symbols": [
        "TSLA"
      ],
      "keywords": [
        "tesla"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.74,
      "caveat": "特斯拉链：国内锂电/整车/智驾映射为静态龙头池，非实时持仓",
      "concepts": [
        {
          "name": "新能源车",
          "stocks": [
            "002594",
            "300750",
            "601127",
            "600733"
          ],
          "static": true
        },
        {
          "name": "锂电池",
          "stocks": [
            "300750",
            "002460",
            "002709",
            "603659"
          ],
          "static": true
        },
        {
          "name": "智能驾驶",
          "stocks": [
            "002920",
            "600699",
            "002049"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-1",
      "market": "us",
      "symbols": [
        "AMD"
      ],
      "keywords": [
        "advanced micro devices"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.72,
      "caveat": "配置表产业映射；与 NVDA 同赛道，龙头池静态",
      "concepts": [
        {
          "name": "半导体",
          "stocks": [
            "603501",
            "688981",
            "002371"
          ],
          "static": true
        },
        {
          "name": "芯片",
          "stocks": [
            "603893",
            "688981",
            "300661"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-11",
      "market": "us",
      "symbols": [
        "SMCI",
        "DELL",
        "HPQ",
        "VRT"
      ],
      "keywords": [
        "super micro",
        "dell",
        "hewlett-packard"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "strong",
      "confidence": 0.72,
      "caveat": "AI服务器与电力液冷：映射A股服务器及液冷散热核心标的",
      "concepts": [
        {
          "name": "AI服务器",
          "stocks": [
            "601138",
            "000977",
            "603019"
          ],
          "static": true
        },
        {
          "name": "液冷服务器",
          "stocks": [
            "002837",
            "300499",
            "601877"
          ],
          "static": true
        },
        {
          "name": "算力",
          "stocks": [
            "603019",
            "000977",
            "300308"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-5",
      "market": "us",
      "symbols": [
        "SNOW",
        "MDB",
        "DDOG",
        "ORCL"
      ],
      "keywords": [
        "snowflake",
        "mongodb",
        "datadog"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "medium",
      "confidence": 0.74,
      "caveat": "AI 数据底座与向量检索；受国内数据要素入表与私有化大模型部署驱动",
      "concepts": [
        {
          "name": "数据要素",
          "stocks": [
            "300766",
            "688031",
            "300229",
            "600845"
          ],
          "static": true
        },
        {
          "name": "云计算",
          "stocks": [
            "000938",
            "600845",
            "300454"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-6",
      "market": "us",
      "symbols": [
        "TEM",
        "RXRX"
      ],
      "keywords": [
        "tempus",
        "recursion"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "medium",
      "confidence": 0.72,
      "caveat": "AI 辅助药物研发与临床精准医疗；海外靶点突破对国内 CRO/新药研发形成催化",
      "concepts": [
        {
          "name": "智慧医疗",
          "stocks": [
            "000710",
            "300244",
            "300676"
          ],
          "static": true
        },
        {
          "name": "AI医疗",
          "stocks": [
            "000710",
            "300244",
            "300676"
          ],
          "static": true
        },
        {
          "name": "基因测序",
          "stocks": [
            "000710",
            "300676"
          ],
          "static": true
        },
        {
          "name": "AI制药",
          "stocks": [
            "688222",
            "301230",
            "688046"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-8",
      "market": "us",
      "symbols": [
        "AAPL"
      ],
      "keywords": [
        "apple"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "medium",
      "confidence": 0.7,
      "caveat": "消费电子/苹果链：订单能见度有限，以静态供应链池示意",
      "concepts": [
        {
          "name": "消费电子",
          "stocks": [
            "002475",
            "300433",
            "000725",
            "601231"
          ],
          "static": true
        },
        {
          "name": "苹果概念",
          "stocks": [
            "002475",
            "300433",
            "000049",
            "601231"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "us-9",
      "market": "us",
      "symbols": [
        "MSFT",
        "GOOGL",
        "GOOG",
        "META"
      ],
      "keywords": [
        "microsoft",
        "alphabet",
        "google"
      ],
      "channel": "industry",
      "evidence": "L2",
      "strength": "medium",
      "confidence": 0.68,
      "caveat": "美股软件/云巨头 → A 云/算力/多模态主题；证据级 L2",
      "concepts": [
        {
          "name": "云计算",
          "stocks": [
            "000938",
            "600845",
            "300454",
            "603138"
          ],
          "static": true
        },
        {
          "name": "人工智能",
          "stocks": [
            "603496",
            "000938",
            "300418"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "hk-1",
      "market": "hk",
      "symbols": [
        "09988",
        "9988",
        "09618",
        "9618"
      ],
      "keywords": [
        "阿里",
        "京东",
        "小米"
      ],
      "channel": "narrative",
      "evidence": "L3",
      "strength": "medium",
      "confidence": 0.65,
      "caveat": "中概/港互大模型与电商 → A 股相关概念映射",
      "concepts": [
        {
          "name": "互联网",
          "stocks": [
            "000938",
            "600986",
            "002024"
          ],
          "static": true
        },
        {
          "name": "AI应用",
          "stocks": [
            "301171",
            "300418",
            "601360"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "hk-0",
      "market": "hk",
      "symbols": [
        "00700",
        "700"
      ],
      "keywords": [
        "腾讯"
      ],
      "channel": "narrative",
      "evidence": "L3",
      "strength": "medium",
      "confidence": 0.62,
      "caveat": "无 A 股本体；情绪外溢半衰期短，勿标 L1",
      "concepts": [
        {
          "name": "互联网",
          "stocks": [
            "000938",
            "600986"
          ],
          "static": true
        },
        {
          "name": "游戏",
          "stocks": [
            "300418",
            "002555",
            "300031"
          ],
          "static": true
        }
      ]
    },
    {
      "id": "hk-3",
      "market": "hk",
      "symbols": [
        "03988",
        "3988",
        "00939",
        "939"
      ],
      "keywords": [
        "银行",
        "建设银行",
        "工商银行"
      ],
      "channel": "dual",
      "evidence": "L1",
      "strength": "medium",
      "confidence": 0.58,
      "caveat": "看 AH 溢价：A 已贵则 H 涨不必然拉 A",
      "concepts": [
        {
          "name": "银行",
          "stocks": [
            "601939",
            "601398",
            "601288",
            "600036"
          ],
          "static": true
        },
        {
          "name": "金融",
          "stocks": [
            "600036",
            "601318"
          ],
          "static": true
        }
      ]
    }
  ]
};
