import { Destination, HiddenCafe, AdventureRoute, LocalGuide } from "./types";

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: "dest-1",
    name: "Cenote Sac Actun",
    region: "Yucatán Peninsula",
    country: "Mexico",
    coordinates: { lat: 20.2476, lng: -87.4619 },
    altitude: "12m below surface",
    category: "cave",
    story: "Woven deep beneath the Mayan jungle floor, this subterranean cave river is believed by ancient locals to be a gateway to Xibalba—the underworld. Beams of raw sunlight pierce through circular rock fractures, casting otherworldly turquoise light onto mineral-rich cathedral arches.",
    atmosphere: "Mystical silence, soft echoes of dripping mineral water, cool underground breeze.",
    description: "An extensive flooded cave system containing ancient fossils, crystal stalactites, and sacred Mayan chambers.",
    image: "https://images.unsplash.com/photo-1504730030853-eff311f57d3c?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600"
    ],
    difficulty: "Moderate",
    bestTime: "April (11:00 AM for peak light shafts)",
    tips: [
      "Hire an authorized local guide to traverse the flooded tunnels safely.",
      "Bring water zapatos (shoes) and a high-lumen waterproof headlamp.",
      "Maintain strict silence to absorb the absolute cavern acoustics."
    ],
    weather: {
      temp: 24,
      condition: "Subterranean Cool",
      windSpeed: "0 km/h (Stagnant Air)",
      humidity: "98%",
      visibility: "Luminescent (Underwater Clear)"
    }
  },
  {
    id: "dest-2",
    name: "Valley of Whispering Firs",
    region: "Altai Mountains",
    country: "Siberia",
    coordinates: { lat: 50.8504, lng: 86.4167 },
    altitude: "2,100m",
    category: "forest",
    story: "A hidden timberland valley shielded by razor-sharp jagged ridges, untouched by cartographers. Giant ancient fir trees grow in circular arrays. The wind whistling through these patterns produces a harmonic sound known locally as the 'Singing Forest'.",
    atmosphere: "Verdant melancholia, dense emerald mists, scent of crushed cedar needles and wet soil.",
    description: "An isolated mountain valley of giant ancient redwoods and glowing bioluminescent fungi that open under frost.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=600"
    ],
    difficulty: "Demanding",
    bestTime: "September (Early frost yields spectacular colors)",
    tips: [
      "Follow the natural stream path; standard navigation satellites occasionally lose alignment here.",
      "Carry extreme altitude thermal gear as temperatures plummet 15 degrees in under an hour.",
      "Keep an eye out for golden eagles roosting on the western wall trees."
    ],
    weather: {
      temp: 9,
      condition: "Mist Shrouded",
      windSpeed: "18 km/h (Misty gusts)",
      humidity: "84%",
      visibility: "Low (Cinematic fog blanket)"
    }
  },
  {
    id: "dest-3",
    name: "Nærøyfjord Forgotten Ledge",
    region: "Sogn og Fjordane",
    country: "Norway",
    coordinates: { lat: 60.9168, lng: 6.9412 },
    altitude: "630m vertical cliff edge",
    category: "mountain",
    story: "Overlooking the majestic narrow branch of the Sognefjord, this ledge requires pulling oneself up through an abandoned farm road carved into a granite crevice. It stands dead-center at the convergence of three roaring glacier waterfalls.",
    atmosphere: "Absolute solitude, deafening roar of water below, bracing Nordic marine breeze.",
    description: "A sheer narrow outcrop rising straight from the deep dark waters of Nærøyfjord, offering absolute panoramic stillness.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=600"
    ],
    difficulty: "Extreme",
    bestTime: "Late June (Midnight solar halo hours)",
    tips: [
      "Never attempt this climb during or immediately after rain as the sheer moss becomes slick.",
      "Secure all gear and set pitching camp 40 meters back from the sheer drop-off.",
      "Collect pure glacier run-off water flowing alongside the mountain ridge."
    ],
    weather: {
      temp: 14,
      condition: "Crisp Arctic Clear",
      windSpeed: "12 km/h (Sea breeze)",
      humidity: "62%",
      visibility: "Excellent (Fiord Panorama Active)"
    }
  },
  {
    id: "dest-4",
    name: "Vatnajökull Ice Cathedral",
    region: "Skaftafell Reserve",
    country: "Iceland",
    coordinates: { lat: 64.4250, lng: -16.7917 },
    altitude: "140m inside the ice sheet",
    category: "cave",
    story: "A majestic thermal glacier cave with undulating neon-blue ice walls, sculpted over centuries of geothermal volcanic vents. The ice is incredibly dense and blue, swallowing all high-frequency sound, leaving only a deep sub-bass glacial vibration.",
    atmosphere: "Frozen eternity, deep sapphire light patterns, heavy echoing pressure.",
    description: "An frozen inner universe of high-translucent blue ice waves, stalactites, and volcanic ash sediment rings.",
    image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600"
    ],
    difficulty: "Extreme",
    bestTime: "January to February (Grave freeze stability peak)",
    tips: [
      "Crampons, climbing harnesses, and safety helmets are strictly mandatory.",
      "Continuously monitor geological alerts for thermal water floods from sub-ice volcanoes.",
      "Turn off your torches for three minutes to experience true zero-light sensory calm."
    ],
    weather: {
      temp: -4,
      condition: "Glacial Deep Freeze",
      windSpeed: "4 km/h (Internal cave draft)",
      humidity: "95%",
      visibility: "High (Sapphire Radiance)"
    }
  },
  {
    id: "dest-5",
    name: "The Lost Hermitage of Taktsang",
    region: "Paro District Outcrop",
    country: "Bhutan",
    coordinates: { lat: 27.4919, lng: 89.3637 },
    altitude: "3,120m",
    category: "ruins",
    story: "While tourists stop at the primary Tiger's Nest monastery, an ancient prayer bridge ascends a further 200 vertical meters up a crumbling pine-forest spine. Here, a singular stone hermit cubicle clings directly to a sheer granite face, used by sages for decades of silent retreat.",
    atmosphere: "Sanctified calmness, incense smoke tracing cold pine air, faint butter-lamp flicker.",
    description: "An isolated cliffside monk cell overlooking the endless valleys of the Eastern Himalayas, surrounded by fluttering prayer flags.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=600"
    ],
    difficulty: "Demanding",
    bestTime: "October (Dry mountain harvest wind)",
    tips: [
      "Remove your shoes before stepping onto the stone meditation deck.",
      "Present a local white silk scarf (Khata) as a sign of spiritual alignment.",
      "Bring extra dry dates and nuts to gift to the resident hermit monk, if present."
    ],
    weather: {
      temp: 11,
      condition: "Windy / Clear",
      windSpeed: "22 km/h (VALLEY GUSTS)",
      humidity: "40%",
      visibility: "Spectacular (Himalayan range peaks obvious)"
    }
  }
];

