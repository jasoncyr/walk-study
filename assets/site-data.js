// 全站走讀目錄資料（首頁與各分頁側欄共用同一份資料）
// 以「一組影片（系列）」為單位，每組僅歸屬「單一主題」（cat，不複選），內含該組影片的不同閱讀版本。
// 日後新增走讀筆記時，只需在 SITE_SERIES 陣列新增一筆並指定單一 cat 代碼，即可自動同步首頁與全站側欄！
window.SITE_CONFIG = {
  title: "走讀導覽備課筆記",
  subtitle: "整理線上走讀影片與實地踏查紀錄，將老師的口述脈絡、老照片、歷史地圖與文史補註收進同一本線上冊子，作為日後走讀導覽的參考資料庫。依主題分區收錄，每組影片點選右側版本條即可開啟。",
  footerNote: "走讀導覽備課筆記・供個人走讀導覽備課與查詢使用",
  categories: [
    ["heri", "文資古蹟與修復活化"],
    ["arch", "建築、空間與景觀"],
    ["street", "街區商業與城市變遷"],
    ["craft", "藝文展演與產業工藝"],
    ["infra", "基礎建設與工程技術"],
    ["rel", "宗教信仰與廟宇教堂"],
    ["rights", "人權民主與多元族群"],
    ["home", "眷村、社宅與居住"],
    ["water", "水路、河川與生態"]
  ]
};

