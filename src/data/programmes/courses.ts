import type { ImageMetadata } from 'astro';

import coursesBanner from '@/assets/programmes/courses-banner.webp';

import hotelBanner from '@/assets/programmes/hotel-banner.webp';
import hotelIntro from '@/assets/programmes/hotel-intro.webp';
import hotelBachelor from '@/assets/programmes/hotel-bachelor.webp';
import hotelMasters from '@/assets/programmes/hotel-masters.webp';
import hotelDiploma from '@/assets/programmes/hotel-diploma.webp';

import hospitalityBanner from '@/assets/programmes/hospitality-banner.webp';
import hospitalityIntro from '@/assets/programmes/hospitality-intro.webp';
import hospitalityBachelor from '@/assets/programmes/hospitality-bachelor.jpg';
import hospitalityMasters from '@/assets/programmes/hospitality-masters.jpg';
import hospitalityDiploma from '@/assets/programmes/hospitality-diploma.jpg';

import hospitalBanner from '@/assets/programmes/hospital-banner.jpg';
import hospitalIntro from '@/assets/programmes/hospital-intro.webp';
import hospitalBachelor from '@/assets/programmes/hospital-bachelor.jpg';
import hospitalMasters from '@/assets/programmes/hospital-masters.jpg';
import hospitalDiploma from '@/assets/programmes/hospital-diploma.jpg';

import culinaryBanner from '@/assets/programmes/culinary-banner.webp';
import culinaryIntro from '@/assets/programmes/culinary-intro.jpg';
import culinaryBachelor from '@/assets/programmes/culinary-bachelor.jpg';
import culinaryMasters from '@/assets/programmes/culinary-masters.jpg';
import culinaryDiploma from '@/assets/programmes/culinary-diploma.jpg';

import aviationBanner from '@/assets/programmes/aviation-banner.webp';
import aviationIntro from '@/assets/programmes/aviation-intro.webp';
import aviationBba from '@/assets/programmes/aviation-bba.jpg';
import aviationDiploma from '@/assets/programmes/aviation-diploma.webp';
import aviationMba from '@/assets/programmes/aviation-mba.jpg';

import bbaIntro from '@/assets/programmes/bba-intro.jpg';
import bbaCard from '@/assets/programmes/bba-card.jpg';
import bcaIntro from '@/assets/programmes/bca-intro.jpg';
import bcaCard from '@/assets/programmes/bca-card.jpg';

export interface Qualification {
  id: string;
  level: string;
  title: string;
  description: string;
  eligibility: string | string[];
  image: ImageMetadata;
  imageAlt: string;
}

export interface CourseFamily {
  slug: string;
  path: string;
  cardTitle: string;
  cardSummary: string;
  cardImage: ImageMetadata;
  heading: string;
  banner: ImageMetadata;
  tagline: string;
  subtagline: string;
  introImage: ImageMetadata;
  introParagraphs: string[];
  qualifications: Qualification[];
}

export const coursesOverview = {
  banner: coursesBanner,
  heading: 'Courses We Offer',
  tagline: 'Diverse Courses, Limitless Possibilities.',
  subtagline: 'Discover Your Passion, Pursue Excellence.',
};

