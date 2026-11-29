export type HistoryPeriod = {
  slug: string;
  name: string;
  dates: string;
  art: string;
  summary: string;
  story: string;
  peopleAndEvents: string;
  curiousFact: string;
};

/** Concise, checked period notes; Sengoku is shown as an overlapping era. */
export const historyPeriods: HistoryPeriod[] = [
  {
    slug: 'jomon', name: 'Jōmon', dates: 'c. 10,500–300 BCE', art: '🏺',
    summary: 'Long before written records, communities made some of the world’s oldest known pottery.',
    story: 'Jōmon communities hunted, fished, gathered plants, and lived in settlements, often in pit dwellings. Their hand-built pottery is famous for cord-marked patterns; “Jōmon” refers to those patterns.',
    peopleAndEvents: 'There are no named historical leaders from this prehistoric period. Archaeologists study pottery, tools, homes, shell mounds, and burial sites to learn about daily life.',
    curiousFact: 'Some Jōmon communities stayed in one place for long periods. “Hunter-gatherer” did not always mean constantly moving.',
  },
  {
    slug: 'yayoi', name: 'Yayoi', dates: 'c. 300 BCE–300 CE', art: '🌾',
    summary: 'Wet-rice farming and metalworking reshaped communities across the islands.',
    story: 'Rice cultivation, iron and bronze tools, and new pottery styles spread from western Japan. Farming encouraged more settled villages and helped some communities grow in size and influence.',
    peopleAndEvents: 'Regional communities became more organized; early Chinese records mention a ruler called Himiko in the third century, though details about her kingdom remain debated.',
    curiousFact: 'Bronze bells called dōtaku were likely used in rituals. They were not ordinary bells for telling the time.',
  },
  {
    slug: 'kofun', name: 'Kofun', dates: 'c. 3rd century–538 CE', art: '🗿',
    summary: 'Enormous burial mounds marked the power of influential leaders.',
    story: 'Powerful families built large tombs called kofun, including keyhole-shaped mounds surrounded by moats. A growing Yamato-led court formed stronger connections across parts of the archipelago.',
    peopleAndEvents: 'Haniwa—clay figures shaped like people, animals, and buildings—were placed around some tombs. They help historians study Kofun society.',
    curiousFact: 'Some keyhole-shaped tombs are so large that their full outline is easiest to see from the air.',
  },
  {
    slug: 'asuka-nara', name: 'Asuka & Nara', dates: '538–794 CE', art: '🏯',
    summary: 'Buddhism, writing, and new government institutions transformed court life.',
    story: 'Buddhism reached the Japanese court through connections with the Korean peninsula. The court adopted and adapted ideas from China, including writing, laws, and models of government. Nara became the first permanent capital in 710.',
    peopleAndEvents: 'Prince Shōtoku is associated with early court reforms, while Emperor Shōmu supported the great Buddha and Tōdai-ji temple in Nara.',
    curiousFact: 'The Nara Great Buddha, completed in the eighth century, was part of a network of state-supported temples across the country.',
  },
  {
    slug: 'heian', name: 'Heian', dates: '794–1185 CE', art: '📜',
    summary: 'Court life in Heian-kyō inspired influential poetry, diaries, and fiction.',
    story: 'The capital moved to Heian-kyō, today’s Kyoto. Court nobles shaped a refined culture of poetry, calligraphy, clothing, and seasonal observation, while Japanese kana writing developed alongside Chinese characters.',
    peopleAndEvents: 'Murasaki Shikibu wrote The Tale of Genji around the early eleventh century. Sei Shōnagon’s Pillow Book offers another view of court life.',
    curiousFact: 'The Tale of Genji survives through copies made by later readers and scribes; no manuscript in Murasaki Shikibu’s own hand is known to survive.',
  },
  {
    slug: 'kamakura', name: 'Kamakura', dates: '1185–1333 CE', art: '🛡️',
    summary: 'A warrior government took shape alongside the imperial court.',
    story: 'After the Genpei War, Minamoto no Yoritomo established a military government, or shogunate, at Kamakura. The emperor and court remained in Kyoto, while warriors held growing political power.',
    peopleAndEvents: 'The Minamoto–Taira conflict ended in 1185. Mongol-led forces attempted invasions in 1274 and 1281; both were repelled, though the defense placed heavy demands on the shogunate.',
    curiousFact: 'Kamakura was a political center far from Kyoto, showing that imperial court and military government could operate in different cities.',
  },
  {
    slug: 'muromachi', name: 'Muromachi', dates: '1336–1573 CE', art: '🍵',
    summary: 'Zen-influenced arts, Noh theatre, gardens, and tea practices developed in new ways.',
    story: 'The Ashikaga shoguns ruled from Kyoto’s Muromachi district. Court, warrior, temple, and merchant communities supported changing forms of art and performance, including ink painting, Noh, garden design, and tea culture.',
    peopleAndEvents: 'Ashikaga Yoshimitsu sponsored the Golden Pavilion (Kinkaku-ji) in Kyoto. The Ōnin War (1467–1477) weakened central authority and fed into the conflicts of the Sengoku era.',
    curiousFact: 'The Muromachi period includes both cultural flourishing and serious political conflict; the Sengoku era overlaps with its later years.',
  },
  {
    slug: 'sengoku', name: 'Sengoku', dates: 'c. 1467–c. 1600', art: '⚔️',
    summary: 'Regional lords fought for power during Japan’s “Warring States” era.',
    story: 'The Ōnin War helped break down Ashikaga authority. Daimyō—powerful regional lords—built alliances, defended castles, and competed for territory. The era’s end is dated differently because unification happened in stages.',
    peopleAndEvents: 'Oda Nobunaga began a major unification campaign; Toyotomi Hideyoshi continued it, and Tokugawa Ieyasu later secured lasting rule after victory at Sekigahara in 1600.',
    curiousFact: 'Sengoku is a period within the broader late Muromachi/Azuchi–Momoyama transition in many timelines, not a perfectly separate block with one agreed end date.',
  },
  {
    slug: 'edo', name: 'Edo', dates: '1603–1868 CE', art: '🗻',
    summary: 'Tokugawa rule brought long political stability and a lively urban culture.',
    story: 'Tokugawa Ieyasu established his shogunate in 1603. The government restricted foreign contact, but Japan was not completely closed: trade and diplomacy continued through limited channels. Edo (now Tokyo), Osaka, and Kyoto grew as commercial and cultural centers.',
    peopleAndEvents: 'Kabuki theatre, haiku poetry, and ukiyo-e woodblock prints became widely known. Hokusai’s Great Wave was made in the early nineteenth century.',
    curiousFact: 'Many famous woodblock prints were made in several steps by artists, carvers, printers, and publishers.',
  },
  {
    slug: 'meiji', name: 'Meiji', dates: '1868–1912 CE', art: '🚂',
    summary: 'A new government rapidly reshaped Japan’s institutions, transport, and industry.',
    story: 'In 1868, political authority was reorganized in the emperor’s name and the Tokugawa shogunate ended. Meiji-era leaders built a centralized state and introduced major changes to education, military service, infrastructure, and industry.',
    peopleAndEvents: 'Emperor Meiji (1852–1912) was the sovereign during this era. The changes were carried out by many officials, communities, and workers—not by one person alone.',
    curiousFact: 'Japan’s first railway opened between Shimbashi and Yokohama in 1872, only a few years after the Meiji Restoration.',
  },
  {
    slug: 'modern-japan', name: 'Modern Japan', dates: '1912–today', art: '🏙️',
    summary: 'War, reconstruction, social change, and technology shaped contemporary Japan.',
    story: 'Japan’s twentieth century included imperial expansion and the Pacific War, which caused immense harm across Asia and the Pacific. The war ended in 1945 after widespread destruction. Postwar occupation, reforms, and reconstruction were followed by rapid economic growth from the mid-1950s onward.',
    peopleAndEvents: 'Japan’s postwar constitution took effect in 1947. In later decades, manufacturing, rail, electronics, design, and popular culture became part of the country’s global story.',
    curiousFact: '“Modern Japan” spans several named eras—Taishō, Shōwa, Heisei, and Reiwa—so it is a broad chapter, not one single historical period.',
  },
];

