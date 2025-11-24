import { ActivityType, DaySchedule, FlightInfo, Accommodation } from './types';

export const ITINERARY_DATA: DaySchedule[] = [
  {
    id: 'day1',
    date: '6月1日',
    dayOfWeek: '日',
    title: '抵達、博多街區巡禮',
    weather: { temp: 24, condition: 'Sunny' },
    activities: [
      {
        id: 'd1-1',
        time: '09:00',
        title: '抵達福岡機場',
        location: 'Fukuoka Airport',
        type: ActivityType.TRANSPORT,
        description: '地鐵前往博多站 → 寄放行李'
      },
      {
        id: 'd1-2',
        time: '上午',
        title: '櫛田神社參拜 ＋ Canal City',
        location: 'Kushida Shrine',
        type: ActivityType.SIGHTSEEING,
        tags: ['必去', '歷史'],
        description: '博多總鎮守，著名的山笠祭發源地。隨後前往運河城購物。'
      },
      {
        id: 'd1-3',
        time: '午餐',
        title: '吉塚鰻魚屋',
        location: 'Yoshizuka Unagiya',
        type: ActivityType.FOOD,
        tags: ['必吃', '百年老店'],
        description: '百年鰻魚飯老店，建議提前排隊。'
      },
      {
        id: 'd1-4',
        time: '下午',
        title: '川端通商店街',
        location: 'Kawabata Shopping Arcade',
        type: ActivityType.SIGHTSEEING,
        description: '博多最古老的商店街，適合街拍。'
      },
      {
        id: 'd1-5',
        time: '傍晚',
        title: '中洲川端河畔',
        location: 'Nakasu',
        type: ActivityType.SIGHTSEEING,
        description: '攝影好去處，欣賞河畔夕陽。'
      },
      {
        id: 'd1-6',
        time: '晚餐',
        title: '利久牛舌 博多店',
        location: 'Gyutan Sumiyaki Rikyu Hakata',
        type: ActivityType.FOOD,
        tags: ['必吃'],
        description: '來自仙台的著名厚切牛舌。'
      },
      {
        id: 'd1-7',
        time: '住宿',
        title: '博多站周邊飯店',
        location: 'Hakata Station',
        type: ActivityType.ACCOMMODATION,
      }
    ]
  },
  {
    id: 'day2',
    date: '6月2日',
    dayOfWeek: '一',
    title: '太宰府神社與老街巡禮',
    weather: { temp: 25, condition: 'Cloudy' },
    activities: [
      {
        id: 'd2-1',
        time: '早餐',
        title: 'Tanya Hakata 牛舌定食',
        location: 'Tanya Hakata',
        type: ActivityType.FOOD,
        description: '博多站一番街著名的早餐牛舌。'
      },
      {
        id: 'd2-2',
        time: '上午',
        title: '太宰府天滿宮參拜',
        location: 'Dazaifu Tenmangu',
        type: ActivityType.SIGHTSEEING,
        description: '搭乘西鐵電車前往。學問之神，梅花名所。'
      },
      {
        id: 'd2-3',
        time: '午餐',
        title: 'かのや蕎麥麵',
        location: 'Kanoya Soba Dazaifu',
        type: ActivityType.FOOD,
        description: '在太宰府享用日式蕎麥麵。'
      },
      {
        id: 'd2-4',
        time: '下午',
        title: '九州國立博物館 & 參道老街',
        location: 'Kyushu National Museum',
        type: ActivityType.SIGHTSEEING,
        description: '參觀博物館建築，於參道街拍。'
      },
      {
        id: 'd2-5',
        time: '傍晚',
        title: '天神 Loft & 藥妝採買',
        location: 'Tenjin Loft',
        type: ActivityType.SHOPPING,
        description: '返回天神區域進行採購。'
      },
      {
        id: 'd2-6',
        time: '晚餐',
        title: '一蘭拉麵 總本店',
        location: 'Ichiran Main Shop',
        type: ActivityType.FOOD,
        tags: ['必吃', '地標'],
        description: '位於中洲的總本店，掛有燈籠塔。'
      },
      {
        id: 'd2-7',
        time: '伴手禮',
        title: '梅枝餅、博多阪急',
        location: 'Hakata Hankyu',
        type: ActivityType.SHOPPING,
        tags: ['必買'],
        description: '太宰府名產梅枝餅。'
      }
    ]
  },
  {
    id: 'day3',
    date: '6月3日',
    dayOfWeek: '二',
    title: '祇園與中洲歷史街區',
    weather: { temp: 23, condition: 'Rainy' },
    activities: [
      {
        id: 'd3-1',
        time: '上午',
        title: '東長寺 & 博多町家故居館',
        location: 'Tochoji Temple',
        type: ActivityType.SIGHTSEEING,
        tags: ['大佛', '文化'],
        description: '參拜日本最大木造大佛，體驗博多傳統文化。'
      },
      {
        id: 'd3-2',
        time: '午餐',
        title: '山屋本店 牛腸鍋',
        location: 'Hakata Motsunabe Yamanaka',
        type: ActivityType.FOOD,
        tags: ['必吃', '福岡名物'],
        description: '體驗道地的味噌口味牛腸鍋。'
      },
      {
        id: 'd3-3',
        time: '下午',
        title: '福岡亞洲美術館',
        location: 'Fukuoka Asian Art Museum',
        type: ActivityType.SIGHTSEEING,
        tags: ['雨天備案'],
        description: '欣賞亞洲現代藝術。'
      },
      {
        id: 'd3-4',
        time: '傍晚',
        title: '祇園古街街拍',
        location: 'Gion Fukuoka',
        type: ActivityType.SIGHTSEEING,
      },
      {
        id: 'd3-5',
        time: '晚餐',
        title: '元祖壽司',
        location: 'Ganso Sushi',
        type: ActivityType.FOOD,
      }
    ]
  },
  {
    id: 'day4',
    date: '6月4日',
    dayOfWeek: '三',
    title: '門司港＋小倉復古探索',
    weather: { temp: 26, condition: 'Sunny' },
    activities: [
      {
        id: 'd4-1',
        time: '上午',
        title: '門司港懷舊區',
        location: 'Mojiko Station',
        type: ActivityType.SIGHTSEEING,
        tags: ['復古', '攝影'],
        description: '搭JR至門司港。參觀舊稅關、海峽步道。'
      },
      {
        id: 'd4-2',
        time: '午餐',
        title: 'BEAR FRUITS 燒咖哩',
        location: 'Bear Fruits Mojiko',
        type: ActivityType.FOOD,
        tags: ['必吃', '名物'],
        description: '門司港特色的焗烤咖哩。'
      },
      {
        id: 'd4-3',
        time: '下午',
        title: '小倉城 & Tanga 市場',
        location: 'Kokura Castle',
        type: ActivityType.SIGHTSEEING,
        description: '轉往小倉，散步於旦過市場感受在地氣息。'
      },
      {
        id: 'd4-4',
        time: '晚餐',
        title: '小倉居酒屋 / もつ鍋おおやま',
        location: 'Motsunabe Oyama',
        type: ActivityType.FOOD,
      }
    ]
  },
  {
    id: 'day5',
    date: '6月5日',
    dayOfWeek: '四',
    title: '天神與藥院文青街拍',
    weather: { temp: 27, condition: 'Sunny' },
    activities: [
      {
        id: 'd5-1',
        time: '早餐',
        title: 'Manu Coffee 藥院本店',
        location: 'Manu Coffee Yakuin',
        type: ActivityType.FOOD,
        tags: ['文青'],
        description: '享受福岡著名的特色咖啡。'
      },
      {
        id: 'd5-2',
        time: '上午',
        title: '天神地下街 & 警固神社',
        location: 'Tenjin Underground Shopping Center',
        type: ActivityType.SHOPPING,
        description: '舒適的地下購物空間與神社參拜。'
      },
      {
        id: 'd5-3',
        time: '午餐',
        title: '水炊き長野 (雞肉鍋)',
        location: 'Mizutaki Nagano',
        type: ActivityType.FOOD,
        tags: ['必吃', '預約困難'],
        description: '福岡名物水炊雞肉鍋老店。'
      },
      {
        id: 'd5-4',
        time: '下午',
        title: '天神中央公園 / 藥院巷弄',
        location: 'Tenjin Central Park',
        type: ActivityType.SIGHTSEEING,
        description: '雜貨小店與甜點店探索。'
      },
      {
        id: 'd5-5',
        time: '晚餐',
        title: '牛たん炭焼 利久 (天神分店)',
        location: 'Rikyu Tenjin',
        type: ActivityType.FOOD,
      },
      {
        id: 'd5-6',
        time: '伴手禮',
        title: '大丸百貨 / 椒房庵明太子',
        location: 'Daimaru Fukuoka Tenjin',
        type: ActivityType.SHOPPING,
        tags: ['必買'],
      }
    ]
  },
  {
    id: 'day6',
    date: '6月6日',
    dayOfWeek: '五',
    title: '博多歷史與巷弄探索',
    weather: { temp: 25, condition: 'Cloudy' },
    activities: [
      {
        id: 'd6-1',
        time: '上午',
        title: '住吉神社 & 清流公園',
        location: 'Sumiyoshi Shrine Fukuoka',
        type: ActivityType.SIGHTSEEING,
        description: '武士守護神參拜。'
      },
      {
        id: 'd6-2',
        time: '午餐',
        title: '地雞屋烤雞定食 or 博多豚骨拉麵',
        location: 'Hakata Station',
        type: ActivityType.FOOD,
      },
      {
        id: 'd6-3',
        time: '下午',
        title: '春吉老街 & 咖啡廳',
        location: 'Haruyoshi',
        type: ActivityType.SIGHTSEEING,
        description: '小型文青咖啡廳探索。'
      },
      {
        id: 'd6-4',
        time: '晚餐',
        title: '博多站居酒屋 / 鐵板燒',
        location: 'Hakata Station',
        type: ActivityType.FOOD,
      }
    ]
  },
  {
    id: 'day7',
    date: '6月7日',
    dayOfWeek: '六',
    title: '購物＋自由探索日',
    weather: { temp: 28, condition: 'Sunny' },
    activities: [
      {
        id: 'd7-1',
        time: '上午',
        title: '天神 Core / VIORO',
        location: 'VIORO',
        type: ActivityType.SHOPPING,
        description: '潮流百貨逛街。'
      },
      {
        id: 'd7-2',
        time: '午餐',
        title: '回訪喜歡的餐廳',
        location: 'Tenjin',
        type: ActivityType.FOOD,
      },
      {
        id: 'd7-3',
        time: '下午',
        title: '補買伴手禮',
        location: 'Hakata Hankyu',
        type: ActivityType.SHOPPING,
        tags: ['最後衝刺'],
        description: '博多阪急、機場免稅店預備。'
      },
      {
        id: 'd7-4',
        time: '晚餐',
        title: '任選日式料理',
        location: 'Fukuoka',
        type: ActivityType.FOOD,
      }
    ]
  },
  {
    id: 'day8',
    date: '6月8日',
    dayOfWeek: '日',
    title: '返回台灣',
    weather: { temp: 26, condition: 'Sunny' },
    activities: [
      {
        id: 'd8-1',
        time: '早餐',
        title: '麵包咖啡店',
        location: 'Hakata Station',
        type: ActivityType.FOOD,
      },
      {
        id: 'd8-2',
        time: '前往',
        title: '前往福岡機場',
        location: 'Fukuoka Airport',
        type: ActivityType.TRANSPORT,
        description: '建議搭乘地鐵，預留2小時。'
      },
      {
        id: 'd8-3',
        time: '返程',
        title: '搭機返國',
        location: 'Fukuoka Airport',
        type: ActivityType.OTHER,
      }
    ]
  }
];

export const FLIGHT_INFO: FlightInfo[] = [
  {
    type: 'DEPARTURE',
    date: '2025-06-01',
    time: '09:00 (抵達)',
    airport: '福岡機場 (FUK)',
  },
  {
    type: 'RETURN',
    date: '2025-06-08',
    time: 'TBD',
    airport: '福岡機場 (FUK)',
  }
];

export const ACCOMMODATION_INFO: Accommodation = {
  name: '博多站周邊飯店',
  address: '博多站 (Hakata Station Area)',
  checkIn: '15:00',
  checkOut: '10:00'
};

export const EMERGENCY_CONTACTS = [
  { name: '警察局', number: '110' },
  { name: '火警/救護車', number: '119' },
  { name: '外交部旅外國人急難救助', number: '+886-800-085-095' }
];