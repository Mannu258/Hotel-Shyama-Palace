// Core facts shared by the trek page and the homepage popup.
import { photo } from './photos';

export const TREK = {
  name: 'Gulabi Kantha Trek',
  path: '/gulabi-kantha-trek/',
  // No licensed photo of Gulabi Kantha was available, so the page says where this one was taken.
  photo: photo('snow-trail'),
  photoPlace: 'Kedarkantha, Uttarkashi',
  duration: '5 days / 4 nights',
  altitude: '12,000+ ft',
  region: 'Uttarkashi, Uttarakhand',
  difficulty: 'Easy to moderate',

  // Set your price per person in rupees, e.g. 9000.
  // While this is null, the site shows "Price on request" everywhere.
  pricePerPerson: null as number | null,
};

export const trekPrice = () =>
  TREK.pricePerPerson === null ? null : `₹${TREK.pricePerPerson.toLocaleString('en-IN')}`;
