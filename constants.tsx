
import { PortfolioItem, Service, Testimonial, BlogPost, FAQItem } from './types';

export const ARTIST_NAME = "Jessica Rae";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, imageUrl: 'https://picsum.photos/seed/bride1/600/800', category: 'Wedding', title: 'Classic Bridal Look', description: 'A timeless and elegant look for a beautiful bride.' },
  { id: 2, imageUrl: 'https://picsum.photos/seed/glam1/600/800', category: 'Evening Glam', title: 'Smokey Eye Glam', description: 'A dramatic smokey eye for a special night out.' },
  { id: 3, imageUrl: 'https://picsum.photos/seed/editorial1/600/800', category: 'Editorial', title: 'High Fashion Shoot', description: 'Creative makeup for a magazine feature.' },
  { id: 4, imageUrl: 'https://picsum.photos/seed/trial1/600/800', category: 'Bridal Trials', title: 'Bridal Trial Session', description: 'Perfecting the look before the big day.' },
  { id: 5, imageUrl: 'https://picsum.photos/seed/bride2/600/800', category: 'Wedding', title: 'Bohemian Bride', description: 'A soft, natural look for a rustic wedding.' },
  { id: 6, imageUrl: 'https://picsum.photos/seed/glam2/600/800', category: 'Evening Glam', title: 'Golden Goddess', description: 'Shimmering gold tones for a radiant glow.' },
  { id: 7, imageUrl: 'https://picsum.photos/seed/bride3/600/800', category: 'Wedding', title: 'Modern Romantic', description: 'A fresh and dewy look with a pop of color.' },
  { id: 8, imageUrl: 'https://picsum.photos/seed/editorial2/600/800', category: 'Editorial', title: 'Avant-Garde Artistry', description: 'Pushing the boundaries of makeup art.' },
  { id: 9, imageUrl: 'https://picsum.photos/seed/glam3/600/800', category: 'Evening Glam', title: 'Red Carpet Ready', description: 'A flawless look designed to turn heads.' },
  { id: 10, imageUrl: 'https://picsum.photos/seed/bride4/600/800', category: 'Wedding', title: 'Vineyard Vows', description: 'Warm tones complementing a beautiful outdoor setting.' },
  { id: 11, imageUrl: 'https://picsum.photos/seed/trial2/600/800', category: 'Bridal Trials', title: 'Glowy Skin Trial', description: 'Focusing on achieving a perfect, luminous base.' },
  { id: 12, imageUrl: 'https://picsum.photos/seed/editorial3/600/800', category: 'Editorial', title: 'Color Pop', description: 'Bold and vibrant colors for a dynamic photoshoot.' },
];

export const SERVICES: Service[] = [
    {
        title: 'Wedding Day Makeup',
        description: 'For the Bride on her special day. Includes a full consultation and trial session to perfect your look.',
        price: 'Starting from $350',
        details: ['On-site application', 'Luxury skin prep', 'Premium false lashes', 'Touch-up kit included']
    },
    {
        title: 'Bridal Party Makeup',
        description: 'Makeup for bridesmaids, mothers of the bride/groom, and other cherished guests.',
        price: 'Starting from $150 / person',
        details: ['Cohesive look with the bride', 'Customized to each individual', 'Long-lasting, photo-ready finish']
    },
    {
        title: 'Evening Glam / Special Event',
        description: 'Perfect for proms, galas, birthdays, or a glamorous night out. Let\'s create a show-stopping look.',
        price: 'Starting from $200',
        details: ['Full face application', 'Choice of dramatic or soft glam', 'Contouring and highlighting']
    },
    {
        title: 'Makeup Lesson',
        description: 'A personalized, one-on-one session to master your own makeup application.',
        price: 'Starting from $250 / 2 hours',
        details: ['Personalized product recommendations', 'Technique demonstration', 'Day-to-night look transition']
    }
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'Jessica made me feel like the most beautiful version of myself on my wedding day. Her calming presence was exactly what I needed!', name: 'Emily R.', event: 'Wedding', imageUrl: 'https://picsum.photos/seed/client1/100/100' },
  { quote: 'I have never felt more glamorous! The makeup lasted all night through dancing and photos. I received so many compliments.', name: 'Sarah L.', event: 'Gala Event', imageUrl: 'https://picsum.photos/seed/client2/100/100' },
  { quote: 'The makeup lesson was a game-changer. I finally know how to do a proper smokey eye. Thank you, Jessica!', name: 'Amanda P.', event: 'Makeup Lesson', imageUrl: 'https://picsum.photos/seed/client3/100/100' },
  { quote: 'As a bridesmaid, I was so impressed with how she made us all look unique yet cohesive. Highly recommend!', name: 'Chloe T.', event: 'Wedding Party', imageUrl: 'https://picsum.photos/seed/client4/100/100' },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        title: 'How to Prepare for Your Wedding Makeup Trial',
        excerpt: 'Your trial is the key to a perfect wedding day look. Here are my top tips to make the most of your session...',
        content: '...'
    },
    {
        title: 'Latest Summer Makeup Trends',
        excerpt: 'From glossy lips to pops of pastel, discover the hottest makeup trends for the summer season and how to wear them.',
        content: '...'
    },
    {
        title: 'My Top 5 Foundation Tips for a Flawless Finish',
        excerpt: 'Achieving a perfect base is everything. I\'m sharing my professional secrets to a foundation application that looks like second skin.',
        content: '...'
    }
];

export const FAQ_DATA: FAQItem[] = [
    {
        question: 'How far in advance should I book for my wedding?',
        answer: 'I recommend booking 9-12 months in advance, especially for peak season dates, to ensure availability. However, don\'t hesitate to reach out for last-minute inquiries!'
    },
    {
        question: 'Do you travel for bookings?',
        answer: 'Absolutely! I am available for on-location services. Travel fees may apply depending on the distance from my studio. Please include your event location in your inquiry for a detailed quote.'
    },
    {
        question: 'What brands of makeup do you use?',
        answer: 'My kit is stocked with a curated selection of high-end, professional-grade products from brands like Charlotte Tilbury, NARS, Dior, MAC, and more to ensure a long-lasting and flawless finish.'
    },
    {
        question: 'Can you accommodate large bridal parties?',
        answer: 'Yes, for larger parties, I can bring a trusted and talented assistant artist to ensure everyone is ready in a timely and relaxed manner. An additional fee applies for a second artist.'
    }
];