window.SITE_SERIES = [
  {
    id: "danhai-lrt-depot",
    cat: "infra",
    d: "2025-05-17",
    wd: "六",
    title: "Open淡海機廠・走進輕軌的秘密：搭乘 1051 專列直擊空壓加砂、洗車秀與北台灣五級維修廠",
    short: "Open淡海機廠參觀導覽",
    org: "新北捷運公司 × 旅學堂工作室（導覽老師與五級維修廠資深人員）",
    meta: "全片 63:22・4K 專列洗車加砂＋五級維修廠全開箱＋藍海線彩蛋",
    thumb: "thumbs/danhai-lrt-depot.jpg",
    summary: "2025 年 5 月 17 日自 V01 紅樹林站搭乘 1051「行武者號」專列出發，穿越綠山線高架 A 路權與淡海平面 B 路權直入平時管制的淡海機廠！車內直擊第 1、5 節空壓加砂作業與大型藍色滾刷自動洗車秀，下車穿過「小藍的家」駐車廠與行政大樓夢想教室（徽章 DIY、石英砂許願瓶與三環六線導覽），再戴上安全帽走進營運中的五級維修廠，近距離解剖轉向架清洗室、F126 集電弓工場、動力轉向架、移動式頂升機、APVc 500 工程車、造價三千萬卻「出動零次」的賓士軌陸兩用救援車，壓軸點亮「第三棵樹」並持一日票加碼藍海橋返程。",
    versions: [
      {
        k: "danhai-lrt-depot",
        type: "narrative",
        badge: "敘事筆記版",
        title: "9 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 9 章節，附每站軌道工程補註、10 項口述與字幕核對勘誤（含高雄輕軌 vs. 德國 Voith 正名、Unimog 拖曳情境與 100% 低底盤座位解密）及帶團建議。",
        n: 9,
        p: 26
      },
      {
        k: "danhai-lrt-depot-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "9 站完整逐字檢索資料庫",
        desc: "依 4K 原片 7 段音訊完整聽打精校（補回原字幕遺漏之前 13 分 38 秒），收錄 9 站導覽解說、親子問答與 37 張高畫質實景截圖及 YouTube 秒數直連。",
        n: 9,
        p: 37
      }
    ]
  },
  {
    id: "takao-north-signal-box",
    cat: "infra",
    d: "2023-09-02",
    wd: "六",
    title: "解鎖百年高雄港站北號誌樓：搭乘 3CK2109 守車、古庭維館長拆解機械連鎖盤與實境調車展演",
    short: "舊打狗驛北號誌樓導覽與調車展演",
    org: "舊打狗驛故事館・古庭維館長（台灣交通文化資產保存學會）",
    meta: "全片 51:39・4K 活動列車＋機械連鎖盤拆解＋走廊實境調車",
    thumb: "thumbs/takao-north-signal-box.jpg",
    summary: "2023 年 9 月 2 日 L02、L03 柴油機車與 P35H22019 煤斗車產權捐贈典禮實錄：從舊打狗驛貨運月台登上 3CK2109 守車動態運轉，穿過 DT609 與草地股道直抵浴火重生的高雄港站北號誌樓，聽古庭維館長取出實體金屬卡榫「犯規破解」百年連鎖盤、看俞秋苓會長與退休老站長接力扳通最長「33 號出發號誌」，再到二樓木走廊直擊淨空驚魂、機械轉轍連動與高雄輕軌跨世紀同框。",
    versions: [
      {
        k: "takao-north-signal-box",
        type: "narrative",
        badge: "敘事筆記版",
        title: "9 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 9 章節，附每站機械聯鎖補註、10 項口述與字幕核對勘誤（含沙古斯比福瑪系統、60/90/30 秒規章與 2024 哈瑪星號進度）及帶團建議。",
        n: 9,
        p: 28
      },
      {
        k: "takao-north-signal-box-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "9 站完整逐字檢索資料庫",
        desc: "依 4K 原片音訊完整聽打精校 9 站古庭維館長導覽、無線電通聯與現場對話，收錄 36 張高畫質實景截圖與 YouTube 秒數直連。",
        n: 9,
        p: 36
      }
    ]
  },
  {
    id: "taichung-rail-underpass",
    cat: "infra",
    d: "2014-11-30",
    wd: "日",
    title: "在鐵道高架化前夕，穿過臺中百年「火車路空」：台中文史復興組合舊後站、糖鐵中濁線與綠空鐵道前夜走讀",
    short: "臺中「火車路空旅行」導覽行程",
    org: "台中文史復興組合（Taichu Renaissance Association）",
    meta: "全片 51:30・2014 高架化前夕實地踏查＋2026 綠空鐵道對照",
    thumb: "thumbs/taichung-rail-underpass.jpg",
    summary: "就在 2014 九合一選舉隔天、臺中鐵路高架化通車兩年前，跟著台中文史復興組合從舊後站糖鐵中南驛舉布條出發，行經大聲公抗議聲中的天外天劇場、水泥下的糖鐵五分軌與中華城大水坑、中濁線大門鐵橋、陳文銘「文青果組合會社」仿巴洛克街屋、桂花巷 20 號倉庫後方宿舍搶救現場、盛香堂與產婆講習所舊址、長春里松尾神社倒置五七桐紋石燈籠座，最後鑽入臺中路與民生路百年鉚釘鐵橋下方，見證「綠空鐵道 1908」誕生的前夜。",
    versions: [
      {
        k: "taichung-rail-underpass",
        type: "narrative",
        badge: "敘事筆記版",
        title: "10 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 10 章節，附每站文史補註、10 項口述核對勘誤（含天外天 2021 拆除、烏溪八七水災、陳文銘與吳泗輝正名）及 2026 綠空鐵道帶團建議。",
        n: 10,
        p: 24
      },
      {
        k: "taichung-rail-underpass-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "12 站完整逐字檢索資料庫",
        desc: "依原片音訊完整聽打精校 12 站導覽解說與現場學員提問，收錄 40 張高畫質實景截圖與 YouTube 秒數直連。",
        n: 12,
        p: 40
      }
    ]
  },
  {
    id: "kaohsiung-station-openhouse",
    cat: "infra",
    d: "2025-01-11",
    wd: "六",
    title: "解鎖高雄新車站四大秘境：跟著張維舜段長直擊中央監控室、38 處隔震帝冠舊站、11 樓毛胚旅館與高鐵預留區",
    short: "高雄車站 Open House 導覽安可場",
    org: "交通部鐵道局南部工程分局・張維舜段長（第二工務段）",
    meta: "全片 50:15・4K 秘境實景＋管制區首次曝光",
    thumb: "thumbs/kaohsiung-station-openhouse.jpg",
    summary: "就在高雄車站成圓天棚啟用、行政院拍板高鐵南延「高雄方案」兩週後，由鐵道局南工分局第二工務段張維舜段長領軍，實地開箱下沉式廣場中空透水地坪、669／999 格地下停車場、統管 10 座地下站與隧道排煙的中央監控室、38 處隔震滑軌與修復中的 1941 帝冠舊站（含 9 塊綠園道牆板身世）、G+3 天棚與 11 樓毛胚旅館高空鳥瞰，壓軸首度揭露 U2 層 180 公尺高鐵預留區與禁拍的台鐵月台連通門。",
    versions: [
      {
        k: "kaohsiung-station-openhouse",
        type: "narrative",
        badge: "敘事筆記版",
        title: "9 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 9 章節，附每站工程文史補註、9 項口述核對與 2025–2026 最新修復／招商進度及公開帶團動線。",
        n: 9,
        p: 27
      },
      {
        k: "kaohsiung-station-openhouse-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "9 站完整逐字檢索資料庫",
        desc: "依 4K 原片音訊完整聽打精校 9 站張維舜段長與中央監控室同仁解說及現場問答，收錄 38 張高畫質截圖與 YouTube 秒數直連。",
        n: 9,
        p: 38
      }
    ]
  },
  {
    id: "huashan-freight-station",
    cat: "infra",
    d: "2013-10-12",
    wd: "六",
    title: "消失的臺北貨運心臟：跟著俞秋苓老師走進 1937 華山貨運站、黃色萬國牌卡車與酒廠支線",
    short: "台鐵華山車站・華山貨運站導覽",
    org: "台灣歷史資源經理學會・俞秋苓老師（臺鐵貨運服務總所資深員工）",
    meta: "全片 47:51・實地走讀＋老照片與紅牌實物對照",
    thumb: "thumbs/huashan-freight-station.jpg",
    summary: "由民國 55 至 75 年親歷華山貨運站最後二十年的俞秋苓老師領路，在 1937 年白色舊站房與殘存櫛形月台間，手捧信陽街 8 號總所、300 輛黃色萬國牌卡車與 4 號零擔月台老照片，細數 11 間倉庫、挑擔工會、青島東路軍法處深夜押送綠島、震驚政壇的盜賣黃豆弊案、紅色破損品車牌、阿宅 80 元理髮廳，最後實走大草原股道與原第一酒廠老煙囪。",
    versions: [
      {
        k: "huashan-freight-station",
        type: "narrative",
        badge: "敘事筆記版",
        title: "8 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 8 章節，附每站文史補註、10 項口述核對勘誤（含盜豆案、不義遺址與五月十三城隍生更正）與 2026 帶團建議。",
        n: 8,
        p: 20
      },
      {
        k: "huashan-freight-station-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "10 站完整逐字檢索資料庫",
        desc: "依原片音訊完整聽打精校 10 站俞秋苓老師導覽解說與學員問答（補齊字幕缺漏段落），收錄 34 張高畫質截圖、老照片翻拍與 YouTube 秒數直連。",
        n: 10,
        p: 34
      }
    ]
  },
  {
    id: "taipei-railway-workshop",
    cat: "heri",
    d: "2017-06-17",
    wd: "六",
    title: "走進國定古蹟臺北機廠：跟著蘇允老師大雨實戰四大工區、1889 蒸汽錘與羅馬浴場",
    short: "國定古蹟臺北機廠志工培訓",
    org: "臺北機廠籌備處志工隊 × 臺鐵文化志工隊・蘇允先生",
    meta: "全片 145:26・1080p 大雨全區實戰紀錄",
    thumb: "thumbs/taipei-railway-workshop.jpg",
    summary: "2017 年 7 月 19 日首波開放前夕的志工實戰培訓：前 27 分鐘由籌備處詳解第一波導覽菜單與 10–40 人預約辦法，後兩小時由蘇允先生以「病人就醫」妙喻四大工區，冒雨踏遍總辦公室拱廊與速水和彥銅像基座、20.6m 組立工場蒸汽鍋爐、納莉淹水線與牆上師傅黑板、1889 年英國蒸汽錘、美援新車工場、客車工場 EMU100 尾燈翻牌、東側露天移車臺與 1935 年員工浴室長木桿。",
    versions: [
      {
        k: "taipei-railway-workshop",
        type: "narrative",
        badge: "敘事筆記版",
        title: "10 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 10 章節，附每站文史補註、12 項口述核對勘誤與 2025 國家鐵道博物館開館對照。",
        n: 10,
        p: 24
      },
      {
        k: "taipei-railway-workshop-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "14 站完整逐字檢索資料庫",
        desc: "完整校訂 14 站籌備處簡報、蘇允老師導覽解說與現場問答，收錄 42 張高畫質截圖與 YouTube 秒數直連。",
        n: 14,
        p: 42
      }
    ]
  },
  {
    id: "xindian-line-rail",
    cat: "infra",
    d: "2016-02-28",
    wd: "日",
    title: "消失的台鐵新店線（萬新鐵路）：沿汀州路從公館走回古亭與紀州庵",
    short: "消失的台鐵新店線走讀",
    org: "臺鐵文化志工隊 × 紀州庵・蘇允先生",
    meta: "全片 121:23・4K 實景＋老圖講義對照",
    thumb: "thumbs/xindian-line-rail.jpg",
    summary: "由臺鐵文化志工蘇允先生領路，前 50 分鐘從明治私鐵浪潮、澤井市造屈尺輕便鐵道一路紙上行旅 10.4 公里 12 站，後 70 分鐘沿汀州路實地踏查公館蟾蜍山、高砂紡織廠（金石堂）、水源地僅存臺鐵宿舍、聖靈寺林口仙公廟、螢橋國中枕木圍牆與千分之九坡道、古亭庄百年老榕，終點於紀州庵重溫臺北大轟炸躲車底與逃票往事。",
    versions: [
      {
        k: "xindian-line-rail",
        type: "narrative",
        badge: "敘事筆記版",
        title: "10 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 10 章節，附每站文史補註、12 項口述核對勘誤與帶團建議。",
        n: 10,
        p: 25
      },
      {
        k: "xindian-line-rail-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "14 站完整逐字檢索資料庫",
        desc: "完整校訂 14 站蘇允老師導覽解說與現場問答，收錄 39 張高畫質截圖、老照片翻拍與 YouTube 秒數直連。",
        n: 14,
        p: 39
      }
    ]
  },
  {
    id: "taipei-dome-backstage",
    cat: "arch",
    d: "2024-08-25",
    wd: "日",
    title: "解鎖臺北大巨蛋五星級後場：跟著遠雄總經理李柏熹走進球員禁區與 33 年建蛋始末",
    short: "臺北大巨蛋五星級後場解鎖",
    org: "Dome 一夏藝遊趣・遠雄巨蛋總經理李柏熹",
    meta: "全片 54:47・4K 實景＋1對1技術深談",
    thumb: "thumbs/taipei-dome-backstage.jpg",
    summary: "由遠雄巨蛋總經理李柏熹親自領路，從 B1 戶外電梯潛入球員層禁區，揭密 1991 職棒二年選址角力、松菸 18 公頃拆帳、Populous 建築血統與搖滾區雙大門、洲際酒店地下高爾夫球車密道、38 座五星級更衣室與室內牛棚，終點踏上紅土草皮仰望近 5,000 公噸無柱菱格巨頂。",
    versions: [
      {
        k: "taipei-dome-backstage",
        type: "narrative",
        badge: "敘事筆記版",
        title: "10 章節敘事筆記與文史點評",
        desc: "以親身走讀筆調串聯 10 章節，附每站文史補註、11 項平衡核對與 2026 園區最新進度。",
        n: 10,
        p: 32
      },
      {
        k: "taipei-dome-backstage-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "12 站完整逐字檢索資料庫",
        desc: "依原片音訊完整聽打精校 12 站總經理導覽、六題紅土徵答與 1 對 1 技術問答，收錄 45 張高畫質截圖與 YouTube 秒數直連。",
        n: 12,
        p: 45
      }
    ]
  },
  {
    id: "sanzhangli-branch-rail",
    cat: "infra",
    d: "2014-10-18",
    wd: "六",
    title: "藏在信義區繁華裡的軍用舊鐵道：台鐵三張犁支線走讀",
    short: "台鐵三張犁支線走讀",
    org: "2014 揪遊臺北・陳皇志老師",
    meta: "全片 69:14・1945 美軍地圖對照",
    thumb: "thumbs/sanzhangli-branch-rail.jpg",
    summary: "從修澤蘭設計的光復國小出發，展開 1945 年美軍解密地圖，實地踏查國父紀念館圍牆內唯一保留的 S 型三張犁支線步道、賞析王大閎建築與大廳巨畫王寵惠、穿越基隆路地下道與忠駝國宅（原四四西村），終點於四四南村草坡揭開日軍三張犁靶場與南北兩大陸軍倉庫的戰時身世。",
    versions: [
      {
        k: "sanzhangli-branch-rail",
        type: "narrative",
        badge: "敘事筆記版",
        title: "走讀筆記與文史點評",
        desc: "以親身走讀筆調串聯 10 章節，附每站文史補註、12 項口誤勘誤與 2026 帶團建議。",
        n: 10,
        p: 24
      },
      {
        k: "sanzhangli-branch-rail-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "14 站完整逐字檢索資料庫",
        desc: "完整聽打校訂 14 站老師解說與現場學員問答，收錄 42 張高畫質截圖與 YouTube 秒數直連。",
        n: 14,
        p: 42
      }
    ]
  },
  {
    id: "songshan-nangang-pan-wenbin",
    cat: "water",
    d: "2023-05-26",
    wd: "五",
    title: "從錫口走進南港：跟著潘文彬老師，沿水圳找到最後一支磚廠煙囪",
    short: "潘文彬老師松山南港歷史足跡",
    org: "散步走街路・潘文彬老師",
    meta: "單集・58:30",
    thumb: "thumbs/songshan-nangang-pan-wenbin.jpg",
    summary: "從捷運松山站的祈福機械鐘與慈祐宮出發，走過草店尾老街、中坡北路下的三張犁截水圳與慈福宮，跨過長壽橋進入南港玉成里，在堤防上聽黑鄉由來，最後找到八卦窯遺跡與雜貨店裡的小學作業。",
    versions: [
      {
        k: "songshan-nangang-pan-wenbin",
        type: "narrative",
        badge: "敘事筆記版",
        title: "13 站敘事筆記與文史點評",
        desc: "逐站附走讀補註、口誤更正與帶團建議，文末有口述與史實對照表，適合行前通讀。",
        n: 13,
        p: 68
      },
      {
        k: "songshan-nangang-pan-wenbin-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "29 站完整逐字檢索資料庫",
        desc: "松山段 S01–S19、南港段 N01–N10，音訊聽打並依畫面字幕校訂，支援關鍵字檢索與 YouTube 秒數直連。",
        n: 29,
        p: 93
      }
    ]
  },
  {
    id: "dadaocheng-yeh-lunhui",
    cat: "street",
    d: "2023-05-12",
    wd: "五",
    title: "大稻埕逍遙遊：跟著葉倫會教授，從慈聖宮走到霞海城隍廟",
    short: "葉倫會教授大稻埕逍遙遊",
    org: "散步走街路【懷舊時光旅行】・葉倫會教授",
    meta: "上下兩集・共 1:51:51",
    thumb: "thumbs/dadaocheng-yeh-lunhui.jpg",
    summary: "從慈聖宮的三大優勢講起，走過保安街老屋與第一唱片行、有記名茶焙籠間、天馬茶行二二八引爆地、法主公廟與黑美人，再沿西寧北路地下的河走進貴德街洋樓，最後停在霞海城隍廟。",
    versions: [
      {
        k: "dadaocheng-yeh-lunhui",
        type: "narrative",
        badge: "敘事筆記版",
        title: "13 站敘事筆記與文史點評",
        desc: "逐站附走讀補註、口誤更正與帶團建議，文末有口述與史實對照表，適合行前通讀。",
        n: 13,
        p: 84
      },
      {
        k: "dadaocheng-yeh-lunhui-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "32 站完整逐字檢索資料庫",
        desc: "上集 U01–U15、下集 L01–L17，依片中字幕整理全文，支援關鍵字檢索與 YouTube 秒數直連。",
        n: 32,
        p: 118
      }
    ]
  },
  {
    id: "nangang-sanchongpu-pond",
    cat: "water",
    d: "2026-10-24",
    wd: "六",
    title: "翻過中南山，找回三重埔埤：南港水田、黑鄉與軍事山谷走讀",
    short: "三重埔埤與中南山走讀",
    org: "南港社區大學導覽社・李麗玲老師",
    meta: "單集・49:04",
    thumb: "thumbs/nangang-sanchongpu-pond.jpg",
    summary: "從南興公園的五庄埤水利談起，走訪葫蘆洲吊橋、瓶蓋工廠的防空洞與碉堡、黑鄉工廠群和南興煤礦，再登上中南山看 202 兵工廠槍孔圍牆與三重埔埤山谷，最後抵達國家生技研究園區。",
    versions: [
      {
        k: "nangang-sanchongpu-pond",
        type: "narrative",
        badge: "敘事筆記版",
        title: "八站敘事筆記、時間索引與補註",
        desc: "含分水嶺互動剖面圖、路線示意圖、可搜尋的時間索引與勘誤表，適合行前通讀與帶團備課。",
        n: 8,
        p: 3
      },
      {
        k: "nangang-sanchongpu-pond-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "8 站完整逐字檢索資料庫",
        desc: "依原片音訊完整聽打精校 8 站李麗玲老師導覽解說、旁白與學員問答，收錄 39 張高畫質截圖、歷史地圖與 YouTube 秒數直連。",
        n: 8,
        p: 39
      }
    ]
  },
  {
    id: "nangang-east-rail",
    cat: "infra",
    d: "2022-12-03",
    wd: "六",
    title: "黑鄉鐵道的最後餘溫：南港縱貫鐵路全線走讀",
    short: "南港縱貫鐵路全線走讀",
    org: "南港地方學・王祖修老師",
    meta: "上下兩集・共 90:29",
    thumb: "thumbs/nangang-east-rail.jpg",
    summary: "完整涵蓋西側篇（松山站行包、新新公園客車調車場、北流原貨運站與水泥月台、省糧食局）與東側篇（台肥側線、中南老街、啟業化工運煤軌、僑泰興 1067mm 實軌與調度場彩蛋）。",
    versions: [
      {
        k: "nangang-east-rail",
        type: "narrative",
        badge: "敘事筆記版",
        title: "西側＋東側敘事筆記與補註",
        desc: "整理路線脈絡、逐站文史補註與口誤勘誤，適合行前通讀與帶團備課。",
        n: 12,
        p: 41
      },
      {
        k: "nangang-east-rail-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "25 站完整逐字檢索資料庫",
        desc: "收錄西側 W01–W10 與東側 E01–E15 完整聽打逐字、關鍵字檢索與 YouTube 秒數直連。",
        n: 25,
        p: 63
      }
    ]
  },
  {
    id: "dadaocheng-lihua",
    cat: "heri",
    d: "2021-04-05",
    wd: "一",
    title: "大稻埕百年街屋與民主記憶：李麗華老師古蹟走讀",
    short: "大稻埕百年街屋與民主記憶",
    org: "Taiwan 趴趴 Go・李麗華老師",
    meta: "全系列 7 支影片・02:06:19",
    thumb: "thumbs/dadaocheng-lihua.jpg",
    summary: "串聯全系列 7 支影片，從延平教會謝牧師口述民主先輩與二二八義舉、迪化街屈臣氏小藝埕與霞海城隍廟、1915 大稻埕禮拜堂、泰芳商會、北警署與波麗路，走到貴德街陳天來洋樓、大稻埕軼事座談與德利泰中藥鋪。",
    versions: [
      {
        k: "dadaocheng-lihua",
        type: "narrative",
        badge: "敘事筆記版",
        title: "敘事筆記與帶團點評",
        desc: "串聯 7 支影片主題脈絡，附逐站文史核對與實地帶團切入點評。",
        n: 7,
        p: 24
      },
      {
        k: "dadaocheng-lihua-archive",
        type: "archive",
        badge: "逐字資料庫",
        title: "22 站完整逐字檢索資料庫",
        desc: "完整聽打校訂 22 站、238 段逐字紀錄，支援即時關鍵字檢索與 YouTube 秒數直連。",
        n: 22,
        p: 45
      }
    ]
  }
];

// 相容舊版平面陣列（自動由 SITE_SERIES 展開）
window.SITE_WALKS = window.SITE_SERIES.flatMap((series) =>
  series.versions.map((v) => ({
    k: v.k,
    seriesId: series.id,
    cat: series.cat,
    type: v.type,
    badge: v.badge,
    d: series.d,
    wd: series.wd,
    t: `${series.title}（${v.badge}）`,
    short: `${series.short}・${v.badge}`,
    o: `${series.org}（${v.badge}）`,
    n: v.n,
    p: v.p,
    s: v.desc,
    c: [series.cat]
  }))
);
