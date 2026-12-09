const ladakhDistricts = [
  {
    id: "leh",
    name: "Leh",
    tagline: "Monasteries, Snow Leopard valleys, winter ice hockey, and Ladakhi culture.",
    places: [
      {
        id: "hemis-thiksey",
        title: "Hemis & Thiksey Monasteries",
        district: "Leh",
        category: "Culture & Heritage",
        season: "May – September (Hemis Festival in June/July)",
        summary: "Iconic hilltop monasteries famous for masked Cham dances and panoramic valley views.",
        description: "Hemis is the largest monastery in Ladakh, famous for its annual summer festival. Nearby Thiksey Monastery rises twelve stories up a hillside and houses the stunning 49-foot Maitreya Buddha statue.",
        photos: ["images/leh-hemis.jpg", "images/leh-thiksey.jpg"]
      },
      {
        id: "rumbak-wildlife",
        title: "Rumbak Valley & Hemis National Park",
        district: "Leh",
        category: "Wildlife & Trekking",
        season: "Nov – March (Snow Leopards) | June – Sept (Treks)",
        summary: "Premier wildlife tracking hub for Snow Leopards, Tibetan Wolves, and Blue Sheep.",
        description: "Located inside Hemis National Park, Rumbak Valley offers world-renowned Snow Leopard tracking alongside guided Markha Valley and homestay treks.",
        photos: ["images/leh-rumbak.jpg", "images/leh-snow-leopard.jpg"]
      },
      {
        id: "leh-ice-hockey",
        title: "Leh Winter Ice Hockey & Losar",
        district: "Leh",
        category: "Winter Sports",
        season: "December – February",
        summary: "High-altitude ice hockey tournaments and traditional winter celebrations.",
        description: "During winter, Leh becomes India's ice hockey hub at NDS Stadium and Gupuks Pond, paired with crisp blue skies and Losar New Year festivities.",
        photos: ["images/leh-ice-hockey.jpg", "images/leh-winter.jpg"]
      }
    ]
  },
  {
    id: "kargil",
    name: "Kargil",
    tagline: "Historic Silk Route heritage, border villages, and Aryan Valley traditions.",
    places: [
      {
        id: "hunderman-village",
        title: "Hunderman Border Village & Museum",
        district: "Kargil",
        category: "Heritage & Scenery",
        season: "April – October",
        summary: "Historic stone village overlooking the LOC with a moving community museum.",
        description: "Perched above the valley, Hunderman preserves centuries-old Balti stone architecture and personal artifacts from historic Silk Route families.",
        photos: ["images/kargil-hunderman.jpg", "images/kargil-view.jpg"]
      },
      {
        id: "aryan-valley-kargil",
        title: "Aryan Valley (Darchiks & Garkone)",
        district: "Kargil",
        category: "Culture & Cuisine",
        season: "April (Apricot Blossoms) – October",
        summary: "Home to the indigenous Brokpa community, floral headgear, and apricot orchards.",
        description: "Explore the warm riverside villages of Darchiks, Garkone, and Silmoo, celebrated for distinct Dard Aryan traditions, folk songs, and organic apricots.",
        photos: ["images/kargil-aryan.jpg", "images/kargil-apricot.jpg"]
      }
    ]
  },
  {
    id: "drass",
    name: "Drass",
    tagline: "Himalayan Brown Bear territory, winter skiing slopes, and war memorials.",
    places: [
      {
        id: "drass-brown-bear",
        title: "Drass & Mushkoh Valley Brown Bear Safari",
        district: "Drass",
        category: "Wild Safari",
        season: "May – October",
        summary: "Spot rare Himalayan Brown Bears, Ibex, and Marmots in wild alpine meadows.",
        description: "Drass and neighboring Mushkoh Valley are the best places in Ladakh to observe the elusive Himalayan Brown Bear in its natural mountain habitat.",
        photos: ["images/drass-bear.jpg", "images/drass-mushkoh.jpg"]
      },
      {
        id: "drass-winter-skiing",
        title: "Drass Winter Skiing & Horse Polo",
        district: "Drass",
        category: "Winter Sports & Culture",
        season: "Dec – March (Skiing) | Summer (Polo)",
        summary: "Powder snow skiing and thrilling traditional horse polo matches.",
        description: "Famous for deep winter snow and sporting traditions, Drass offers guided winter skiing slopes, Kargil War Memorial visits, and summer polo.",
        photos: ["images/drass-skiing.jpg", "images/drass-memorial.jpg"]
      }
    ]
  },
  {
    id: "sankoo",
    name: "Sankoo",
    tagline: "Lush Suru Valley, towering Nun-Kun peaks, glaciers, and alpine climbing.",
    places: [
      {
        id: "suru-nun-kun",
        title: "Suru Valley, Parkachik Glacier & Nun-Kun",
        district: "Sankoo",
        category: "Trekking & Scenic",
        season: "June – October",
        summary: "Close-up views of 7,000m+ twin peaks, massive glaciers, and emerald meadows.",
        description: "Travel through Sankoo, Panikhar, and Parkachik toward Rangdum, surrounded by towering snow peaks, turquoise rivers, and world-class rock climbing.",
        photos: ["images/sankoo-nunkun.jpg", "images/sankoo-glacier.jpg"]
      }
    ]
  },
  {
    id: "zanskar",
    name: "Zanskar",
    tagline: "Cliffside monasteries, dramatic mountain passes, and the Chadar trek.",
    places: [
      {
        id: "phugtal-monastery",
        title: "Phugtal Monastery & Gonbo Rangjon",
        district: "Zanskar",
        category: "Trekking & Heritage",
        season: "June – October",
        summary: "Ancient honeycomb monastery built into a sheer cliffside cave.",
        description: "Reachable via a scenic riverside trail past sacred Gonbo Rangjon peak, Phugtal is one of the most breathtaking monastic complexes in the Himalayas.",
        photos: ["images/zanskar-phugtal.jpg", "images/zanskar-gonbo.jpg"]
      },
      {
        id: "chadar-trek",
        title: "Chadar Frozen River Trek",
        district: "Zanskar",
        category: "Winter Expedition",
        season: "January – February",
        summary: "Walk across the frozen Zanskar River inside towering vertical gorges.",
        description: "One of the world's most famous winter expeditions, following the traditional frozen river route used by Zanskaris for centuries.",
        photos: ["images/zanskar-chadar.jpg", "images/zanskar-pass.jpg"]
      }
    ]
  },
  {
    id: "sham",
    name: "Sham",
    tagline: "Ulley Snow Leopard hub, Lamayuru Moonland, and ancient monastic trails.",
    places: [
      {
        id: "ulley-snow-leopard",
        title: "Ulley Snow Leopard & Ibex Hub",
        district: "Sham",
        category: "Wildlife",
        season: "November – April",
        summary: "High-success Snow Leopard tracking with local community wildlife lodges.",
        description: "Ulley's rugged cliffs and deep gorges make it one of the most reliable locations in Ladakh for spotting Snow Leopards, Himalayan Ibex, and Urial.",
        photos: ["images/sham-ulley.jpg", "images/sham-ibex.jpg"]
      },
      {
        id: "lamayuru-alchi",
        title: "Lamayuru Moonland & Alchi Monastery",
        district: "Sham",
        category: "Culture & Scenery",
        season: "April – October",
        summary: "Surreal lunar landscapes, thousand-year-old murals, and homestay treks.",
        description: "Explore the eroded formations of Lamayuru, ancient frescoes at Alchi, Magnetic Hill, and the Indus-Zanskar confluence at Sangam.",
        photos: ["images/sham-lamayuru.jpg", "images/sham-alchi.jpg"]
      }
    ]
  },
  {
    id: "nubra",
    name: "Nubra",
    tagline: "High-altitude silver sand dunes, Bactrian camels, and Balti heritage villages.",
    places: [
      {
        id: "hunder-turtuk",
        title: "Hunder Sand Dunes & Turtuk Balti Village",
        district: "Nubra",
        category: "Scenic & Culture",
        season: "May – October",
        summary: "Ride Khardung La to white sand dunes, double-humped camels, and lush Turtuk.",
        description: "Cross high mountain passes into Nubra Valley to see Hunder's dunes, Diskit Monastery's giant Buddha, and the unique Balti culture and cuisine of Turtuk.",
        photos: ["images/nubra-hunder.jpg", "images/nubra-turtuk.jpg"]
      }
    ]
  },
  {
    id: "changthang",
    name: "Changthang",
    tagline: "Turquoise high-altitude lakes, Umling La biking, stargazing, and plateau wildlife.",
    places: [
      {
        id: "pangong-tsomoriri",
        title: "Pangong Tso & Tso Moriri Lakes",
        district: "Changthang",
        category: "Scenic & Wildlife",
        season: "May – October",
        summary: "Shifting shades of blue waters and nesting grounds for Black-necked Cranes.",
        description: "Visit the iconic shorelines of Pangong Tso and tranquil Tso Moriri, spotting Kiang (Tibetan Wild Ass) and nomadic Changpa camps along the plateau.",
        photos: ["images/changthang-pangong.jpg", "images/changthang-tsomoriri.jpg"]
      },
      {
        id: "umling-la-hanle",
        title: "Umling La Pass & Hanle Dark Sky Reserve",
        district: "Changthang",
        category: "Biking & Stargazing",
        season: "May – October",
        summary: "Ride the world's highest motorable road and stargaze under crystal-clear skies.",
        description: "A bucket-list biking and SUV route combining the 19,024-ft Umling La pass with astrophotography at Hanle's Dark Sky Reserve.",
        photos: ["images/changthang-umling.jpg", "images/changthang-hanle.jpg"]
      }
    ]
  }
];
