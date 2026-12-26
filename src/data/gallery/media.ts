import banner from '@/assets/gallery/banner.webp';
import fair1 from '@/assets/gallery/education-fair/fair-1.jpg';
import fair2 from '@/assets/gallery/education-fair/fair-2.jpg';
import fair3 from '@/assets/gallery/education-fair/fair-3.jpg';
import fair4 from '@/assets/gallery/education-fair/fair-4.jpg';
import fair5 from '@/assets/gallery/education-fair/fair-5.jpg';
import fair6 from '@/assets/gallery/education-fair/fair-6.jpg';

import acc1 from '@/assets/gallery/awards-accolades/accolade-1.jpeg';
import acc2 from '@/assets/gallery/awards-accolades/accolade-2.jpeg';
import acc3 from '@/assets/gallery/awards-accolades/accolade-3.jpeg';
import acc4 from '@/assets/gallery/awards-accolades/accolade-4.jpeg';
import acc5 from '@/assets/gallery/awards-accolades/accolade-5.jpeg';
import acc6 from '@/assets/gallery/awards-accolades/accolade-6.jpeg';
import acc7 from '@/assets/gallery/awards-accolades/accolade-7.jpeg';
import acc8 from '@/assets/gallery/awards-accolades/accolade-8.jpeg';
import acc9 from '@/assets/gallery/awards-accolades/accolade-9.jpeg';
import acc10 from '@/assets/gallery/awards-accolades/accolade-10.jpeg';
import acc11 from '@/assets/gallery/awards-accolades/accolade-11.jpeg';
import acc12 from '@/assets/gallery/awards-accolades/accolade-12.jpeg';
import acc13 from '@/assets/gallery/awards-accolades/accolade-13.jpeg';
import acc14 from '@/assets/gallery/awards-accolades/accolade-14.jpeg';
import acc15 from '@/assets/gallery/awards-accolades/accolade-15.jpeg';
import acc16 from '@/assets/gallery/awards-accolades/accolade-16.jpeg';
import acc17 from '@/assets/gallery/awards-accolades/accolade-17.jpeg';
import acc18 from '@/assets/gallery/awards-accolades/accolade-18.jpeg';
import acc19 from '@/assets/gallery/awards-accolades/accolade-19.jpeg';
import acc20 from '@/assets/gallery/awards-accolades/accolade-20.jpeg';
import acc21 from '@/assets/gallery/awards-accolades/accolade-21.jpeg';
import acc22 from '@/assets/gallery/awards-accolades/accolade-22.jpeg';
import acc23 from '@/assets/gallery/awards-accolades/accolade-23.jpeg';
import acc24 from '@/assets/gallery/awards-accolades/accolade-24.jpeg';
import acc25 from '@/assets/gallery/awards-accolades/accolade-25.jpeg';
import acc26 from '@/assets/gallery/awards-accolades/accolade-26.jpeg';

export const galleryData = {
  banner,
  heading: 'Gallery',
  tagline: 'Diverse Courses, Limitless Possibilities.',
  subtagline: 'Discover Your Passion, Pursue Excellence.',
  albums: [
    {
      id: 'education-fair',
      title: 'Education Fair @Milan Mela Prangan, Kolkata',
      photos: [fair1, fair2, fair3, fair4, fair5, fair6].map((image, i) => ({
        image,
        alt: `Education Fair at Milan Mela Prangan, Kolkata — Photo ${i + 1}`,
      })),
    },
    {
      id: 'awards-accolades',
      title: 'Awards & Accolades',
      photos: [
        acc1, acc2, acc3, acc4, acc5, acc6, acc7, acc8, acc9, acc10,
        acc11, acc12, acc13, acc14, acc15, acc16, acc17, acc18, acc19, acc20,
        acc21, acc22, acc23, acc24, acc25, acc26,
      ].map((image, i) => ({
        image,
        alt: `Runax Institute Awards & Accolades — Photo ${i + 1}`,
      })),
    },
  ],
  media: {
    title: 'Our Media',
    videos: [
      { id: '7WGqDOnoT_8', title: 'Congratulations to all HS graduates on your achievements!' },
      { id: 'kZrUIdaxDGA', title: 'Dreaming of a Career in Healthcare without Studying Science? Runax Is There' },
      { id: 'hyW-zKJzCuk', title: 'Find the Convenience of Job Opportunities With Runax Institute of Hotel Management, Kolkata' },
      { id: 'Yh_sDwnvGUk', title: 'RUNAX Director Shines on TV9: Your Questions Matter!' },
      { id: '7ss6--VlZ1E', title: 'AWARDING AND CELEBRATING The RUNAX EXCELLENCE!' },
      { id: 'hpBHBWaUd-Y', title: 'RUNAX Institute Shines on National Television' },
    ],
  },
};