export const HIDDEN_CAFES: HiddenCafe[] = [
  {
    id: "cafe-1",
    name: "The Cloud Hearth Nest",
    tagline: "High-altitude shelter with warmth and forgotten recipes.",
    location: "Svalbard Glacier Ledge, Norway",
    description: "A small stone and redwood cabin perched above the fjord fog line, with a massive roaring central stone fireplace. Only five wooden seats exist around the hearth.",
    specialty: "Aromatic Smoked Juniper Tea & Salted Cloudberry Bannock Bread.",
    coordinates: { lat: 78.2232, lng: 15.6267 },
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600",
    secretToEnter: "Whisper the old sea-shanty title 'The Northern Drift' to the iron door master."
  },
  {
    id: "cafe-2",
    name: "Shinto Tea Cavern",
    tagline: "Ancient rock shelter carved beside a roaring waterfall.",
    location: "Wakayama Prefecture, Japan",
    description: "A subterranean wooden deck suspended exactly behind a veil of rushing spring water. Soft candle-lanterns highlight green-veined moss boulders.",
    specialty: "Ceremonial Match-cha roasted over mountain hardwood charcoal, with persimmon sweets.",
    coordinates: { lat: 33.7244, lng: 135.7778 },
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
    secretToEnter: "Leave a smooth stream pebble in the wooden collection tray outside the waterfall entrance."
  },
  {
    id: "cafe-3",
    name: "Oasis Under the Salt Mirror",
    tagline: "A deep desert sanctuary for standard nomadic caravans.",
    location: "Atacama Desert Border, Chile",
    description: "An earth-walled courtyard built using thick salt bricks that glow under starlight. Includes a shallow thermal pool keeping the courtyard warm throughout the desert chill.",
    specialty: "Rich black clay pot infusion with wild Rica-Rica desert herbs.",
    coordinates: { lat: -22.9087, lng: -68.2001 },
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=600",
    secretToEnter: "Ring the brass gong at the south salt wall three times, synced to the wind rhythm."
  }
];