export const historicalFigures = [
  { name: 'Murasaki Shikibu', dates: 'c. 10th–11th century', role: 'Heian court writer', art: '📜', fact: 'Her Tale of Genji follows court life through the fictional prince Genji.' },
  { name: 'Oda Nobunaga', dates: '1534–1582', role: 'Daimyō and unifier', art: '🏹', fact: 'He took Kyoto in 1568 and began a campaign to bring much of Japan under one rule.' },
  { name: 'Toyotomi Hideyoshi', dates: '1537–1598', role: 'Military leader', art: '🏯', fact: 'He continued Nobunaga’s campaign and brought most of the country under his authority.' },
  { name: 'Tokugawa Ieyasu', dates: '1543–1616', role: 'First Tokugawa shōgun', art: '🛡️', fact: 'After Sekigahara in 1600, he founded the Tokugawa shogunate in 1603.' },
  { name: 'Emperor Meiji', dates: '1852–1912', role: 'Emperor during the Meiji era', art: '👑', fact: 'His reign coincided with sweeping changes led by a new government and many reformers.' },
];

export const historyRoles = [
  { title: 'Emperor', japanese: '天皇 · Tennō', description: 'The hereditary sovereign at the center of Japan’s imperial court. The emperor’s political role changed across different eras.' },
  { title: 'Shōgun', japanese: '将軍 · Shōgun', description: 'A top military commander. In several eras, a shogun-led government held much of the country’s day-to-day political power.' },
  { title: 'Samurai', japanese: '侍 · Samurai', description: 'Members of a warrior class who served lords and governments. Samurai roles and daily lives changed over time.' },
];

