export interface Attraction {
  slug: string;
  title: string;
  districtSlug: string;
  districtName: string;
  category: string;
  bestSeason: string;
  summary: string;
  description: string;
  photos: string[];
}

export interface District {
  slug: string;
  name: string;
  tagline: string;
  coverPhoto: string;
  attractions: Attraction[];
}

export const ladakhDistricts: District[] = [
  {
    slug: 'leh',
    name: 'Leh',
    tagline: 'Monasteries, Snow Leopard valleys, winter ice hockey, and vibrant Ladakhi culture.',
    coverPhoto: '/images/leh/cover.jpg',
    attractions: [
      {
        slug: 'hemis-thiksey-monasteries',
        title: 'Hemis & Thiksey Monasteries',
        districtSlug: 'leh',
        districtName: 'Leh',
        category: 'Culture & Heritage',
        bestSeason: 'May – September (Hemis Festival in June/July)',
        summary: 'Iconic hilltop monasteries famous for sacred masked Cham dances and panoramic Indus Valley views.',
        description:
          'Hemis is the largest and wealthiest monastery in Ladakh, famous for its annual summer festival. Nearby Thiksey Monastery rises twelve stories up a hillside and houses the stunning 49-foot Maitreya Buddha statue.',
        photos: ['/images/leh/hemis-1.jpg', '/images/leh/thiksey-1.jpg'],
      },
      {
        slug: 'rumbak-snow-leopard-valley',
        title: 'Rumbak Valley & Hemis National Park',
        districtSlug: 'leh',
        districtName: 'Leh',
        category: 'Wildlife & Trekking',
        bestSeason: 'November – March (Snow Leopards) | June – September (Treks)',
        summary: 'Premier wildlife tracking hub for Snow Leopards, Tibetan Wolves, and Blue Sheep.',
        description:
          'Located inside Hemis National Park, Rumbak Valley offers the highest density of Snow Leopards in the world alongside guided homestay treks and Markha Valley routes.',
        photos: ['/images/leh/rumbak-1.jpg', '/images/leh/snow-leopard.jpg'],
      },
      {
        slug: 'leh-winter-ice-hockey',
        title: 'Leh Winter Ice Hockey & Snow Expeditions',
        districtSlug: 'leh',
        districtName: 'Leh',
        category: 'Winter Sports',
        bestSeason: 'December – February',
        summary: 'Experience high-altitude ice hockey tournaments and winter cultural celebrations like Losar.',
        description:
          'During winter, Leh transforms into India’s ice hockey capital at NDS Stadium and Gupuks Pond, paired with crisp blue skies and traditional winter hospitality.',
        photos: ['/images/leh/ice-hockey.jpg', '/images/leh/leh-winter.jpg'],
      },
    ],
  },
  {
    slug: 'kargil',
    name: 'Kargil',
    tagline: 'Historic Silk Route heritage, border villages, and vibrant Aryan Valley traditions.',
    coverPhoto: '/images/kargil/cover.jpg',
    attractions: [
      {
        slug: 'hunderman-border-village',
        title: 'Hunderman Border Village & Museum of Memories',
        districtSlug: 'kargil',
        districtName: 'Kargil',
        category: 'Heritage & Scenery',
        bestSeason: 'April – October',
        summary: 'Historic stone village overlooking the LOC with a moving community museum.',
        description:
          'Perched dramatically above the valley, Hunderman preserves centuries-old Balti stone architecture and personal artifacts from across the border.',
        photos: ['/images/kargil/hunderman-1.jpg', '/images/kargil/hunderman-2.jpg'],
      },
      {
        slug: 'aryan-valley-kargil',
        title: 'Aryan Valley (Darchiks & Garkone)',
        districtSlug: 'kargil',
        districtName: 'Kargil',
        category: 'Culture & Cuisine',
        bestSeason: 'April (Apricot Blossoms) – October',
        summary: 'Home to the indigenous Brokpa community, floral headgear, and lush apricot orchards.',
        description:
          'Explore the warm riverside villages of Darchiks, Garkone, and Silmoo, celebrated for their distinct Dard Aryan traditions, folk songs, and organic apricots.',
        photos: ['/images/kargil/aryan-1.jpg', '/images/kargil/apricot.jpg'],
      },
    ],
  },
  {
    slug: 'drass',
    name: 'Drass',
    tagline: 'Himalayan Brown Bear territory, winter skiing slopes, and historic war memorials.',
    coverPhoto: '/images/drass/cover.jpg',
    attractions: [
      {
        slug: 'drass-brown-bear-safari',
        title: 'Drass & Mushkoh Valley Brown Bear Safari',
        districtSlug: 'drass',
        districtName: 'Drass',
        category: 'Wild Safari',
        bestSeason: 'May – October',
        summary: 'Spot rare Himalayan Brown Bears, Ibex, and Marmots in wild alpine meadows.',
        description:
          'Drass and neighboring Mushkoh Valley are the best places in Ladakh to observe the elusive Himalayan Brown Bear in its natural mountain habitat.',
        photos: ['/images/drass/brown-bear.jpg', '/images/drass/mushkoh.jpg'],
      },
      {
        slug: 'drass-winter-skiing-polo',
        title: 'Drass Winter Skiing & Horse Polo',
        districtSlug: 'drass',
        districtName: 'Drass',
        category: 'Winter Sports & Culture',
        bestSeason: 'December – March (Skiing) | Summer (Polo)',
        summary: 'Powder snow skiing in one of the world’s coldest inhabited towns and traditional horse polo.',
        description:
          'Famous for heavy winter snow and deep sporting traditions, Drass offers guided beginner-to-intermediate skiing slopes and thrilling local polo matches.',
        photos: ['/images/drass/skiing.jpg', '/images/drass/war-memorial.jpg'],
      },
    ],
  },
  {
    slug: 'sankoo',
    name: 'Sankoo',
    tagline: 'Lush Suru Valley, towering Nun-Kun peaks, glaciers, and alpine climbing.',
    coverPhoto: '/images/sankoo/cover.jpg',
    attractions: [
      {
        slug: 'suru-valley-nun-kun',
        title: 'Suru Valley, Parkachik Glacier & Nun-Kun Peaks',
        districtSlug: 'sankoo',
        districtName: 'Sankoo',
        category: 'Trekking & Scenic',
        bestSeason: 'June – October',
        summary: 'Close-up views of 7,000m+ twin peaks, massive glaciers, and emerald meadows.',
        description:
          'Drive or trek through Sankoo, Panikhar, and Parkachik toward Rangdum, surrounded by towering snow peaks, turquoise rivers, and world-class bouldering.',
        photos: ['/images/sankoo/nun-kun.jpg', '/images/sankoo/parkachik.jpg'],
      },
    ],
  },
  {
    slug: 'zanskar',
    name: 'Zanskar',
    tagline: 'Cliffside monasteries, dramatic mountain passes, and the legendary Chadar trek.',
    coverPhoto: '/images/zanskar/cover.jpg',
    attractions: [
      {
        slug: 'phugtal-monastery-zanskar',
        title: 'Phugtal Monastery & Gonbo Rangjon',
        districtSlug: 'zanskar',
        districtName: 'Zanskar',
        category: 'Trekking & Heritage',
        bestSeason: 'June – October',
        summary: 'Ancient honeycomb monastery built into a sheer cliffside cave.',
        description:
          'Reachable via a scenic riverside trail past sacred Gonbo Rangjon peak, Phugtal is one of the most breathtaking monastic complexes in the Himalayas.',
        photos: ['/images/zanskar/phugtal.jpg', '/images/zanskar/gonbo-rangjon.jpg'],
      },
      {
        slug: 'chadar-frozen-river-trek',
        title: 'Chadar Frozen River Trek',
        districtSlug: 'zanskar',
        districtName: 'Zanskar',
        category: 'Winter Expedition',
        bestSeason: 'January – February',
        summary: 'Walk across the frozen Zanskar River inside towering vertical gorges.',
        description:
          'One of the world’s most famous winter treks, following the traditional frozen trade route used by Zanskaris for centuries.',
        photos: ['/images/zanskar/chadar-1.jpg', '/images/zanskar/drang-drung.jpg'],
      },
    ],
  },
  {
    slug: 'sham',
    name: 'Sham',
    tagline: 'Ulley Snow Leopard hub, Lamayuru Moonland, and ancient monastic trails.',
    coverPhoto: '/images/sham/cover.jpg',
    attractions: [
      {
        slug: 'ulley-snow-leopard-expedition',
        title: 'Ulley Snow Leopard & Ibex Hub',
        districtSlug: 'sham',
        districtName: 'Sham',
        category: 'Wildlife',
        bestSeason: 'November – April',
        summary: 'High-success Snow Leopard tracking with local community wildlife lodges.',
        description:
          'Ulley’s rugged cliffs and deep gorges make it one of the most reliable locations in Ladakh for spotting Snow Leopards, Himalayan Ibex, and Urial.',
        photos: ['/images/sham/ulley-1.jpg', '/images/sham/ibex.jpg'],
      },
      {
        slug: 'lamayuru-alchi-sham-trail',
        title: 'Lamayuru Moonland & Alchi Monastery',
        districtSlug: 'sham',
        districtName: 'Sham',
        category: 'Culture & Scenery',
        bestSeason: 'April – October',
        summary: 'Surreal lunar landscapes, thousand-year-old murals, and village-to-village homestay treks.',
        description:
          'Explore the dramatic eroded formations of Lamayuru, the ancient Kashmiri-style frescoes at Alchi, and the Indus-Zanskar confluence at Sangam.',
        photos: ['/images/sham/lamayuru.jpg', '/images/sham/alchi.jpg'],
      },
    ],
  },
  {
    slug: 'nubra',
    name: 'Nubra',
    tagline: 'High-altitude silver sand dunes, Bactrian camels, and Balti heritage villages.',
    coverPhoto: '/images/nubra/cover.jpg',
    attractions: [
      {
        slug: 'hunder-dunes-turtuk-village',
        title: 'Hunder Sand Dunes & Turtuk Balti Village',
        districtSlug: 'nubra',
        districtName: 'Nubra',
        category: 'Scenic & Culture',
        bestSeason: 'May – October',
        summary: 'Ride Khardung La to white sand dunes, double-humped camels, and lush Turtuk.',
        description:
          'Cross high mountain passes into Nubra Valley to see Hunder’s dunes, Diskit Monastery’s giant Buddha, and the unique Balti culture and cuisine of Turtuk.',
photos: ['/images/nubra/hunder.jpg', '/images/nubra/turtuk.jpg'],
},
],
},
{
slug: 'changthang',
name: 'Changthang',
tagline: 'Turquoise high-altitude lakes, Umling La biking, stargazing, and rare plateau wildlife.',
coverPhoto: '/images/changthang/cover.jpg',
attractions: [
{
slug: 'pangong-tso-moriri-lakes',
title: 'Pangong Tso & Tso Moriri Lakes',
districtSlug: 'changthang',
districtName: 'Changthang',
category: 'Scenic & Wildlife',
bestSeason: 'May – October',
summary: 'Shifting shades of blue waters and nesting grounds for Black-necked Cranes.',
description:
'Visit the iconic shorelines of Pangong Tso and tranquil Tso Moriri, spotting Kiang (Tibetan Wild Ass) and nomadic Changpa camps along the plateau.',
photos: ['/images/changthang/pangong.jpg', '/images/changthang/tsomoriri.jpg'],
},
{
slug: 'umling-la-hanle-dark-sky',
title: 'Umling La Pass & Hanle Dark Sky Reserve',
districtSlug: 'changthang',
districtName: 'Changthang',
category: 'Biking & Stargazing',
bestSeason: 'May – October',
summary: 'Ride the world’s highest motorable road and stargaze under crystal-clear skies.',
description:
'A bucket-list biking and SUV route combining the 19,024-ft Umling La pass with astrophotography at Hanle’s Dark Sky Reserve.',
photos: ['/images/changthang/umling-la.jpg', '/images/changthang/hanle.jpg'],
},
],
},
];
export function getAllAttractions(): Attraction[] {
return ladakhDistricts.flatMap((d) => d.attractions);
}
