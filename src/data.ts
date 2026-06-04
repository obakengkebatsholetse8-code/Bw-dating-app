import { User, Plan } from './types';

export const FEATURED_MEMBERS: User[] = [
  {
    id: '1',
    name: 'Kago',
    age: 26,
    location: 'Gaborone',
    interests: ['Travel', 'Music', 'Fitness'],
    imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=600&auto=format&fit=crop',
    online: true,
  },
  {
    id: '2',
    name: 'Tshepo',
    age: 32,
    location: 'Francistown',
    interests: ['Cooking', 'Outdoors', 'Reading'],
    imageUrl: 'https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?q=80&w=600&auto=format&fit=crop',
    online: false,
  },
  {
    id: '3',
    name: 'Lesedi',
    age: 29,
    location: 'Maun',
    interests: ['Photography', 'Hiking', 'Art'],
    imageUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=600&auto=format&fit=crop',
    online: true,
  },
  {
    id: '4',
    name: 'Thabo',
    age: 35,
    location: 'Mahalapye',
    interests: ['Sports', 'Technology', 'Movies'],
    imageUrl: 'https://images.unsplash.com/photo-1549473448-5d710831cb67?q=80&w=600&auto=format&fit=crop',
    online: true,
  },
];

export const PREMIUM_PLANS: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 'P49',
    period: '/ month',
    features: [
      'Unlimited messages',
      'See who liked you',
      'Advanced filters',
      'Boost profile visibility'
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 'P99',
    period: '/ 3 months',
    features: [
      'Everything in Monthly',
      'Save 33%',
      '1 Free Profile Boost per month',
      'Priority customer support'
    ],
    recommended: true,
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 'P299',
    period: '/ year',
    features: [
      'Everything in Quarterly',
      'Save almost 50%',
      '3 Free Profile Boosts per month',
      'VIP badge on profile'
    ],
  }
];
