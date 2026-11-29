/**
 * 《言霊の旅》擴充資料包 DLC：星詠みの離宮（r7）＋ 800 題 N4–N1 擴充題庫組裝
 * 載入於 data.js 之後，將 DLC 區域、魔物、傳說裝備、任務、成就、閱讀副本與擴充題庫掛載進 window.GAME_DATA。
 */
(function (global) {
  'use strict';

  var D = global.GAME_DATA;
  if (!D) return;

  // ============================================================================
  // 1. DLC Region r7: 星詠みの離宮（後日談終局 DLC）
  // ============================================================================
  var DLC_REGION_R7 = {
    id: 'r7',
    order: 7,
    isDlc: true,
    name: '星詠みの離宮',
    rubyName: '<ruby>星詠<rt>ほしよ</rt></ruby>みの<ruby>離宮<rt>りきゅう</rt></ruby>',
    subtitle: '蒼穹の彼方・星辰と真言の終局殿',
    jlpt: 'N2–N1 後日談 DLC',
    unlockLevel: null,
    prevRegionId: 'r6',
    difficulty: 7,
    desc: '唯有淨化聖域沈默魔王後方能踏足的雲上星宮。漂浮於無垠夜空的回廊之中，歷代賢者留下的星辰真言正等待著能駕馭所有語境的言靈継承者。',
    themeColor: '#a78bfa',
    kanjiEmblem: '星',
    mapPos: { x: 410, y: 86 },
    enemyIds: ['en_r7_starweaver', 'en_r7_chronicle'],
    bossId: 'boss_r7_astralis',
    dropTable: [
      { itemId: 'con_elixir', chance: 0.28 },
      { itemId: 'con_fever_charm', chance: 0.24 },
      { itemId: 'con_break_scroll', chance: 0.22 },
      { itemId: 'ac_celestial_astrolabe', chance: 0.08 }
    ],
    events: [
      {
        id: 'ev_r7_1',
        title: '星盤の観測台',
        desc: '你在離宮中庭發現一座緩緩旋轉的黃金渾天儀，刻環上閃耀著古今交錯的日本語韻律。',
        jpQuote: '<ruby>星々<rt>ほしぼし</rt></ruby>の<ruby>巡<rt>めぐ</rt></ruby>りに<ruby>耳<rt>みみ</rt></ruby>を<ruby>澄<rt>す</rt></ruby>ませば、<ruby>言霊<rt>ことだま</rt></ruby>の<ruby>源流<rt>げんりゅう</rt></ruby>が<ruby>見<rt>み</rt></ruby>えてくる。',
        choices: [
          {
            label: '調整星盤刻度，傾聽天體共鳴',
            resultText: '清澈的星輝化為溫潤魔力湧入周身，所有疲憊一掃而空並獲得豐厚歷練！',
            reward: { exp: 260, gold: 180, hpPct: 40, mpPct: 50, itemId: null }
          },
          {
            label: '拾起星盤基座旁封存的秘卷',
            resultText: '你解開了古賢留下的封蠟，取出一張珍貴的破防卷軸與星宮金幣！',
            reward: { exp: 160, gold: 320, hpPct: 0, mpPct: 0, itemId: 'con_break_scroll' }
          }
        ]
      },
      {
        id: 'ev_r7_2',
        title: '宙に浮かぶ言霊の栞',
        desc: '回廊盡頭飄浮著數枚半透明的書籤，每一枚都封存著旅人跨越六大區域的記憶殘響。',
        jpQuote: '<ruby>言葉<rt>ことば</rt></ruby>を<ruby>紡<rt>つむ</rt></ruby>ぐ<ruby>旅<rt>たび</rt></ruby>に<ruby>終<rt>お</rt></ruby>わりはない。<ruby>次<rt>つぎ</rt></ruby>なる<ruby>一頁<rt>いちぺーじ</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>け。',
        choices: [
          {
            label: '以真言回響溫柔收束書籤',
            resultText: '星光在掌心凝聚，化作精純經驗與一瓶滿溢靈力的秘藥！',
            reward: { exp: 280, gold: 220, hpPct: 20, mpPct: 20, itemId: 'con_elixir' }
          },
          {
            label: '拓印書籤背面的古老星譜',
            resultText: '你記錄下罕見的星宮古語，回到商會必定能換得可觀賞金與熱血護符！',
            reward: { exp: 200, gold: 380, hpPct: 0, mpPct: 0, itemId: 'con_fever_charm' }
          }
        ]
      }
    ]
  };

  if (Array.isArray(D.REGIONS) && !D.REGIONS.some(function (r) { return r.id === 'r7'; })) {
    D.REGIONS.push(DLC_REGION_R7);
  }

  // ============================================================================
  // 2. DLC Enemies (2 Normal + 1 Endgame Boss)
  // ============================================================================
  var DLC_ENEMIES = [
    {
      id: 'en_r7_starweaver',
      regionId: 'r7',
      isBoss: false,
      name: '星織りの幻蛾',
      jpName: '<ruby>星織<rt>ほしお</rt></ruby>りの<ruby>幻蛾<rt>げんが</rt></ruby>',
      level: 26,
      maxHp: 560,
      atk: 72,
      breakMax: 3,
      weakness: 'conjugation',
      weaknessLabel: '活用・敬語',
      exp: 440,
      gold: 420,
      lore: '雙翼灑落銀紫星粉的蒼穹靈蛾，常以似是而非的敬語與複合動詞混淆旅人的聽覺。'
    },
    {
      id: 'en_r7_chronicle',
      regionId: 'r7',
      isBoss: false,
      name: '星屑の斷簡魔導書',
      jpName: '<ruby>星屑<rt>ほしくず</rt></ruby>の<ruby>断簡<rt>だんかん</rt></ruby><ruby>魔導書<rt>まどうしょ</rt></ruby>',
      level: 27,
      maxHp: 600,
      atk: 76,
      breakMax: 4,
      weakness: 'reorder',
      weaknessLabel: '句子重組',
      exp: 480,
      gold: 460,
      lore: '書頁在星風中肆意翻飛的浮游禁典，唯有精準重組錯亂的文脈與語序方能將其封印。'
    },
    {
      id: 'boss_r7_astralis',
      regionId: 'r7',
      isBoss: true,
      name: '星詠みの大賢者・アストラリス',
      jpName: '<ruby>星詠<rt>ほしよ</rt></ruby>みの<ruby>大賢者<rt>だいけんじゃ</rt></ruby>・アストラリス',
      level: 30,
      maxHp: 1180,
      atk: 84,
      breakMax: 5,
      weakness: 'particle',
      weaknessLabel: '文法・句型',
      exp: 2000,
      gold: 2400,
      lore: '鎮守蒼穹離宮、觀測萬千言靈軌跡的星詠大賢者。為考驗繼承者是否真正融通 N4 至 N1 之道而降臨。',
      introLine: {
        jp: '<ruby>聖域<rt>せいいき</rt></ruby>の<ruby>沈黙<rt>ちんもく</rt></ruby>を<ruby>払<rt>はら</rt></ruby>いし<ruby>旅人<rt>たびびと</rt></ruby>よ。<ruby>星々<rt>ほしぼし</rt></ruby>が<ruby>紡<rt>つむ</rt></ruby>ぐ<ruby>最後<rt>さいご</rt></ruby>の<ruby>試練<rt>しれん</rt></ruby>、<ruby>受<rt>う</rt></ruby>け<ruby>止<rt>と</rt></ruby>めてみせよ！',
        zh: '驅散聖域沈默的旅人啊。接下這場由群星編織的最終試煉吧！',
        tts: 'せいいきのちんもくをはらいしたびびとよ。ほしぼしがつむぐさいごのしれん、うけとめてみせよ！'
      },
      hitLine: {
        jp: 'みごとだ……<ruby>星譜<rt>せいふ</rt></ruby>の<ruby>微<rt>かす</rt></ruby>かな<ruby>揺<rt>ゆ</rt></ruby>らぎすら<ruby>見抜<rt>みぬ</rt></ruby>くとは！',
        zh: '精彩……竟連星譜中如此細微的搖曳都能看穿！',
        tts: 'みごとだ、せいふのかすかなゆらぎすらみぬくとは！'
      },
      breakLine: {
        jp: 'おおっ……<ruby>天球<rt>てんきゅう</rt></ruby>の<ruby>結界<rt>けっかい</rt></ruby>が、<ruby>澄<rt>す</rt></ruby>み<ruby>渡<rt>わた</rt></ruby>る<ruby>真言<rt>しんごん</rt></ruby>に<ruby>響<rt>ひび</rt></ruby>き<ruby>砕<rt>くだ</rt></ruby>けたか！',
        zh: '喔喔……天球結界竟在如此澄澈的真言共鳴下應聲碎裂了嗎！',
        tts: 'おおっ、てんきゅうのけっかいが、すみわたるしんごんにひびきくだけたか！'
      },
      defeatLine: {
        jp: '<ruby>実<rt>み</rt></ruby>に<ruby>見事<rt>みごと</rt></ruby>な<ruby>言霊<rt>ことだま</rt></ruby>であった。<ruby>星詠<rt>ほしよ</rt></ruby>みの<ruby>灯火<rt>ともしび</rt></ruby>、これより<ruby>汝<rt>なんじ</rt></ruby>に<ruby>託<rt>たく</rt></ruby>そう。',
        zh: '真是令人讚嘆的言靈。自此刻起，星詠的燈火便託付於你了。',
        tts: 'じつにみごとなことだまであった。ほしよみのともしび、これよりなんじにたくそう。'
      },
      firstClearReward: {
        gold: 2400,
        exp: 2000,
        itemId: 'wp_starlight_quill'
      }
    }
  ];

  DLC_ENEMIES.forEach(function (enemy) {
    if (Array.isArray(D.ENEMIES)) {
      if (!D.ENEMIES.some(function (e) { return e.id === enemy.id; })) D.ENEMIES.push(enemy);
    } else if (D.ENEMIES && typeof D.ENEMIES === 'object') {
      D.ENEMIES[enemy.id] = enemy;
    }
  });

  // ============================================================================
  // 3. DLC Legendary Equipment (Weapon / Armor / Accessory)
  // ============================================================================
  var DLC_ITEMS = [
    {
      id: 'wp_starlight_quill',
      name: '星詠みの羽根筆',
      jpName: '<ruby>星詠<rt>ほしよ</rt></ruby>みの<ruby>羽根筆<rt>はねふで</rt></ruby>',
      type: 'weapon',
      rarity: 'legendary',
      icon: 'staff',
      price: 3600,
      shoppable: false,
      minRegion: 7,
      desc: '以蒼穹星光織成的終極羽筆，揮動間能將繁複的語彙與文脈化作燦爛星流。',
      stats: { INT: 34, WIS: 26, CHA: 22, maxHp: 40, maxMp: 55 }
    },
    {
      id: 'ar_astral_robe',
      name: '蒼穹星紋の礼装',
      jpName: '<ruby>蒼穹<rt>そうきゅう</rt></ruby><ruby>星紋<rt>せいもん</rt></ruby>の<ruby>礼装<rt>れいそう</rt></ruby>',
      type: 'armor',
      rarity: 'legendary',
      icon: 'robe',
      price: 3200,
      shoppable: true,
      minRegion: 7,
      desc: '繡有古星圖紋章的深紫星宮法衣，賦予旅人從容應對最高階試煉的守護。',
      stats: { INT: 26, WIS: 32, CHA: 28, maxHp: 260, maxMp: 80 }
    },
    {
      id: 'ac_celestial_astrolabe',
      name: '星盤の言靈儀',
      jpName: '<ruby>星盤<rt>せいばん</rt></ruby>の<ruby>言霊儀<rt>ことだまぎ</rt></ruby>',
      type: 'accessory',
      rarity: 'legendary',
      icon: 'charm',
      price: 2600,
      shoppable: true,
      minRegion: 7,
      desc: '能校準萬千詞彙軌道的微型星儀，配戴後可大幅提升洞察力與交涉魅力。',
      stats: { INT: 24, WIS: 24, CHA: 22, maxHp: 80, maxMp: 60 }
    }
  ];

  DLC_ITEMS.forEach(function (item) {
    if (Array.isArray(D.ITEMS)) {
      if (!D.ITEMS.some(function (it) { return it.id === item.id; })) D.ITEMS.push(item);
    } else if (D.ITEMS && typeof D.ITEMS === 'object') {
      D.ITEMS[item.id] = item;
    }
  });

  // ============================================================================
  // 4. DLC Quests & Achievements
  // ============================================================================
  var DLC_QUESTS = [
    {
      id: 'q_main_7',
      category: 'main',
      title: '外傳終章：星詠みの離宮',
      desc: '踏上雲端後日談區域「星詠みの離宮」，通過星辰考驗並擊敗「星詠みの大賢者・アストラリス」。',
      targetType: 'defeat_boss',
      targetId: 'boss_r7_astralis',
      targetCount: 1,
      reward: { exp: 1800, gold: 2200, sp: 2, title: '星詠みの継承者' }
    },
    {
      id: 'q_dlc_reading',
      category: 'side',
      title: 'DLC 支線：解讀蒼穹星譜',
      desc: '前往閱讀副本通關星宮文獻「翻訳不可能性の彼方に」，洞察跨語言思維的奧義。',
      targetType: 'clear_reading',
      targetId: 'rd_dlc_2',
      targetCount: 1,
      reward: { exp: 950, gold: 1200, itemId: 'ac_celestial_astrolabe' }
    },
    {
      id: 'q_dlc_answers',
      category: 'side',
      title: 'DLC 支線：千言星河的求道者',
      desc: '在冒險與刷題旅途中累計答對 150 道日文題目，讓言靈星海更加璀璨。',
      targetType: 'correct_answers',
      targetCount: 150,
      reward: { exp: 1100, gold: 1500, sp: 2 }
    }
  ];

  DLC_QUESTS.forEach(function (q) {
    if (Array.isArray(D.QUESTS)) {
      if (!D.QUESTS.some(function (x) { return x.id === q.id; })) D.QUESTS.push(q);
    } else if (D.QUESTS && typeof D.QUESTS === 'object') {
      D.QUESTS[q.id] = q;
    }
  });

  var DLC_ACHIEVEMENTS = [
    {
      id: 'ach_dlc_astralis',
      name: '星辰の真言',
      icon: 'star',
      desc: '在 DLC 區域「星詠みの離宮」擊敗星詠みの大賢者・アストラリス。',
      checkType: 'defeat_boss',
      targetId: 'boss_r7_astralis',
      target: 1,
      reward: { gold: 800, sp: 2, title: '蒼穹の言霊師' }
    },
    {
      id: 'ach_dlc_all_readings',
      name: '星海閱覽者',
      icon: 'book',
      desc: '累計通關全部 12 座古代與蒼穹閱讀副本。',
      checkType: 'readingCleared',
      target: 12,
      reward: { gold: 650, sp: 2, title: '星海閱覽者' }
    }
  ];

  DLC_ACHIEVEMENTS.forEach(function (ach) {
    if (Array.isArray(D.ACHIEVEMENTS)) {
      if (!D.ACHIEVEMENTS.some(function (a) { return a.id === ach.id; })) D.ACHIEVEMENTS.push(ach);
    } else if (D.ACHIEVEMENTS && typeof D.ACHIEVEMENTS === 'object') {
      D.ACHIEVEMENTS[ach.id] = ach;
    }
  });

  // ============================================================================
  // 5. DLC Reading Dungeons (2 New Passages: N2 & N1)
  // ============================================================================
  var DLC_READINGS = [
    {
      id: 'rd_dlc_1',
      title: '星を数える言葉——四季と天体観',
      jpTitle: '<ruby>星<rt>ほし</rt></ruby>を<ruby>数<rt>かぞ</rt></ruby>える<ruby>言葉<rt>ことば</rt></ruby>——<ruby>四季<rt>しき</rt></ruby>と<ruby>天体観<rt>てんたいかん</rt></ruby>',
      topic: '星宮文化・自然語彙（DLC）',
      jlpt: 'N2',
      unlockRegionId: 'r7',
      desc: '探討日本語如何以「天の川」「星月夜」「昴」等詩意詞彙捕捉四季夜空，並反思現代光害下感性的變化。',
      rewardExp: 520,
      rewardGold: 540,
      paragraphs: [
        {
          html: '<ruby>古来<rt>こらい</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>では<ruby>夜空<rt>よぞら</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>を<ruby>単<rt>たん</rt></ruby>なる<ruby>天体<rt>てんたい</rt></ruby>としてだけでなく、<ruby>季節<rt>きせつ</rt></ruby>の<ruby>移<rt>うつ</rt></ruby>ろいや<ruby>農作業<rt>のうさぎょう</rt></ruby>の<ruby>目印<rt>めじるし</rt></ruby>として<ruby>親<rt>した</rt></ruby>しんできた。<span class="key-sentence" data-q="0"><ruby>例<rt>たと</rt></ruby>えば「<ruby>星月夜<rt>ほしづきよ</rt></ruby>」という<ruby>言葉<rt>ことば</rt></ruby>は、<ruby>月<rt>つき</rt></ruby>が<ruby>出<rt>で</rt></ruby>ていなくても<ruby>星<rt>ほし</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>だけで<ruby>月夜<rt>つきよ</rt></ruby>のように<ruby>明<rt>あか</rt></ruby>るい<ruby>夜<rt>よる</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>している。</span>この<ruby>一語<rt>いちご</rt></ruby>にも、<ruby>暗闇<rt>くらやみ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>微<rt>かす</rt></ruby>かな<ruby>光<rt>ひかり</rt></ruby>を<ruby>見出<rt>みいだ</rt></ruby>す<ruby>繊細<rt>せんさい</rt></ruby>な<ruby>感性<rt>かんせい</rt></ruby>が<ruby>表<rt>あらわ</rt></ruby>れている。',
          tts: '古来、日本では夜空の星を単なる天体としてだけでなく、季節の移ろいや農作業の目印として親しんできた。例えば「星月夜」という言葉は、月が出ていなくても星の光だけで月夜のように明るい夜を表している。この一語にも、暗闇の中に微かな光を見出す繊細な感性が表れている。'
        },
        {
          html: 'また、<ruby>地方<rt>ちほう</rt></ruby>ごとに<ruby>同<rt>おな</rt></ruby>じ<ruby>星座<rt>せいざ</rt></ruby>へ<ruby>異<rt>こと</rt></ruby>なる<ruby>愛称<rt>あいしょう</rt></ruby>が<ruby>付<rt>つ</rt></ruby>けられてきたことも<ruby>興味深<rt>きょうみぶか</rt></ruby>い。<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>夜空<rt>よぞら</rt></ruby>に<ruby>輝<rt>かがや</rt></ruby>く「<ruby>昴<rt>すばる</rt></ruby>」は、<ruby>星<rt>ほし</rt></ruby>が<ruby>一<rt>ひと</rt></ruby>つに<ruby>集<rt>あつ</rt></ruby>まる<ruby>様子<rt>ようす</rt></ruby>を<ruby>意味<rt>いみ</rt></ruby>する<ruby>古語<rt>こご</rt></ruby>「<ruby>統<rt>す</rt></ruby>ばる」に<ruby>由来<rt>ゆらい</rt></ruby>する。<span class="key-sentence" data-q="1"><ruby>地域<rt>ちいき</rt></ruby>によっては<ruby>六<rt>むっ</rt></ruby>つの<ruby>星<rt>ほし</rt></ruby>に<ruby>見<rt>み</rt></ruby>えることから「<ruby>六連星<rt>むつらぼし</rt></ruby>」と<ruby>呼<rt>よ</rt></ruby>ばれ、<ruby>漁師<rt>りょうし</rt></ruby>や<ruby>農家<rt>のうか</rt></ruby>が<ruby>海<rt>うみ</rt></ruby>の<ruby>荒<rt>あ</rt></ruby>れや<ruby>種<rt>たね</rt></ruby>まきの<ruby>時期<rt>じき</rt></ruby>を<ruby>測<rt>はか</rt></ruby>る<ruby>頼<rt>たよ</rt></ruby>りにしていたのだ。</span>',
          tts: 'また、地方ごとに同じ星座へ異なる愛称が付けられてきたことも興味深い。冬の夜空に輝く「昴」は、星が一つに集まる様子を意味する古語「統ばる」に由来する。地域によっては六つの星に見えることから「六連星」と呼ばれ、漁師や農家が海の荒れや種まきの時期を測る頼りにしていたのだ。'
        },
        {
          html: 'しかし、<ruby>都市<rt>とし</rt></ruby>の<ruby>照明<rt>しょうめい</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えた<ruby>現代<rt>げんだい</rt></ruby>では、<ruby>日常的<rt>にちじょうてき</rt></ruby>に<ruby>満天<rt>まんてん</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>を<ruby>仰<rt>あお</rt></ruby>ぐ<ruby>機会<rt>きかい</rt></ruby>は<ruby>減<rt>へ</rt></ruby>っている。<span class="key-sentence" data-q="2">だからこそ、<ruby>先人<rt>せんじん</rt></ruby>たちが<ruby>星<rt>ほし</rt></ruby>に<ruby>託<rt>たく</rt></ruby>した<ruby>言葉<rt>ことば</rt></ruby>を<ruby>知<rt>し</rt></ruby>ることは、<ruby>見上<rt>みあ</rt></ruby>げる<ruby>風景<rt>ふうけい</rt></ruby>が<ruby>変<rt>か</rt></ruby>わっても<ruby>自然<rt>しぜん</rt></ruby>と<ruby>共<rt>とも</rt></ruby>に<ruby>生<rt>い</rt></ruby>きる<ruby>想像力<rt>そうぞうりょく</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>戻<rt>もど</rt></ruby>す<ruby>手<rt>て</rt></ruby>がかりとなるだろう。</span>',
          tts: 'しかし、都市の照明が増えた現代では、日常的に満天の星を仰ぐ機会は減っている。だからこそ、先人たちが星に託した言葉を知ることは、見上げる風景が変わっても自然と共に生きる想像力を取り戻す手がかりとなるだろう。'
        }
      ],
      questions: [
        {
          category: '詞義理解',
          promptZh: '根據第一段，「星月夜（ほしづきよ）」所描述的是哪一種夜晚？',
          options: [
            '滿月與群星同時高掛、雲層厚重的夜晚',
            '即使沒有月亮，僅靠星光便宛如月夜般明亮的夜晚',
            '因為都市燈火通明而看不見星光的夜晚',
            '新月之夜完全伸手不見五指的漆黑時刻'
          ],
          answerIndex: 1,
          explanation: '第一段明確說明：「月が出ていなくても星の光だけで月夜のように明るい夜を表している」（即使沒有月亮，僅憑星光就如同月夜般明亮的夜晚）。',
          wrongReason: '「星月夜」字面上雖有「月」字，但實際上是指沒有月亮卻因滿天星輝而明亮的夜空。'
        },
        {
          category: '資訊檢索',
          promptZh: '根據第二段，古人將「昴」稱為「六連星」並在生活中如何運用？',
          options: [
            '作為皇室祭典演奏雅樂時的固定節拍依據',
            '用來記錄西洋占星術十二宮的誕生順序',
            '供漁夫與農家作為預測海象與播種時機的參考',
            '用來計算都市夜間照明應當開啟的時刻'
          ],
          answerIndex: 2,
          explanation: '第二段提到「漁師や農家が海の荒れや種まきの時期を測る頼りにしていたのだ」，說明漁民與農家會以它預測風浪與農忙時節。',
          wrongReason: '請對照第二段後半的「漁師や農家」與「海の荒れや種まきの時期を測る」。'
        },
        {
          category: '作者觀點',
          promptZh: '作者在第三段認為，現代人認識先人留下的星辰詞彙有何意義？',
          options: [
            '能成為找回與自然共生想像力的線索，即使抬頭所見的夜空已與昔日不同',
            '只要背熟古語就能徹底消除大城市的夜間光害',
            '證明現代天文學的星座分類遠不如江戶時代精確',
            '為了讓所有都市居民搬回農村重新從事傳統耕作'
          ],
          answerIndex: 0,
          explanation: '第三段總結：「見上げる風景が変わっても自然と共に生きる想像力を取り戻す手がかりとなるだろう」（即使仰望的風景已變，也能成為找回與自然共生想像力的線索）。',
          wrongReason: '作者強調的是透過語言找回「與自然共生的想像力」，並非消除光害或要求遷回農村。'
        }
      ]
    },
    {
      id: 'rd_dlc_2',
      title: '翻訳不可能性の彼方に——言語と世界認識',
      jpTitle: '<ruby>翻訳<rt>ほんやく</rt></ruby><ruby>不可能<rt>ふかのう</rt></ruby><ruby>性<rt>せい</rt></ruby>の<ruby>彼方<rt>かなた</rt></ruby>に——<ruby>言語<rt>げんご</rt></ruby>と<ruby>世界認識<rt>せかいにんしき</rt></ruby>',
      topic: '星宮哲思・跨語文脈（DLC）',
      jlpt: 'N1',
      unlockRegionId: 'r7',
      desc: '從「木漏れ日」「懐かしい」等難以直譯的日語詞彙切入，剖析翻譯落差如何反過來拓寬學習者認識世界的視野。',
      rewardExp: 720,
      rewardGold: 760,
      paragraphs: [
        {
          html: '<ruby>外国語<rt>がいこくご</rt></ruby>を<ruby>学<rt>まな</rt></ruby>ぶ<ruby>過程<rt>かてい</rt></ruby>で、<ruby>誰<rt>だれ</rt></ruby>しも<ruby>母語<rt>ぼご</rt></ruby>に<ruby>一対一<rt>いったいいち</rt></ruby>で<ruby>置<rt>お</rt></ruby>き<ruby>換<rt>か</rt></ruby>えられない<ruby>語彙<rt>ごい</rt></ruby>に<ruby>出会<rt>であ</rt></ruby>う。<ruby>日本語<rt>にほんご</rt></ruby>の「<ruby>木漏<rt>こも</rt></ruby>れ<ruby>日<rt>び</rt></ruby>」や「<ruby>懐<rt>なつ</rt></ruby>かしい」、あるいは<ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じて<ruby>細<rt>こま</rt></ruby>やかに<ruby>使<rt>つか</rt></ruby>い<ruby>分<rt>わ</rt></ruby>けられる<ruby>敬語<rt>けいご</rt></ruby>などはその<ruby>典型<rt>てんけい</rt></ruby>である。<span class="key-sentence" data-q="0">こうした<ruby>表現<rt>ひょうげん</rt></ruby>を<ruby>無理<rt>むり</rt></ruby>に<ruby>逐語訳<rt>ちくごやく</rt></ruby>しようとすると、かえって<ruby>元<rt>もと</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>が<ruby>孕<rt>はら</rt></ruby>んでいた<ruby>情感<rt>じょうかん</rt></ruby>や<ruby>人間関係<rt>にんげんかんけい</rt></ruby>の<ruby>距離感<rt>きょりかん</rt></ruby>が<ruby>零<rt>こぼ</rt></ruby>れ<ruby>落<rt>お</rt></ruby>ちてしまう。</span>',
          tts: '外国語を学ぶ過程で、誰しも母語に一対一で置き換えられない語彙に出会う。日本語の「木漏れ日」や「懐かしい」、あるいは状況に応じて細やかに使い分けられる敬語などはその典型である。こうした表現を無理に逐語訳しようとすると、かえって元の言葉が孕んでいた情感や人間関係の距離感が零れ落ちてしまう。'
        },
        {
          html: 'もっとも、この「<ruby>翻訳<rt>ほんやく</rt></ruby><ruby>不可能性<rt>ふかのうせい</rt></ruby>」は<ruby>異文化<rt>いぶんか</rt></ruby><ruby>理解<rt>りかい</rt></ruby>を<ruby>阻<rt>はば</rt></ruby>む<ruby>壁<rt>かべ</rt></ruby>にすぎないのだろうか。<span class="key-sentence" data-q="1">むしろ、<ruby>訳<rt>やく</rt></ruby>しきれない<ruby>違和感<rt>いわかん</rt></ruby>に<ruby>立<rt>た</rt></ruby>ち<ruby>止<rt>ど</rt></ruby>まり、「なぜこの<ruby>言語<rt>げんご</rt></ruby>ではここに<ruby>名前<rt>なまえ</rt></ruby>を<ruby>与<rt>あた</rt></ruby>えたのか」と<ruby>問<rt>と</rt></ruby>い<ruby>直<rt>なお</rt></ruby>す<ruby>瞬間<rt>しゅんかん</rt></ruby>にこそ、<ruby>自身<rt>じしん</rt></ruby>の<ruby>母語<rt>ぼご</rt></ruby>が<ruby>無意識<rt>むいしき</rt></ruby>に<ruby>引<rt>ひ</rt></ruby>いていた<ruby>境界線<rt>きょうかいせん</rt></ruby>が<ruby>浮<rt>う</rt></ruby>かび<ruby>上<rt>あ</rt></ruby>がる。</span><ruby>訳<rt>やく</rt></ruby>せなさとは、<ruby>別<rt>べつ</rt></ruby>の<ruby>視点<rt>してん</rt></ruby>から<ruby>世界<rt>せかい</rt></ruby>を<ruby>切<rt>き</rt></ruby>り<ruby>取<rt>と</rt></ruby>る<ruby>窓<rt>まど</rt></ruby>でもあるのだ。',
          tts: 'もっとも、この「翻訳不可能性」は異文化理解を阻む壁にすぎないのだろうか。むしろ、訳しきれない違和感に立ち止まり、「なぜこの言語ではここに名前を与えたのか」と問い直す瞬間にこそ、自身の母語が無意識に引いていた境界線が浮かび上がる。訳せなさとは、別の視点から世界を切り取る窓でもあるのだ。'
        },
        {
          html: '<ruby>機械翻訳<rt>きかいほんやく</rt></ruby>の<ruby>精度<rt>せいど</rt></ruby>が<ruby>飛躍的<rt>ひやくてき</rt></ruby>に<ruby>高<rt>たか</rt></ruby>まった<ruby>今日<rt>こんにち</rt></ruby>、<ruby>単<rt>たん</rt></ruby>なる<ruby>情報<rt>じょうほう</rt></ruby><ruby>伝達<rt>でんたつ</rt></ruby>であれば<ruby>自<rt>みずか</rt></ruby>ら<ruby>学<rt>まな</rt></ruby>ぶ<ruby>必要<rt>ひつよう</rt></ruby>は<ruby>薄<rt>うす</rt></ruby>れたとする<ruby>意見<rt>いけん</rt></ruby>も<ruby>少<rt>すく</rt></ruby>なくない。<span class="key-sentence" data-q="2">それでも<ruby>他者<rt>たしゃ</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>身<rt>み</rt></ruby>をもって<ruby>辿<rt>たど</rt></ruby>り<ruby>続<rt>つづ</rt></ruby>ける<ruby>営<rt>いとな</rt></ruby>みは、<ruby>翻訳<rt>ほんやく</rt></ruby>の<ruby>網目<rt>あみめ</rt></ruby>から<ruby>零<rt>こぼ</rt></ruby>れ<ruby>落<rt>お</rt></ruby>ちる<ruby>微細<rt>びさい</rt></ruby>な<ruby>陰影<rt>いんえい</rt></ruby>を<ruby>掬<rt>すく</rt></ruby>い<ruby>上<rt>あ</rt></ruby>げ、<ruby>自<rt>みずか</rt></ruby>らの<ruby>世界<rt>せかい</rt></ruby><ruby>認識<rt>にんしき</rt></ruby>を<ruby>絶<rt>た</rt></ruby>えず<ruby>更新<rt>こうしん</rt></ruby>していく<ruby>旅<rt>たび</rt></ruby>にほかならない。</span>',
          tts: '機械翻訳の精度が飛躍的に高まった今日、単なる情報伝達であれば自ら学ぶ必要は薄れたとする意見も少なくない。それでも他者の言葉を身をもって辿り続ける営みは、翻訳の網目から零れ落ちる微細な陰影を掬い上げ、自らの世界認識を絶えず更新していく旅にほかならない。'
        }
      ],
      questions: [
        {
          category: '因果理解',
          promptZh: '根據第一段，強行將「木漏れ日」或敬語等詞彙做逐字直譯會導致什麼結果？',
          options: [
            '會使原文原有的情感韻味與人際距離感隨之流失',
            '能讓學習者比母語者更快掌握所有敬語規則',
            '會造成原文在日語語境中失去語法正確性',
            '能完整保留所有細節，只是句子長度會變短'
          ],
          answerIndex: 0,
          explanation: '第一段指出：「かえって元の言葉が孕んでいた情感や人間関係の距離感が零れ落ちてしまう」（反而會讓原詞蘊含的情感與人際距離感流失）。',
          wrongReason: '關鍵動詞為「孕む（蘊含）」與「零れ落ちる（漏掉、流失）」。'
        },
        {
          category: '推論理解',
          promptZh: '第二段作者如何重新詮釋「翻譯不可能性（無法完全直譯）」的價值？',
          options: [
            '它證明不同語言之間根本無法達成真正的跨文化溝通',
            '在對無法直譯之處停步追問的瞬間，能照見母語無意識劃下的界線，成為以新視角看世界的窗',
            '代表學習者應當放棄母語，徹底只用單一語言思考',
            '說明凡是難以翻譯的詞彙都應從現代詞典中刪除'
          ],
          answerIndex: 1,
          explanation: '第二段以「むしろ」反轉，強調在無法直譯的違和感中追問「為何該語言為此命名」，能浮現母語無意識設下的界線，並稱「訳せなさ」是從另一視角切取世界的窗。',
          wrongReason: '作者反對將翻譯不可能性只看作「阻礙之壁」，而是視其為反思母語邊界與拓展視野的契機。'
        },
        {
          category: '作者主張',
          promptZh: '面對機器翻譯高度發達的時代，作者在第三段認為親自學習外語的本質是什麼？',
          options: [
            '只在機器翻譯發生故障時作為備用的資訊傳遞工具',
            '透過親身走入他者語言，拾起翻譯網眼漏掉的細微光影，不斷更新自我對世界的認識',
            '為了比拼翻譯速度並取代人工智慧的運算精度',
            '因為機器翻譯完全無法處理任何日常情報傳遞'
          ],
          answerIndex: 1,
          explanation: '第三段以「〜にほかならない（無非正是……）」點題：親身學習外語正是「掬取從翻譯網眼中漏落的細微陰影、不斷更新自身世界認識的旅程」。',
          wrongReason: '作者承認機器翻譯足以應付單純資訊傳遞，但強調親自學外語的深層價值在於體會細微語感與更新世界觀。'
        }
      ]
    }
  ];

  DLC_READINGS.forEach(function (rd) {
    if (Array.isArray(D.READING_DUNGEONS)) {
      if (!D.READING_DUNGEONS.some(function (x) { return x.id === rd.id; })) D.READING_DUNGEONS.push(rd);
    }
  });

  // ============================================================================
  // 6. Append +800 DLC Questions (N4 / N3 / N2 / N1 × 200 each)
  // ============================================================================
  var DLC_QUESTION_PARTS = ['dlc-n4', 'dlc-n3', 'dlc-n2', 'dlc-n1'];
  var parts = global.KOTODAMA_QUESTION_PARTS || {};
  if (Array.isArray(D.QUESTIONS)) {
    var existingIds = new Set(D.QUESTIONS.map(function (q) { return q && q.id; }));
    DLC_QUESTION_PARTS.forEach(function (key) {
      var list = parts[key];
      if (!Array.isArray(list)) return;
      list.forEach(function (q) {
        if (q && q.id && !existingIds.has(q.id)) {
          existingIds.add(q.id);
          D.QUESTIONS.push(q);
        }
      });
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
