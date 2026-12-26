/* 華宴食府（啟德天璽·天店）完整餐牌資料
 * 整理自 2026年12月 現場實拍餐牌（主餐牌、假日早市優惠紙、開幕優惠單）
 */

window.HUA_BANQUET_DATA = {
  restaurant: {
    name: "華宴食府（啟德天璽·天店）",
    shortName: "華宴食府",
    enName: "Hua Banquet · Cullinan Sky Mall",
    addressZh: "九龍啟德協調道 10 號 天璽·天 Mall 2樓 L207號舖",
    addressEn: "Shop L207, 2/F, Cullinan Sky Mall, 10 Concorde Road, Kai Tak, Kowloon",
    mtr: "港鐵啟德站 B 出口，步行約 5–6 分鐘即達",
    hoursMorning: "08:00 – 15:30（點心・腸粉・甜品）",
    hoursLunch: "11:00 – 15:30（精品美食・青蔬・燒味・生滾粥・煲仔飯・粉麵飯）",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shop+L207+Cullinan+Sky+Mall+10+Concorde+Road+Kai+Tak+Hong+Kong"
  },

  tierPrices: {
    weekday: {
      label: "星期一至五（公眾假期除外）",
      S: 28.8,
      M: 33.8,
      L: 38.8,
      XL: 43.8,
      EX: 48.8
    },
    weekend: {
      label: "星期六、日及公眾假期",
      S: 32.8,
      M: 36.8,
      L: 40.8,
      XL: 45.8,
      EX: 50.8
    }
  },

  tierLabels: {
    S: "小點 S",
    M: "中點 M",
    L: "大點 L",
    XL: "特點 XL",
    EX: "精點 EX"
  },

  categories: [
    {
      id: "opening",
      name: "開幕優惠",
      en: "Opening Special",
      hours: "點心 08:00–15:30 ／ 菜式 11:00 後全日",
      note: "售完即止・另收加一服務費。點心優惠切換上方「平日／假日」會自動顯示對應優惠價；以下 4 款小菜／海鮮由上午 11 時後全日供應。",
      items: [
        {
          id: "promo-opening-abalone",
          name: "黑松露鮑魚豆苗餃（3隻）",
          en: "Black Truffle, Abalone & Pea Shoot Dumplings (3 pcs) · 08:00–15:30",
          weekdayPrice: 23.8,
          weekendPrice: 29.8,
          note: "標準價：平日 $43.8 ／ 假日 $45.8",
          promo: true,
          signature: true
        },
        {
          id: "promo-allday-soup",
          name: "黃金石斛花燉象拔蚌湯",
          en: "Double-boiled Geoduck Soup with Dendrobium · 11:00 後全日供應",
          price: 198,
          note: "標準價：$328",
          promo: true,
          signature: true
        },
        {
          id: "promo-allday-garoupa",
          name: "金華火腿雞油蒸東星斑（約14両）",
          en: "Steamed Leopard Coral Grouper with Jinhua Ham & Chicken Oil · 11:00 後全日供應",
          price: 298,
          note: "標準價：$398",
          promo: true,
          signature: true
        },
        {
          id: "promo-allday-platter",
          name: "精品五福拼盤",
          en: "Assorted Five-Delight Appetizer Platter · 11:00 後全日供應",
          price: 168,
          note: "標準價：$198（叉燒、秋葵、鴨舌、海蜇頭、鮮淮山）",
          promo: true
        },
        {
          id: "promo-allday-abalone12",
          name: "南非12頭乾鮑",
          en: "South African 12-Head Dried Abalone · 11:00 後全日供應",
          price: 298,
          note: "標準價：$468",
          promo: true,
          signature: true
        }
      ]
    },
    {
      id: "sets",
      name: "精選套餐",
      en: "Set Menus",
      hours: "11:00 後全日供應",
      note: "開幕限定套餐，適合約埋屋企人或朋友聚餐。價格另收茶芥及加一服務費。",
      items: [
        {
          id: "set-abalone-tiger",
          name: "魚翅鮑魚老虎蝦餐（兩位起・按位計）",
          en: "蜂蜜叉燒皇拼蔥油海蜇 ／ 黑松露金湯花膠翅 ／ 蠔皇扣4頭鮑魚伴柚皮 ／ 頭抽煎焗老虎蝦 ／ 脆皮石岐乳鴿（每位半隻） ／ 貴妃耳百合泡菜苗 ／ 瑤柱藜麥珍珠雞 ／ 大師甜品",
          price: 568,
          unit: "每位",
          note: "標準價：$698/位（兩位起）",
          promo: true,
          signature: true
        },
        {
          id: "set-poon-garoupa",
          name: "燉湯海味盆東星斑餐（供四位用）",
          en: "養生燉靚湯（轉宮廷雞煲五羊翅8両另加$500） ／ 海味聚寶盆（鮑魚・花膠・鵝掌・冬菇） ／ XO醬榆耳百合炒蝦球 ／ 清蒸東星斑 ／ 荔枝柴燻香燒鵝皇 ／ 貴妃耳鮮竹泡菜苗 ／ 臘味金粟炒飯 ／ 大師甜品",
          price: 1488,
          unit: "四位",
          note: "標準價：$1,888",
          promo: true,
          signature: true
        }
      ]
    },
    {
      id: "dimsum",
      name: "巧手點心",
      en: "Dim Sum",
      hours: "08:00 – 15:30",
      items: [
        { id: "ds-1", name: "原隻鮑魚叉燒撻（2件起）", en: "Baked BBQ Pork Tart with Abalone (Min. 2 pcs)", price: 38, unit: "每件", signature: true },
        { id: "ds-2", name: "華宴鮑魚燒賣皇", en: "Signature Steamed Minced Pork & Abalone Dumpling", tier: "EX", signature: true },
        { id: "ds-3", name: "黃金鮮味蝦餃皇", en: "Steamed Shrimp Dumplings", tier: "XL", signature: true },
        { id: "ds-4", name: "無花果鹹水角", en: "Deep-fried Glutinous Rice Dumplings with Fig", tier: "XL", signature: true },
        { id: "ds-5", name: "特色手工松茸小籠包", en: "Signature Handmade Matsutake Soup Dumpling", tier: "XL", signature: true },
        { id: "ds-6", name: "黑松露流汁叉燒包", en: "Steamed BBQ Pork Bun with Black Truffle Sauce", tier: "L", signature: true },
        { id: "ds-7", name: "花膠灌湯餃", en: "Steamed Dumplings with Fish Maw & Soup", tier: "EX", signature: true },
        { id: "ds-8", name: "鮮蝦水晶菜苗餃", en: "Steamed Shrimp & Vegetable Sprout Dumplings", tier: "L" },
        { id: "ds-9", name: "柚子蜜鮮蝦春卷", en: "Deep-fried Rolls with Shrimp & Pomelo Honey", tier: "L" },
        { id: "ds-10", name: "黑金流沙包", en: "Steamed Bamboo Charcoal Salted Egg Custard Bun", tier: "L" },
        { id: "ds-11", name: "原籠蔗糖牛油馬拉糕", en: "Steamed Caramel Sponge Cake", tier: "L" },
        { id: "ds-12", name: "懷舊蜂巢芋盒", en: "Traditional Taro Puff with Minced Meat", tier: "L" },
        { id: "ds-13", name: "瑤柱乾蒸牛肉燒賣", en: "Steamed Beef & Dried Scallop Dumpling", tier: "M" },
        { id: "ds-14", name: "薄皮京川滑餃子（5件）", en: "Spicy Dumplings (5 pcs)", tier: "L" },
        { id: "ds-15", name: "生煎菌菇鮮肉窩貼", en: "Pan-fried Pork & Mushroom Potstickers", tier: "M" },
        { id: "ds-16", name: "手剁陳皮牛肉球", en: "Steamed Beef Balls with Dried Tangerine Peel", tier: "L" },
        { id: "ds-17", name: "巧手潮州小粉果", en: "Steamed Dumplings with Assorted Vegetables", tier: "S" },
        { id: "ds-18", name: "淮山四寶滑雞扎", en: "Steamed Bean Curd Sheet Wrapped with Chicken, Yam & Sausages", tier: "L" },
        { id: "ds-19", name: "豉味醬汁蒸鳳爪", en: "Steamed Chicken Feet with Black Bean & Satay Sauce", tier: "XL" },
        { id: "ds-20", name: "陳皮豉汁蒸排骨", en: "Steamed Pork Ribs with Dried Tangerine Peel & Black Bean Sauce", tier: "L" },
        { id: "ds-21", name: "羊肚耳濃湯鮮竹卷", en: "Steamed Fresh Bean Curd Sheet Roll with Red Mushroom in Broth", tier: "L" },
        { id: "ds-22", name: "金榜醬蒸金錢肚", en: "Steamed Honeycomb Tripe in Golden Sauce", tier: "L" },
        { id: "ds-23", name: "瑤柱藜麥珍珠雞（3件）", en: "Steamed Glutinous Rice with Chicken & Dried Scallops (3 pcs)", tier: "XL" },
        { id: "ds-24", name: "薑蔥牛柏葉", en: "Steamed Beef Stomach with Ginger & Scallion", tier: "L" },
        { id: "ds-25", name: "黑松露香煎花枝餅", en: "Pan-fried Cuttlefish Cake with Black Truffle", tier: "L" },
        { id: "ds-26", name: "芝麻芋絲脆軟夾", en: "Pan-fried Yam & Sesame Cake", tier: "L" },
        { id: "ds-27", name: "蠔皇羅漢齋鮮竹卷", en: "Braised Bean Curd Roll with Mixed Vegetables in Oyster Sauce", tier: "L" },
        { id: "ds-28", name: "燒鵝皮蛋酥（2件）", en: "Roast Goose & Century Egg Pastry (2 pcs)", tier: "L" },
        { id: "ds-29", name: "香煎臘味蘿蔔糕", en: "Pan-fried Chinese Turnip Cake", tier: "L" },
        { id: "ds-30", name: "鮮鯪魚肉煎釀尖椒", en: "Pan-fried Chili Pepper Stuffed with Minced Dace Fish", tier: "L" }
      ]
    },
    {
      id: "rolls",
      name: "晶瑩腸粉",
      en: "Rice Flour Rolls",
      hours: "08:00 – 15:30",
      items: [
        { id: "rr-1", name: "手磨紅米銀網腸粉", en: "Steamed Red Rice Flour Roll Stuffed with Prawn", tier: "XL", signature: true },
        { id: "rr-2", name: "布拉腸醬白腸粉", en: "Steamed Rice Flour Roll", tier: "L" },
        { id: "rr-3", name: "出爐叉燒滑腸粉", en: "Steamed Rice Flour Roll Stuffed with Barbecued Pork", tier: "XL" },
        { id: "rr-4", name: "安格斯牛肉腸粉", en: "Steamed Rice Flour Roll Stuffed with Beef", tier: "XL" },
        { id: "rr-5", name: "韭黃鮮蝦腸粉", en: "Steamed Rice Flour Roll Stuffed with Shrimp & Chives", tier: "XL" },
        { id: "rr-6", name: "蠔皇鮑魚滑腸粉", en: "Steamed Rice Flour Roll Stuffed with Abalone in Oyster Sauce", tier: "XL", signature: true },
        { id: "rr-7", name: "蔥花炸兩腸粉", en: "Steamed Rice Flour Roll Stuffed with Chinese Cruller", tier: "L" }
      ]
    },
    {
      id: "congee",
      name: "原味生滾粥",
      en: "Congee",
      hours: "11:00 – 15:30",
      items: [
        { id: "cg-1", name: "香蔥安格斯牛肉粥", en: "Boiled Congee with Beef", price: 88 },
        { id: "cg-2", name: "花膠鹹雞粥", en: "Boiled Congee with Salted Chicken & Fish Maw", price: 88 },
        { id: "cg-3", name: "瑤柱鮮鮑片粥", en: "Boiled Congee with Dried Scallop & Sliced Abalone", price: 128 },
        { id: "cg-4", name: "八年陳皮海斑片粥", en: "Boiled Congee with Dried Tangerine Peel & Sliced Grouper", price: 128 }
      ]
    },
    {
      id: "claypot",
      name: "熱辣煲仔飯",
      en: "Claypot Rice",
      hours: "11:00 – 15:30",
      items: [
        { id: "cp-1", name: "生曬臘味煲仔飯", en: "Claypot Rice with Sun-dried Cured Meat", price: 128 },
        { id: "cp-2", name: "豉汁排骨鳳爪煲仔飯", en: "Claypot Rice with Black Bean Pork Ribs & Chicken Feet", price: 128 },
        { id: "cp-3", name: "大澳三寶煲仔飯（蝦乾、吊片、馬友鹹魚）", en: "Claypot Rice with Tai O Three Treasures", price: 128, signature: true }
      ]
    },
    {
      id: "dessert",
      name: "精品甜品",
      en: "Dessert",
      hours: "08:00 – 15:30",
      items: [
        { id: "dt-1", name: "葛仙米西施杏仁茶", en: "Egg White & Almond Tea", tier: "M", signature: true },
        { id: "dt-2", name: "香麻煎堆仔", en: "Fried Sesame Balls with Sweet Sesame Paste", tier: "M" },
        { id: "dt-3", name: "蟠桃蓮蓉壽桃包（2件）", en: "Steamed Lotus Seed Paste Birthday Bun (2 pcs)", tier: "M" },
        { id: "dt-4", name: "乾清棗皇糕", en: "Steamed Coconut Pudding with Red Date", tier: "L" },
        { id: "dt-5", name: "酥炸大良鮮奶卷（4件）", en: "Deep-fried Milk Custard Rolls (4 pcs)", tier: "M" },
        { id: "dt-6", name: "懷舊鬆化蛋散", en: "Deep-fried Egg Pastry with Honey Sauce", tier: "M" },
        { id: "dt-7", name: "黑糖鮮奶燉蛋（凍）", en: "Milk Custard with Brown Sugar (Chilled)", tier: "L" },
        { id: "dt-8", name: "五穀雜糧糕", en: "Steamed Five-Grain Cake", tier: "M" },
        { id: "dt-9", name: "香煎斑蘭黃金糕", en: "Pan-fried Pandan Golden Cake", tier: "XL" },
        { id: "dt-10", name: "桃膠桂花椰汁馬豆糕", en: "Chilled Peach Gum, Osmanthus & Coconut Mung Bean Cake", tier: "S" }
      ]
    },
    {
      id: "specials",
      name: "精品美食",
      en: "Chef Special",
      hours: "11:00 – 15:30",
      items: [
        { id: "cs-1", name: "脆香糯米釀雞翼（3隻）", en: "Crispy Chicken Wings Stuffed with Glutinous Rice (3 pcs)", price: 58 },
        { id: "cs-2", name: "蔥油舟山海蜇", en: "Preserved Jellyfish with Scallion Oil", price: 58 },
        { id: "cs-3", name: "鮮沙薑豬手", en: "Pork Knuckles with Sand Ginger", price: 68 },
        { id: "cs-4", name: "麻香滋味鴨舌拼海蜇", en: "Duck Tongue & Jellyfish in Spicy Sichuan Sauce", price: 88 },
        { id: "cs-5", name: "陳醋珊瑚紅海蜇頭", en: "Chilled Jellyfish Head with Vinegar", price: 88 },
        { id: "cs-6", name: "話梅聖女果", en: "Cherry Tomatoes with Preserved Plum", price: 52 },
        { id: "cs-7", name: "水晶鎮江餚肉", en: "Chilled Crystal Pork with Chinkiang Vinegar", price: 58 },
        { id: "cs-8", name: "台式五香牛腱", en: "Marinated Beef Shin", price: 68 },
        { id: "cs-9", name: "鮑魚汁炆鳳爪", en: "Braised Chicken Feet with Abalone Sauce", price: 58 },
        { id: "cs-10", name: "百香果無骨鳳爪", en: "Boneless Chicken Feet with Passion Fruit", price: 65, signature: true },
        { id: "cs-11", name: "椒鹽一口豆腐粒", en: "Salt & Pepper Tofu", price: 48, signature: true },
        { id: "cs-12", name: "蜂蜜柚子蝦球（5隻）", en: "Deep-fried Prawn with Honey & Pomelo Sauce (5 pcs)", price: 68, signature: true },
        { id: "cs-13", name: "精品五福拼盤（叉燒、秋葵、鴨舌、海蜇頭、鮮淮山）", en: "Assorted Appetizer Delights", price: 198, signature: true },
        { id: "cs-14", name: "胡椒酸菜鴨紅豬肚", en: "Peppery Pickled Mustard Soup with Duck Blood & Pork Tripe", price: 58 },
        { id: "cs-15", name: "星洲金沙脆魚皮", en: "Fried Crispy Fish Skin with Salted Egg", price: 68 },
        { id: "cs-16", name: "煙燻樟茶鴨", en: "Tea Smoked Duck", price: 68 },
        { id: "cs-17", name: "蜂蜜桂花鮮淮山", en: "Iced Fresh Yam with Osmanthus & Honey", price: 52 },
        { id: "cs-18", name: "蝦籽鮑魚汁扣柚皮", en: "Braised Pomelo Peel with Shrimp Roe & Abalone Sauce", price: 50 },
        { id: "cs-19", name: "XO醬銀芽炒腸粉", en: "Fried Rice Flour Rolls with XO Sauce", price: 58 },
        { id: "cs-20", name: "拾味椒鹽魷魚鬚", en: "Crispy Squid with Spicy Salt", price: 68 },
        { id: "cs-21", name: "鮮雜果咕嚕肉", en: "Sweet & Sour Pork with Fruit", price: 68 }
      ]
    },
    {
      id: "vegetable",
      name: "田園青蔬",
      en: "Vegetable",
      hours: "11:00 – 15:30",
      items: [
        { id: "vg-1", name: "百合菌耳炒勝瓜", en: "Stir-fried Luffa with Black Fungus & Lily Bulb", price: 88 },
        { id: "vg-2", name: "拍蒜炒菜心苗", en: "Stir-fried Choy Sum with Mashed Garlic", price: 88 },
        { id: "vg-3", name: "高湯灼翠綠菜遠", en: "Poached Vegetables in Broth", price: 45 },
        { id: "vg-4", name: "蟲草花鮮百合貴妃耳浸菜苗", en: "Seasonal Vegetables with Cordyceps Flower, Lily Bulb & Fungus", price: 88 },
        { id: "vg-5", name: "椒絲腐乳炒唐生菜", en: "Stir-fried Chinese Lettuce with Chili Fermented Bean Curd", price: 88 },
        { id: "vg-6", name: "清湯荷塘三寶（蓮藕、栗子、菌肉）", en: "Stir-fried Lotus Root, Chestnut & Wild Mushrooms in Broth", price: 88 },
        { id: "vg-7", name: "參巴醬炒芥蘭", en: "Stir-fried Gai Lan with Sambal Sauce", price: 88 },
        { id: "vg-8", name: "白灼三寶蔬", en: "Poached Trio Vegetables", price: 88 },
        { id: "vg-9", name: "上湯瑤柱浸菜苗", en: "Seasonal Vegetables with Dried Scallop in Broth", price: 88 },
        { id: "vg-10", name: "鮑魚汁鹿茸菌炆豆腐", en: "Braised Tofu with Deer Antler Mushroom in Abalone Sauce", price: 88 },
        { id: "vg-11", name: "菜脯肉鬆煎蛋角", en: "Pan-fried Egg Omelette with Preserved Radish & Minced Pork", price: 88 }
      ]
    },
    {
      id: "roast",
      name: "明爐炭火燒味",
      en: "Signature Barbecued",
      hours: "11:00 – 15:30",
      note: "所有飯類可轉上湯米粉／米線／河粉。",
      items: [
        { id: "rt-1", name: "蜂蜜醬燒黑豚叉燒皇", en: "Honey Roasted Barbecued Pork", price: 168, signature: true },
        { id: "rt-2", name: "黑豚叉燒飯（碗）", en: "Barbecued Pork Rice (Bowl)", price: 78 },
        { id: "rt-3", name: "脆皮燒肉飯（碗）", en: "Roasted Pork Belly Rice (Bowl)", price: 78 },
        { id: "rt-4", name: "頭抽油雞飯（碗）", en: "Roasted Chicken Rice (Bowl)", price: 68 },
        { id: "rt-5", name: "燒鵝皇飯（碗）", en: "Roasted Goose Rice (Bowl)", price: 78 },
        { id: "rt-6", name: "荔枝柴燻香燒鵝皇（例牌）", en: "Signature Roasted Goose (Regular)", price: 168, signature: true },
        { id: "rt-7", name: "乾蔥頭抽文昌雞（半隻）", en: "Poached Chicken with Scallions & Dark Soy Sauce (Half)", price: 168 },
        { id: "rt-8", name: "冰燒三層肉（9件）", en: "Roasted Pork Belly (9 pcs)", price: 98 },
        { id: "rt-9", name: "蔣燒石岐乳鴿（隻）", en: "Roasted Pigeon (1 pc)", price: 68 }
      ]
    },
    {
      id: "noodles",
      name: "大師粉麵飯",
      en: "Rice or Noodles",
      hours: "11:00 – 15:30",
      items: [
        { id: "nd-1", name: "窩燒鮑魚雞粒飯", en: "Fried Rice with Abalone & Diced Chicken in Pot", price: 158, signature: true },
        { id: "nd-2", name: "上湯野菌肉絲香煎麵", en: "Fried Noodles with Mushroom & Pork Strips", price: 118 },
        { id: "nd-3", name: "金榜醬叉燒帶子粒炒飯", en: "Fried Rice with BBQ Pork & Diced Scallop in Golden Sauce", price: 138 },
        { id: "nd-4", name: "台山黃鱔焗飯", en: "Taishan Yellow Eel Claypot Rice", price: 148 },
        { id: "nd-5", name: "海參瑤柱珍菌炆伊麵", en: "Braised E-Fu Noodles with Sea Cucumber, Dried Scallop & Mushroom", price: 128 },
        { id: "nd-6", name: "乾炒安格斯牛河", en: "Fried Flat Rice Noodles with Beef", price: 138 },
        { id: "nd-7", name: "龍門海鮮炒鴛鴦米", en: "Fried Rice Vermicelli with Assorted Seafood", price: 128 },
        { id: "nd-8", name: "宮廷菜膽雲吞雞", en: "Imperial Vegetable Heart Wonton Chicken", price: 158 },
        { id: "nd-9", name: "勝瓜瑤柱海皇泡飯", en: "Rice with Luffa, Dried Scallop & Seafood in Soup", price: 158 },
        { id: "nd-10", name: "五香牛雜炒河粉", en: "Fried Rice Noodles with Five-spice Beef Offal", price: 138 },
        { id: "nd-11", name: "蟹皇海鮮炒飯", en: "Fried Rice with Crab Roe & Assorted Seafood", price: 148 },
        { id: "nd-12", name: "韓式蝦球煎脆米", en: "Korean-style Crispy Rice with Prawn Balls", price: 138 },
        { id: "nd-13", name: "XO醬酸菜花膠絲炆米粉", en: "Braised Rice Vermicelli with Shredded Fish Maw & Pickled Vegetable", price: 128 }
      ]
    },
    {
      id: "weekend",
      name: "假日早市優惠",
      en: "Weekend Morning Special",
      hours: "六日及假期 10:50 前",
      note: "星期六、日及公眾假期上午 10:50 前落單（以電腦入單計），中午 11:59 前結賬及離座方可享用優惠價，只限堂食，另收加一服務費。",
      items: [
        { id: "wk-duo", name: "超值孖寶【自選2款】", en: "可選：鮮鯪魚肉煎釀茄子 / 羅漢齊滑腸粉 / 蔥花炸兩腸粉 / 香麻煎堆仔 / 香煎黃金小米糕 / 手剁陳皮牛肉球 / 香煎蝦米腸粉 / 羊肚耳濃湯鮮竹卷 / 懷舊鬆化蛋散 / 蟹籽鮮蝦燒賣(2件) / 黃金鮮味蝦餃皇(2件) / 時菜鮮鯪魚球 / 薄皮京川餃子 / 臘肉雞粒粒蒸飯 / 鳳爪排骨蒸飯 / 菜乾花生豬骨粥", price: 46.8, promo: true, signature: true },
        { id: "wk-158-1", name: "香滑麻蓉包（2件）", en: "$15.8 二選一（每兩位限 1 份，以茶位計）", price: 15.8, promo: true },
        { id: "wk-158-2", name: "懷舊香茜餃（2件）", en: "$15.8 二選一（每兩位限 1 份，以茶位計）", price: 15.8, promo: true },
        { id: "wk-248-1", name: "菜乾花生豬骨粥", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-2", name: "鳳爪排骨蒸飯", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-3", name: "臘肉雞粒粒蒸飯", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-4", name: "家鄉炒米粉", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-5", name: "薑汁千層糕", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-6", name: "珍珠咸水角", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-7", name: "豉味醬汁蒸鳳爪", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-8", name: "布拉滑腸粉", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-248-9", name: "生曬臘味糯米包（2件）", en: "假日早市優惠 $24.8", price: 24.8, promo: true },
        { id: "wk-278-1", name: "巧手潮洲小粉果", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-2", name: "香芋鴨腳扎", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-3", name: "羊城臘腸卷", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-4", name: "芝麻芋絲脆軟夾", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-5", name: "鮮鯪魚肉煎釀尖椒", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-6", name: "手工松茸小籠包", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-278-7", name: "香煎臘味蘿蔔糕", en: "假日早市優惠 $27.8", price: 27.8, promo: true },
        { id: "wk-308-1", name: "鮮蝦水晶菜苗餃", en: "假日早市優惠 $30.8", price: 30.8, promo: true },
        { id: "wk-308-2", name: "冶味咖哩蒸土魷", en: "假日早市優惠 $30.8", price: 30.8, promo: true },
        { id: "wk-308-3", name: "百花蒸釀魚肚", en: "假日早市優惠 $30.8", price: 30.8, promo: true },
        { id: "wk-308-4", name: "花膠灌湯餃", en: "假日早市優惠 $30.8", price: 30.8, promo: true }
      ]
    }
  ]
};