export const cultureDiscoveries = [
  { icon: '🛡️', title: 'Samurai', text: 'Warriors and government officials whose roles changed greatly between medieval and Edo Japan.' },
  { icon: '🕵️', title: 'Ninja / shinobi', text: 'Historical sources describe scouting and covert work. The all-black costume and superpowers belong mostly to later theatre and fiction.' },
  { icon: '🎎', title: 'Geisha', text: 'Professional artists trained in music, dance, and conversation; traditions vary by city and generation.' },
  { icon: '👘', title: 'Kimono & yukata', text: 'Wrapped garments shaped by season, setting, materials, and changing fashions.' },
  { icon: '🍵', title: 'Tea practice', text: 'Preparing and sharing matcha can be a carefully choreographed practice of hospitality.' },
  { icon: '🌸', title: 'Hanami', text: 'Seasonal gatherings to appreciate blossoms; the timing and customs vary by region and group.' },
  { icon: '🏮', title: 'Matsuri', text: 'Local festivals connect communities with shrines, seasonal events, and regional traditions.' },
  { icon: '🏠', title: 'Architecture', text: 'Wood, gardens, tatami, and sliding screens appear in many traditional buildings, with much regional variety.' },
  { icon: '🧵', title: 'Arts & crafts', text: 'Ceramics, textiles, lacquer, woodblock printing, and many other crafts developed across distinct eras.' },
];

export const foodHighlights = [
  { icon: '🍣', title: 'Sushi', japanese: '寿司' },
  { icon: '🍜', title: 'Ramen', japanese: 'ラーメン' },
  { icon: '🍙', title: 'Onigiri', japanese: 'おにぎり' },
  { icon: '🍤', title: 'Tempura', japanese: '天ぷら' },
  { icon: '🐙', title: 'Takoyaki', japanese: 'たこ焼き' },
  { icon: '🍲', title: 'Udon', japanese: 'うどん' },
  { icon: '🍡', title: 'Mochi', japanese: 'もち' },
  { icon: '🍵', title: 'Matcha sweets', japanese: '抹茶' },
];
