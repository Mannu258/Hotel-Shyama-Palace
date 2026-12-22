// Real photographs: our own hotel, plus pictures published under free licences.
// The licences require the credit shown on /photo-credits, so remove a photo here
// when you replace it with your own. Files are in public/images/photos.
interface PhotoInfo {
  alt: string;
  author?: string;
  license?: string;
  licenseUrl?: string;
  source?: string;
  representative?: boolean; // shows another hotel, and is labelled so on the site
  width: number;
  height: number;
}

const INFO = {
  'snow-trail': {
    alt: 'Snow trail and old trees on the way to Kedarkantha, Uttarkashi',
    author: 'rakesh kumar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2_tree_on_snow.jpg',
    width: 1920, height: 1440,
  },
  'bandarpunch-dusk': {
    alt: 'Bandarpunch glowing pink at dusk',
    author: 'Paul Hamilton', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Bandarpunch_at_Dusk_(5284639926).jpg',
    width: 1400, height: 970,
  },
  'bandarpunch': {
    alt: 'The twin peaks of Bandarpunch above the Yamuna valley, Uttarkashi',
    author: 'Rajeev-Choudhury', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yamunotri_peak-5988.jpg',
    width: 1920, height: 1280,
  },
  'snow-forest': {
    alt: 'Snow-covered conifer forest near Kedarkantha, Uttarkashi',
    author: 'Sachinbauriyan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarkantha_Hill,_Uttarakhand.jpg',
    width: 1306, height: 1076,
  },
  'camp-dusk': {
    alt: 'Tents at dusk on the Kedarkantha trek, Uttarkashi',
    author: 'AmxxmA', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarkantha_camps_in_heaven.jpg',
    width: 1400, height: 654,
  },
  'snow-path': {
    alt: 'A path cut through deep snow on Kedarkantha, Uttarkashi',
    author: 'rakesh kumar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:A_view_from_peak.jpg',
    width: 1400, height: 1050,
  },
  'snow-meadow': {
    alt: 'Winter meadow below Kedarkantha, Uttarkashi',
    author: 'rakesh kumar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarkantha.jpg',
    width: 1400, height: 1050,
  },
  'night-tent': {
    alt: 'A lit tent under the stars near Kedarkantha, Uttarkashi',
    author: 'Sayan Nath sayannath', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:The_Wandering_Night_(Unsplash).jpg',
    width: 1400, height: 933,
  },
  'swargarohini': {
    alt: 'Swargarohini in the Garhwal Himalaya, Uttarkashi',
    author: 'Anuj19', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Swargrohini.jpg',
    width: 1400, height: 1050,
  },
  'snow-village': {
    alt: 'A mountain village under snow in Mori, Uttarkashi',
    author: 'Mamdesh panwar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Dhara_vilage.jpg',
    width: 1400, height: 1050,
  },
  'forest-evening': {
    alt: 'Evening light at the Kedarkantha base camp, Uttarkashi',
    author: 'rakesh kumar', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Base_camp_kedarkantha.jpg',
    width: 1400, height: 1050,
  },
  'gangotri-valley': {
    alt: 'Gangotri temple and the Bhagirathi valley',
    author: 'Dhwani Shree', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gangotri_(ganga_river).jpg',
    width: 1920, height: 1280,
  },
  'gangotri-town': {
    alt: 'Gangotri town below its deodar forest',
    author: 'Arpit Rawat', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Gangotri_Town.jpg',
    width: 1400, height: 928,
  },
  'gangotri-shrine': {
    alt: 'The white domes of Gangotri temple',
    author: 'AaS', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gangotri_shrine.jpg',
    width: 1400, height: 1050,
  },
  'gangotri-temple': {
    alt: 'Pilgrims at Gangotri temple',
    author: 'Sanjeev travelgrapher', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gangotri_Ganga_Temple.jpg',
    width: 1400, height: 903,
  },
  'kedarnath-mandir': {
    alt: 'Kedarnath temple below snow peaks',
    author: 'Karunamay Mukhopadhyay', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Mandir.jpg',
    width: 1920, height: 1440,
  },
  'kedarnath-courtyard': {
    alt: 'Visitors in the courtyard of Kedarnath temple',
    author: 'Rohit Sharma', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Devotees_at_Kedarnath_temple,_Uttrakhand_01.jpg',
    width: 1400, height: 933,
  },
  'kedarnath-shrine': {
    alt: 'The approach to Kedarnath temple',
    author: 'AaS', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarnath_shrine.jpg',
    width: 1400, height: 1050,
  },
  'kedarnath-dawn': {
    alt: 'Kedarnath temple lit up before sunrise',
    author: 'Naresh Balakrishnan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_at_Dawn_-_OCT_2014.jpg',
    width: 1400, height: 931,
  },
  'yamunotri-temple': {
    alt: 'Yamunotri temple beside the Yamuna',
    author: 'Atarax42', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yamunotri_temple_and_ashram.jpg',
    width: 1400, height: 1050,
  },
  'yamunotri-shrine': {
    alt: 'The painted tower of Yamunotri temple',
    author: 'JediPro', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yamunotri_Temple_-_panoramio.jpg',
    width: 1400, height: 1050,
  },
  'yamuna-river': {
    alt: 'The Yamuna on the road to Yamunotri',
    author: 'Harisharma.atc', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yamuna_near_source.jpg',
    width: 1400, height: 1050,
  },
  // Our own hotel. These need no credit.
  'own-hotel-front': { alt: 'Hotel Shyama Palace at Janki Chatti, near Yamunotri', width: 998, height: 960 },
  'own-double-room': { alt: 'A Double Room at Hotel Shyama Palace', width: 1086, height: 930 },
  // Real photos of other hotels. Replace these with your own rooms as soon as you can.
  'room-single': {
    alt: 'A single room with a wood-panelled wall',
    representative: true,
    author: 'Ralf Roletschek', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:12-06-05-innsbruck-by-ralfr-273.jpg',
    width: 1400, height: 989,
  },
  'room-triple': {
    alt: 'A triple room with one double and one single bed',
    representative: true,
    author: 'Mike Peel (www.mikepeel.net)', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:At_Morocco_2023_10.jpg',
    width: 1400, height: 1050,
  },
  'room-quad': {
    alt: 'A family room with two large beds',
    representative: true,
    author: 'Mike Peel (www.mikepeel.net)', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:At_Lisbon_2025_114.jpg',
    width: 1400, height: 1050,
  },
  'room-twin': {
    alt: 'A twin room with two single beds',
    representative: true,
    author: 'Usien', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hotel_room_Hotel_Burgenland_in_Eisenstadt.JPG',
    width: 1400, height: 1055,
  },
  'room-simple': {
    alt: 'A simple double room with a wooden bed',
    representative: true,
    author: 'edkohler from Minneapolis, USA', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Bled_(510351406).jpg',
    width: 1400, height: 1050,
  },
  'room-window': {
    alt: 'A double room with morning light through the window',
    representative: true,
    author: 'Bznida', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Soba_v_hostlu.jpg',
    width: 1400, height: 1050,
  },
  'room-twin-large': {
    alt: 'A twin room with wooden headboards',
    representative: true,
    author: 'Aspiringshortlot', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Osaka_hotel.jpg',
    width: 1400, height: 1046,
  },
  'bath-shower': {
    alt: 'A bathroom with a walk-in shower',
    representative: true,
    author: 'Ralf Roletschek', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:12-06-05-innsbruck-by-ralfr-274.jpg',
    width: 1400, height: 930,
  },
  'bath-basin': {
    alt: 'A bathroom basin with toiletries',
    representative: true,
    author: 'Matti Blume', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Eastern_European_Editathon,_Sofia_(_1070631).jpg',
    width: 1400, height: 840,
  },
  'bath-tiled': {
    alt: 'A tiled bathroom with basin and mirror',
    representative: true,
    author: 'Random photos 1989', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Budapest,_Astoria_Hotel,_53.jpg',
    width: 1400, height: 1050,
  },
  // Destination banners.
  'yamunotri-road': {
    alt: 'The mountain road to Yamunotri',
    author: 'Harisharma.atc', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Road_to_gangotri.jpg',
    width: 1920, height: 1440,
  },
  'gangotri-river': {
    alt: 'The Bhagirathi river at Gangotri',
    author: 'Sanjeev travelgrapher', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Bhagirathi_Ganga_in_Gangotri.jpg',
    width: 1920, height: 1440,
  },
  'kedarnath-range': {
    alt: 'Snow peaks above Kedarnath',
    author: 'Manaswrites', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_and_himalayas.jpg',
    width: 1920, height: 893,
  },
} satisfies Record<string, PhotoInfo>;

export type PhotoKey = keyof typeof INFO;

export const photo = (key: PhotoKey) => {
  const info: PhotoInfo = INFO[key];
  const src = `/images/photos/${key}.webp`;
  const small = `/images/photos/${key}-800.webp`;
  return { ...info, key, src, small, srcSet: `${small} 800w, ${src} ${info.width}w` };
};

export type Photo = ReturnType<typeof photo>;

export const photoCaption = (p: Photo) =>
  [p.representative ? `Representative photo: ${p.alt}` : p.alt, p.author && `Photo: ${p.author}, ${p.license}`].filter(Boolean).join('. ');

export const CREDITED_PHOTOS: Photo[] = (Object.keys(INFO) as PhotoKey[]).map(photo).filter(p => p.author);
