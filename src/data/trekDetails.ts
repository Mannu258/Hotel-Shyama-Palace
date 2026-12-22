import {
  Clock, Mountain, Route, Gauge, Snowflake, MapPin,
} from 'lucide-react';
import { TREK } from './trek';
import { photo } from './photos';

export const STATS = [
  { icon: Clock, label: 'Duration', value: TREK.duration },
  { icon: Mountain, label: 'Summit', value: TREK.altitude },
  { icon: Route, label: 'Distance', value: '24–28 km' },
  { icon: Gauge, label: 'Grade', value: TREK.difficulty },
  { icon: Snowflake, label: 'Snow season', value: 'Dec – Feb' },
  { icon: MapPin, label: 'Starts at', value: 'Hanuman Chatti' },
];

export const HIGHLIGHTS = [
  { photo: photo('bandarpunch-dusk'), title: 'A pink summit morning', text: 'Early light turns the snow around the top a soft rose, a fitting welcome to a peak whose name begins with gulabi, or pink.' },
  { photo: photo('snow-forest'), title: 'Old forest trails', text: 'The lower path climbs through oak, deodar and rhododendron before the trees give way to open meadow.' },
  { photo: photo('bandarpunch'), title: 'A skyline of giants', text: 'On a clear day the summit looks out to Bandarpoonch, Swargarohini and Chaukhamba.' },
  { photo: photo('camp-dusk'), title: 'Quiet high camps', text: 'Two campsites, wide winter skies, and far fewer people than the better-known snow treks.' },
];

export const ITINERARY = [
  {
    title: 'Dehradun to Hanuman Chatti', travel: 'Drive 160–180 km', time: '6–7 hrs', altitude: '2,400 m', stay: 'Guesthouse',
    text: 'The road leaves Dehradun through Mussoorie, then follows the Yamuna upstream past Barkot. Reach Hanuman Chatti by evening, meet the team, check your gear and sleep early.',
  },
  {
    title: 'Hanuman Chatti to Kandola', travel: 'Trek 4–5 km', time: '4–5 hrs', altitude: '2,700 m', stay: 'Tents',
    text: 'A steady first climb. The trail passes the terraced fields and wooden homes of Nishni village, then enters the forest and reaches the first campsite at Kandola.',
  },
  {
    title: 'Kandola to Seema Thatch', travel: 'Trek 6 km', time: '6–7 hrs', altitude: '3,475 m', stay: 'Tents',
    text: 'The longest height gain of the trek so far. The forest thins, the valley opens, and in winter the last stretch to the meadow is often under snow. Rest well: tomorrow starts before dawn.',
  },
  {
    title: 'Summit day, then back to Kandola', travel: 'Trek 10–15 km', time: '8–9 hrs', altitude: TREK.altitude, stay: 'Tents',
    text: 'Set out in the dark and follow the ridge to the top of Gulabi Kantha for the morning views. After time at the summit, walk down past Seema Thatch to the warmer camp at Kandola.',
  },
  {
    title: 'Kandola to Hanuman Chatti and Dehradun', travel: 'Trek 4–5 km + drive', time: '3–4 hrs + 6–7 hrs', altitude: '640 m', stay: 'Trek ends',
    text: 'An easy descent through the forest to the road, followed by the drive to Dehradun. Plan onward trains or flights for the next day, as mountain roads can run late.',
  },
];

export const ROUTE = [
  { place: 'Hanuman Chatti', altitude: '2,400 m', note: 'Road head' },
  { place: 'Kandola', altitude: '2,700 m', note: 'Camp 1 and 3' },
  { place: 'Seema Thatch', altitude: '3,475 m', note: 'Camp 2' },
  { place: 'Gulabi Kantha', altitude: '3,780 m+', note: 'Summit' },
];

export const INCLUDED = [
  'Guesthouse night at Hanuman Chatti and three nights in tents',
  'Vegetarian meals on the trek',
  'Trek guide and support staff',
  'Tents, sleeping bags and mats',
  'Forest entry permits',
  'First-aid kit and oxygen cylinder',
];