export const courseFamilies: CourseFamily[] = [
  {
    slug: 'hotel-management-course-kolkata',
    path: '/hotel-management-course-kolkata/',
    cardTitle: 'Hotel Management',
    cardSummary:
      'The hotel management industry or hotel sector is the subsector of the service business that deals with guest lodgings. The hotel industry is strongly related to the travel and tourism sector.',
    cardImage: hotelIntro,
    heading: 'Hotel Management Course',
    banner: hotelBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: hotelIntro,
    introParagraphs: [
      'At RUNAX Institute of Hotel Management, we’re shaping the future leaders of hospitality in Kolkata and beyond. Our hotel management college is a game-changer for aspiring professionals looking to make their mark in this dynamic industry.',
      'We offer a comprehensive hotel management course in Kolkata that goes beyond traditional education. Our program is designed to equip you with both technical and soft skills, knowledge, and hands-on experience needed to excel in the world of hospitality.',
      'What sets us apart? It’s our commitment to excellence. We’ve put together a team of industry-leading faculty who bring real-world expertise to the classroom. Our state-of-the-art facilities mirror the environments you’ll encounter in luxury hotels and resorts. This ensures you’re prepared for the challenges of the job from day one.',
    ],
    qualifications: [
      {
        id: 'bachelor-in-hotel-management',
        level: 'Bachelor in',
        title: 'Hotel Management',
        description:
          'Our 3-year hotel management course offers extensive training in all aspects of hospitality. You’ll master catering, food and beverage service, housekeeping, and front desk operations. We equip you with essential skills for diverse industry roles. Graduates find exciting opportunities as hotel managers, cruise ship staff, hospitality instructors, hotel supervisors, and marketing executives for hotel-focused businesses. Our program opens doors to a wide range of careers, preparing you for success in the dynamic world of hospitality.',
        eligibility:
          'The aggregate of 50% score in 10+2 from a recognized board or university with English as a mandatory subject.',
        image: hotelBachelor,
        imageAlt: 'Bachelor in Hotel Management at Runax Institute',
      },
      {
        id: 'masters-mba-in-hotel-management',
        level: 'Masters / MBA in',
        title: 'Hotel Management',
        description:
          'Our two-year Masters in Hotel Management course focuses on advanced hospitality skills and management expertise. We expertly blend practical, theoretical, and technological training to prepare you for leadership roles in the industry. This program covers essential areas like marketing, housekeeping, food service, hospitality, catering, security, and finance. In addition, our MBA in Hotel Management equips you with in-depth knowledge and exceptional skills needed to excel in top-level hospitality positions. Join us to become a future leader in the dynamic world of hotel administration.',
        eligibility:
          'Must have graduation degree with at least 50% marks in any discipline from a recognized college.',
        image: hotelMasters,
        imageAlt: 'Masters / MBA in Hotel Management at Runax Institute',
      },
      {
        id: 'diploma-in-hotel-management',
        level: 'Diploma in',
        title: 'Hotel Management',
        description:
          'Our two-year Diploma in Hotel Management course offers thorough training in essential hospitality skills. We cover front desk operations, accounting, marketing, housekeeping, food and beverage management, catering, and hotel maintenance across four semesters. This program equips you with practical knowledge and promotes creativity, preparing you for success in the luxury hospitality industry. Our diploma course blends individual innovation with industry-standard practices, ensuring you’re well-prepared to meet client expectations. Join us to kickstart your career in the exciting world of hotel management and hospitality.',
        eligibility:
          'Must complete 10 class or its equivalent from a recognized school board (any stream)',
        image: hotelDiploma,
        imageAlt: 'Diploma in Hotel Management at Runax Institute',
      },
    ],
  },
  {
    slug: 'hospitality-management-course-kolkata',
    path: '/hospitality-management-course-kolkata/',
    cardTitle: 'Hospitality Management',
    cardSummary:
      'Hospitality Management involves all the tasks and aspects associated with managing a hospitality business. These businesses focus on welcoming customers.',
    cardImage: hospitalityIntro,
    heading: 'Hospitality Management Course',
    banner: hospitalityBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: hospitalityIntro,
    introParagraphs: [
      'Discover a comprehensive journey in hospitality with Runax Institute’s leading Hospitality Management Courses in Kolkata. Our curriculum empowers students with the skills and knowledge essential for a successful career in the dynamic hospitality sector. Encompassing a diverse range of topics in hospitality management, this program ensures a well-rounded education. Graduates emerge ready to assume managerial roles in various hospitality establishments.',
      'Explore the Runax Institute for an unparalleled education in the field. Upon completing the Hospitality Management Course, students are well positioned for leadership roles in the hospitality industry. Upgrade your career prospects through our exceptional hospitality education, positioning yourself for success in this thriving sector. Uncover the boundless opportunities with Runax Institute’s hospitality management college, where excellence and innovation blend in hospitality education.',
    ],
    qualifications: [
      {
        id: 'bachelor-in-hospitality-management',
        level: 'Bachelor in',
        title: 'Hospitality Management',
        description:
          'A wide curriculum with specializations in several areas of the hospitality sector, including accommodation management, food operations, and facilities management, is the Bachelor of hospitality management. A bachelor’s degree in hospitality management teaches managers the abilities they need to excel in a range of employment fields by preparing them to handle several real-world customer situations.',
        eligibility:
          'The aggregate of 50% score in 10+2 from a recognized board or university with English as a mandatory subject.',
        image: hospitalityBachelor,
        imageAlt: 'Bachelor in Hospitality Management at Runax Institute',
      },
      {
        id: 'masters-mba-in-hospitality-management',
        level: 'Masters / MBA in',
        title: 'Hospitality Management',
        description:
          'The abilities required to succeed in a range of employment fields are taught to managers through our postgraduate Hospitality Management program, which prepares them to handle real-world customer and leadership situations across global hospitality brands.',
        eligibility:
          'Must have graduation degree with at least 50% marks in any discipline from a recognized college.',
        image: hospitalityMasters,
        imageAlt: 'Masters / MBA in Hospitality Management at Runax Institute',
      },
      {
        id: 'diploma-in-hospitality-management',
        level: 'Diploma in',
        title: 'Hospitality Management',
        description:
          'A two-year, diploma-level course in hotel management is the hospitality management diploma program. Hotel management, customer service, account management, and travel/tour management are all included in the professional course “Diploma in Hospitality Management.”',
        eligibility:
          'Must complete 10 class or its equivalent from a recognized school board (any stream)',
        image: hospitalityDiploma,
        imageAlt: 'Diploma in Hospitality Management at Runax Institute',
      },
    ],
  },
  {
    slug: 'hospital-management-course-kolkata',
    path: '/hospital-management-course-kolkata/',
    cardTitle: 'Hospital Management',
    cardSummary:
      'The Healthcare industry in India has made a recognizable growth post 2020 and it comprises of hospitals, medical devices, clinical trials, outsourcing, telemedicine, medical tourism.',
    cardImage: hospitalIntro,
    heading: 'Hospital Management Course',
    banner: hospitalBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: hospitalIntro,
    introParagraphs: [
      'Start an enriching journey with Runax Institute’s premier Hospital Management Courses in Kolkata, designed to empower students for leadership roles in healthcare organisations. Our institution stands out for delivering unparalleled educational experiences, ensuring a holistic learning environment. The curriculum seamlessly blends captivating lectures, practical case studies, and immersive simulations, offering a comprehensive skill set to those aspiring to manage hospitals or healthcare facilities.',
      'Whether pursuing a diploma, bachelor’s, or master’s program, students are equipped with the essential skills for success in this pivotal field. At Runax Institute, we invite you to join us on a path of professional development, where you can contribute significantly to healthcare management with our best hospital management course. Enrol in our distinguished Hospital Management College, and start your rewarding career journey today with Runax Institute.',
    ],
    qualifications: [
      {
        id: 'bachelor-in-hospital-management',
        level: 'Bachelor in',
        title: 'Hospital Management',
        description:
          'A Bachelor’s Degree in Hospital Management gives students a thorough understanding of the healthcare sector and an in-depth education that explores the complexities of healthcare administration, finance, ethics, and more.',
        eligibility:
          'The aggregate of 50% score in 10+2 from a recognized board or university with English as a mandatory subject.',
        image: hospitalBachelor,
        imageAlt: 'Bachelor in Hospital Management at Runax Institute',
      },
      {
        id: 'masters-mba-in-hospital-management',
        level: 'Masters / MBA in',
        title: 'Hospital Management',
        description:
          'A Master’s in Hospital Management is a graduate-level degree that offers advanced education in healthcare administration, policy, operations, finance, and related fields. Graduates of this program are prepared to monitor and lead healthcare institutions.',
        eligibility:
          'Must have graduation degree with at least 50% marks in any discipline from a recognized college.',
        image: hospitalMasters,
        imageAlt: 'Masters / MBA in Hospital Management at Runax Institute',
      },
      {
        id: 'diploma-in-hospital-management',
        level: 'Diploma in',
        title: 'Hospital Management',
        description:
          'A post-secondary program that offers students a specific education in Hospital Management is known as a Hospital Management Diploma program. This course focuses on teaching participants how to run hospitals and other healthcare facilities.',
        eligibility:
          'Must complete 10 class or its equivalent from a recognized school board (any stream)',
        image: hospitalDiploma,
        imageAlt: 'Diploma in Hospital Management at Runax Institute',
      },
    ],
  },
  {
    slug: 'culinary-management-course-kolkata',
    path: '/culinary-management-course-kolkata/',
    cardTitle: 'Culinary Management',
    cardSummary:
      'Gain professional culinary and management skills with practical training designed for careers in hotels, restaurants, resorts, and the hospitality industry.',
    cardImage: culinaryIntro,
    heading: 'Culinary Management Course',
    banner: culinaryBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: culinaryIntro,
    introParagraphs: [
      'Start a flavorful journey with Runax Institute’s premier Culinary Management Courses in Kolkata. This specialized course equips students with the essential skills and knowledge needed for professional meal preparation and cooking. The curriculum covers a spectrum of topics, including Kitchen Management, safety and sanitization, menu planning, beverage expertise, foreign and regional cuisine, customer service etc.',
      'At Runax Institute, our best Culinary Management Course stands out for its holistic approach, seamlessly blending classroom lectures and demonstrations with hands-on training. Students engage in practical experiences, preparing dishes in a commercial kitchen environment. Join us to enrich your culinary expertise and excel in the art and science of cooking. Upgrade your culinary career by enrolling in our distinguished Culinary Management Courses, where passion perfectly blends with skill.',
    ],
    qualifications: [
      {
        id: 'bachelor-in-culinary-management',
        level: 'Bachelor in',
        title: 'Culinary Management',
        description:
          'A bachelor’s degree in Culinary Management is a three-year undergraduate program that gives students a more in-depth education in culinary arts and business management. Throughout the course, students will have several opportunities to apply their knowledge and abilities in real-world situations and network with professionals in the industry.',
        eligibility:
          'The aggregate of 50% score in 10+2 from a recognized board or university with English as a mandatory subject.',
        image: culinaryBachelor,
        imageAlt: 'Bachelor in Culinary Management at Runax Institute',
      },
      {
        id: 'masters-mba-in-culinary-management',
        level: 'Masters / MBA in',
        title: 'Culinary Management',
        description:
          'A master’s degree in Culinary Management is a graduate-level program that gives students advanced training in the subject of Culinary Management. This program is intended to supplement the skills and information gained in a bachelor’s or diploma program by providing students with a deeper grasp of the industry as well as the ability to specialize in specific areas of interest.',
        eligibility:
          'Must have graduation degree with at least 50% marks in any discipline from a recognized college.',
        image: culinaryMasters,
        imageAlt: 'Masters / MBA in Culinary Management at Runax Institute',
      },
      {
        id: 'diploma-in-culinary-management',
        level: 'Diploma in',
        title: 'Culinary Management',
        description:
          'A Diploma in Culinary Management program is a two-year diploma-level Culinary Management program. It is a blend of culinary arts and business management that teaches students how to manage and operate a commercial kitchen or restaurant.',
        eligibility:
          'Must complete 10 class or its equivalent from a recognized school board (any stream)',
        image: culinaryDiploma,
        imageAlt: 'Diploma in Culinary Management at Runax Institute',
      },
    ],
  },
  {
    slug: 'aviation-management-course-kolkata',
    path: '/aviation-management-course-kolkata/',
    cardTitle: 'Aviation Management',
    cardSummary:
      'A job in aviation would be advantageous for India in the future because it provides both excellent professional possibilities and great room for advancement.',
    cardImage: aviationIntro,
    heading: 'Aviation Management Course',
    banner: aviationBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: aviationIntro,
    introParagraphs: [
      'RUNAX Institute is your gateway to a thrilling career in aviation. We offer the best aviation management course in Kolkata, designed to launch you into the exciting world of air travel and airport operations. As a reputed aviation management college in Kolkata, we combine theoretical knowledge with practical skills to prepare you for the dynamic aviation industry. Our airport administration program covers every aspect of aviation management, from airport operations to airline economics and aviation law and regulations.',
      'It’s our industry-focused approach that makes our aviation management college in Kolkata different from other institutions. We’ve partnered with leading airlines and airports to provide you with real-world insights and experiences. Our state-of-the-art simulation labs give you hands-on practice in managing aviation operations.',
      'Join us and start your journey for an exciting future in aviation. Enroll in our aviation management course in Kolkata today and soar to new heights in your professional journey. Contact us now to learn more about our aviation industry courses and admission process. Your future in aviation starts here!',
    ],
    qualifications: [
      {
        id: 'bba-in-aviation-management',
        level: 'BBA in',
        title: 'Aviation Management',
        description:
          'A BBA in Aviation Management typically focuses on blending business principles with specific knowledge related to the aviation industry. The scope of a BBA in Aviation Management is broad, offering opportunities in airline and airport management, aviation logistics, air traffic control, and aviation marketing. Graduates can pursue careers in various roles, including aviation operations manager, airport manager, airline marketing specialist, or aviation consultant. The program equips students with a strong business foundation alongside specialized knowledge in aviation, making them well-prepared for the dynamic and expanding aviation sector.',
        eligibility:
          'The aggregate of 50% score in 10+2 from a recognized board or university with English as a mandatory subject.',
        image: aviationBba,
        imageAlt: 'BBA in Aviation Management at Runax Institute',
      },
      {
        id: 'diploma-in-aviation-management',
        level: 'Diploma in',
        title: 'Aviation Management',
        description:
          'A Diploma in Aviation Management is a specialized program designed to provide students with essential knowledge and skills related to the aviation industry. The curriculum typically covers areas such as airline management, airport operations, aviation safety, regulatory compliance, and aviation economics. The scope of this diploma lies in preparing students for entry-level positions within the aviation sector. The diploma equips students with a foundational understanding of the intricacies of aviation, positioning them for roles that contribute to the smooth functioning and growth of the industry. The diverse scope allows graduates to explore opportunities in various segments of the aviation sector, providing a solid foundation for future career development.',
        eligibility:
          'Must complete 10 class or its equivalent from a recognized school board (any stream)',
        image: aviationDiploma,
        imageAlt: 'Diploma in Aviation Management at Runax Institute',
      },
      {
        id: 'mba-in-aviation-management',
        level: 'MBA in',
        title: 'Aviation Management',
        description:
          'The advanced degree of MBA in Aviation Management offers a strategic and managerial perspective, preparing professionals for leadership roles within the aviation sector. The scope of an MBA in Aviation Management is significant, offering opportunities in executive and senior management positions. Students with this degree can pursue careers as airline executives, airport directors, aviation consultants, or in roles related to aviation finance, marketing, and strategic planning. With a focus on leadership and strategic decision-making, MBA holders are well-equipped to navigate the complexities of the aviation industry, contribute to organizational growth, and address challenges in a rapidly evolving global aviation landscape. The program’s multidisciplinary approach allows graduates to apply business acumen to the unique challenges and opportunities within aviation, making them valuable assets to aviation enterprises.',
        eligibility:
          'Must have graduation degree with at least 50% marks in any discipline from a recognized college.',
        image: aviationMba,
        imageAlt: 'MBA in Aviation Management at Runax Institute',
      },
    ],
  },
  {
    slug: 'bba-course-in-kolkata',
    path: '/bba-course-in-kolkata/',
    cardTitle: 'BBA Course',
    cardSummary:
      'Develop essential business and management skills with RUNAX Institute’s career-focused BBA program. Gain practical knowledge for a successful business career.',
    cardImage: bbaIntro,
    heading: 'BBA Course in Kolkata',
    banner: hospitalBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: bbaIntro,
    introParagraphs: [
      'The BBA Course in Kolkata at RUNAX Institute is designed for aspiring business leaders who want a strong foundation in management, leadership, and entrepreneurship. Recognised as one of the best BBA colleges in Kolkata, RUNAX Institute offers a future-forward Bachelor of Business Administration (BBA) program that blends academic theory with real-world business applications.',
      'Our BBA degree focuses on strategic thinking, communication, marketing, finance, and human resource management. As one of the top BBA institutes in Kolkata, we also offer diverse BBA specialisations to help you tailor your education to your career goals. What makes RUNAX Institute truly stand out is our 100% job guarantee letter issued at the time of admission, ensuring career confidence from day one.',
      'We provide affordable BBA programs with an industry-integrated curriculum, interactive sessions, case studies, and workshops that prepare students for global business environments. Whether you’re looking for a business management course or seeking a BBA with placement, RUNAX Institute is the ideal choice among undergraduate business colleges in Kolkata. Take the first step toward your business career today!',
    ],
    qualifications: [
      {
        id: 'bachelor-in-business-administration',
        level: 'Undergraduate Degree',
        title: 'Bachelor’s in Business Administration (BBA)',
        description:
          'The Bachelor’s in Business Administration (BBA) at RUNAX Institute is a 3-year undergraduate program that equips students with skills in business strategy, operations, marketing, and leadership. It is perfect for students seeking a well-rounded business management course with practical exposure and career-ready skills.',
        eligibility: [
          'Passed 10+2 from any recognised board',
          'Minimum 50% aggregate marks',
          'Admission via direct selection or entrance (as applicable)',
        ],
        image: bbaCard,
        imageAlt: 'Bachelor’s in Business Administration (BBA) at Runax Institute',
      },
    ],
  },
  {
    slug: 'bca-course-in-kolkata',
    path: '/bca-course-in-kolkata/',
    cardTitle: 'BCA Course',
    cardSummary:
      'Build strong programming and IT skills with RUNAX Institute’s career-focused BCA program. Gain practical knowledge for a successful career in technology.',
    cardImage: bcaIntro,
    heading: 'BCA Course in Kolkata',
    banner: hospitalBanner,
    tagline: 'Diverse Courses, Limitless Possibilities.',
    subtagline: 'Discover Your Passion, Pursue Excellence.',
    introImage: bcaIntro,
    introParagraphs: [
      'Looking to build a successful career in IT and software development? The BCA Course in Kolkata at RUNAX Institute offers a perfect foundation. Recognised as one of the best BCA colleges in Kolkata, RUNAX delivers a comprehensive Bachelor of Computer Applications (BCA) program that combines academic excellence with practical industry exposure. This BCA degree program is designed for students who aspire to gain in-depth knowledge in programming, database management, networking, and modern software development practices.',
      'What sets RUNAX apart is its industry-relevant curriculum, experienced faculty, and state-of-the-art labs that foster hands-on learning. As one of the top BCA institutes in Kolkata, we offer personalised mentoring, internship opportunities, and skill-building workshops to ensure students are job-ready upon graduation. However, our 100% job guarantee letter, which is given at the time of admission and ensures career confidence right away, is what really sets RUNAX Institute apart.',
      'If you’re searching for a future-proof computer application course in Kolkata, RUNAX Institute is a gateway to global tech opportunities. Join one of the leading computer application colleges and take the first step toward becoming a professional software developer, system analyst, or IT consultant.',
    ],
    qualifications: [
      {
        id: 'bachelor-in-computer-applications',
        level: 'Undergraduate Degree',
        title: 'Bachelor’s in Computer Applications (BCA)',
        description:
          'The Bachelor’s in Computer Applications at RUNAX Institute is a 3-year undergraduate program aimed at equipping students with a strong foundation in computer science, programming languages, software engineering, and data structures. It is ideal for students who want to enter the IT industry with in-demand skills and practical knowledge.',
        eligibility: [
          'Passed 10+2 in any stream with Mathematics or Computer Science',
          'Minimum 50% aggregate marks (may vary by category)',
          'Entrance test or interview (as per institute guidelines)',
        ],
        image: bcaCard,
        imageAlt: 'Bachelor’s in Computer Applications (BCA) at Runax Institute',
      },
    ],
  },
];

export function getCourseBySlug(slug: string): CourseFamily {
  const found = courseFamilies.find(c => c.slug === slug);
  if (!found) throw new Error(`Unknown course slug: ${slug}`);
  return found;
}
