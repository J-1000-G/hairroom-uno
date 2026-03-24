import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const TREATMENTS = [
  {
    id: 'dames-knippen',
    title: 'Dames Knippen',
    description: 'Wassen, snit en brushing op maat van jouw gezichtsvorm.',
    price: '€45 - €65',
    duration: '60 min',
    category: 'Dames'
  },
  {
    id: 'balayage',
    title: 'Balayage Premium',
    description: 'Natuurlijke kleurovergangen voor een zonovergoten look.',
    price: '€85 - €120',
    duration: '120 min',
    category: 'Kleuring'
  },
  {
    id: 'kleuring',
    title: 'Volledige Kleuring',
    description: 'Professionele kleuring met hoogwaardige producten voor glans en diepte.',
    price: '€55 - €85',
    duration: '90 min',
    category: 'Kleuring'
  },
  {
    id: 'kinderen',
    title: 'Kinderkapsels',
    description: 'Een leuke ervaring voor de kleintjes met een trendy resultaat.',
    price: '€20 - €30',
    duration: '30 min',
    category: 'Kinderen'
  }
];

export const REVIEWS = [
  {
    name: 'Sophie Peeters',
    text: 'Eindelijk een kapper die echt luistert naar wat ik wil. Mijn balayage ziet er zo natuurlijk uit!',
    rating: 5
  },
  {
    name: 'Annelies De Smet',
    text: 'Prachtige salon, rustige sfeer en top service. Hairroom UNO is mijn vaste plek geworden.',
    rating: 5
  },
  {
    name: 'Emma Janssens',
    text: 'Super vriendelijk en heel professioneel. Ook mijn dochtertje komt hier heel graag!',
    rating: 5
  }
];