export const EXCLUDED = [
  'Transport between Dehradun and Hanuman Chatti',
  'Meals while travelling by road',
  'Porter or mule for your own backpack',
  'Personal clothing, shoes and medicines',
  'Travel insurance and evacuation costs',
  'Extra nights caused by weather or road closures',
];

export const GALLERY = [
  photo('snow-path'),
  photo('snow-meadow'),
  photo('night-tent'),
  photo('swargarohini'),
  photo('snow-village'),
  photo('forest-evening'),
];

export const SAFETY = [
  { title: 'Go up slowly', text: 'Drink water often and walk at an easy pace. Tell your guide at once about headache, nausea or dizziness, and never climb higher with those symptoms.' },
  { title: 'Prepare for the cold', text: 'In deep winter, nights at the high camp can fall to about −10 °C or lower. Dry layers and a warm sleeping setup matter more than anything else you carry.' },
  { title: 'Let the weather decide', text: 'Heavy snow or poor visibility can change the route or stop a summit attempt. The guide has the final word, and turning back is always an option.' },
  { title: 'Check with your doctor', text: 'If you have a heart, lung or blood pressure condition, are pregnant, or take regular medicine, get medical advice before booking.' },
];

export const PACKING = [
  { group: 'Clothing', items: ['Thermal base layers (2 sets)', 'Fleece or light down layer', 'Windproof, waterproof jacket', 'Trekking trousers (2)', 'Warm cap, neck gaiter, gloves', 'Woollen socks (4–5 pairs)'] },
  { group: 'Gear', items: ['Waterproof trekking shoes, worn in', 'Backpack (40–50 L) with rain cover', 'Trekking pole', 'Headlamp and spare batteries', 'UV sunglasses', 'Water bottles or flask (2 L)'] },
  { group: 'Personal', items: ['Sunscreen and lip balm', 'Your regular medicines', 'Toiletries and wet wipes', 'Power bank', 'Dry fruit and snacks', 'Bags to carry waste back'] },
  { group: 'Documents', items: ['Government photo ID', 'Medical certificate', 'Emergency contact details', 'Passport and visa (foreign nationals)'] },
];

export const FAQS = [
  { q: 'Is Gulabi Kantha suitable for beginners?', a: 'Yes, for fit beginners. The trail is not technical, but summit day is long and snow makes it harder. Start walking, jogging or climbing stairs regularly at least four weeks before.' },
  { q: 'When is the best time to go?', a: 'December to February for snow. November and March are usually milder, with less certain snow. We do not recommend the monsoon months, when rain and landslides can close the road.' },
  { q: 'How high is the summit?', a: 'Published figures vary, from about 12,400 ft (3,780 m) to 13,200 ft (4,000 m). Prepare for a high-altitude trek above 12,000 ft.' },
  { q: 'How do I reach the starting point?', a: 'Travel to Dehradun by train, bus or flight, then take the road through Mussoorie and Barkot to Hanuman Chatti. It is about 160–180 km and takes 6–7 hours. Ask us about shared or private transport.' },
  { q: 'Will my phone work on the trek?', a: 'Expect little or no signal once you leave the villages. Let your family know before you start, and carry a power bank because the camps have no charging.' },
  { q: 'What are the toilets like at camp?', a: 'Camps use simple dry toilets in tents. Carry wet wipes and hand sanitiser, and take used wipes back with you.' },
  { q: 'Can I stay at Hotel Shyama Palace before or after the trek?', a: 'Our Yamunotri property is at Janki Chatti, about 8 km up the valley from Hanuman Chatti. Mention extra nights in your request and we will check room availability for your dates.' },
  { q: 'How do I confirm my place?', a: 'Send the request form on this page. We will contact you to discuss dates, group size, the final price, what it includes and the cancellation terms. Nothing is charged on this website.' },
];