export const ADVENTURE_ROUTES: AdventureRoute[] = [
  {
    id: "route-1",
    name: "Trail of the Sky Guardians",
    tagline: "An ancient high-altitude path overlooking the Tibetan fringes.",
    distance: "42.5 km",
    duration: "3 Days",
    difficulty: "Extreme Level V",
    startPoint: "Paro Lower Valley Ridge",
    endPoint: "Hermit Outcrop of Taktsang",
    waypoints: [
      {
        name: "Valley Portal Arch",
        coordinates: { lat: 27.4601, lng: 89.3402 },
        story: "A weathered wooden gate carved with Tibetan wind horses that mark the boundary of civilization."
      },
      {
        name: "Whispering Pine Cleave",
        coordinates: { lat: 27.4750, lng: 89.3520 },
        story: "A steep ridge camp where the pines sing under high updrafts; water springs directly from pure mountain veins."
      },
      {
        name: "The Ridge of Flags",
        coordinates: { lat: 27.4880, lng: 89.3610 },
        story: "A vertical path where thousands of prayer flags beat mechanically under pure alpine winds."
      }
    ],
    checklist: [
      "Thermal sub-dry layering",
      "Satellite emergency terminal",
      "Crampons & heavy tread boot spikes",
      "High-altitude sickness remedies"
    ],
    story: "Winding over razor-sharp mountain paths and through ancient sacred juniper forests, this route traces the old secret corridors traversed only by early Buddhist monks."
  },
  {
    id: "route-2",
    name: "The Subterranean River Drift",
    tagline: "A mystical paddle journey deep into the flooded Mayan underworld.",
    distance: "8.2 km (Flooded Cavern)",
    duration: "6 Hours",
    difficulty: "Demanding Level III",
    startPoint: "Cenote Sac Actun Portal",
    endPoint: "Deep Pool of Obsidian",
    waypoints: [
      {
        name: "The Sunlit Shaft Entrance",
        coordinates: { lat: 20.2476, lng: -87.4619 },
        story: "The deep vertical jungle shaft where explorers descend on ropes into the emerald blue water pool."
      },
      {
        name: "Cathedral of Columns",
        coordinates: { lat: 20.2520, lng: -87.4680 },
        story: "An underground lake room filled with thousands of massive limestone stalactites binding floor and ceiling."
      },
      {
        name: "Siren Pit",
        coordinates: { lat: 20.2590, lng: -87.4740 },
        story: "The end of natural sunlight where complete dark waters open up; water temperature drops to a crisp 18°C."
      }
    ],
    checklist: [
      "Full 3mm neoprene wet-suit",
      "Triple-redundant dive flashlights",
      "Authorized professional cave diving certificate",
      "Biodegradable safety glow-markers"
    ],
    story: "Traverse high-clear waters flowing between ancient stalactite arrays and sacrificial Mayan artifacts deep inside the flooded cave veins."
  }
];

export const LOCAL_GUIDES: LocalGuide[] = [
  {
    id: "guide-1",
    name: "Tashi Namgyal",
    role: "Himalayan High Expedition Lead",
    experience: "19 Years",
    languages: ["Dzongkha", "Tibetan", "English"],
    bio: "Born in the highlands of Laya, Tashi has summited mountain arches across the Himalayas. He is one of only three guides with permissions to lead solitary travelers to the Forgotten Hermitage.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    expertise: ["High altitude rescue", "Buddhist storytelling", "Alpine botany"],
    rating: 4.95
  },
  {
    id: "guide-2",
    name: "Ximena Canche",
    role: "Mayan Cavern Explorer & Archaeologist",
    experience: "12 Years",
    languages: ["Spanish", "Yucatec Maya", "English"],
    bio: "Dedicated to mapping the under-earth subterranean systems of Tulum, Ximena bridges advanced technical cave diving with deep ancestral Mayan mythology and archaeology.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    expertise: ["Cave trimix diving", "Underwater mapping", "Mayan civilization history"],
    rating: 4.88
  },
  {
    id: "guide-3",
    name: "Inge Thorsen",
    role: "Nordic Fjord Backcountry Mountaineer",
    experience: "15 Years",
    languages: ["Norwegian", "Swedish", "English", "German"],
    bio: "Inge is an expert in arctic navigation and ice-climbing. He designed multiple secret mountain ledge tracks in Nærøyfjord and guides storytelling winter treks.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    expertise: ["Glacier navigation", "Fjord marine weather forecasting", "Avalanche safety"],
    rating: 4.97
  }
];
