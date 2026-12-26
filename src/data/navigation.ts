export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };
export type NavItem = { label: string; href?: string; groups?: NavGroup[] };

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  {
    label: 'Courses',
    href: '/courses/',
    groups: [
      {
        label: 'All Courses',
        links: [
          { label: 'Overview — All Courses', href: '/courses/' },
          { label: 'Hotel Management', href: '/hotel-management-course-kolkata/' },
          { label: 'Hospitality Management', href: '/hospitality-management-course-kolkata/' },
          { label: 'Hospital Management', href: '/hospital-management-course-kolkata/' },
          { label: 'Culinary Management', href: '/culinary-management-course-kolkata/' },
          { label: 'Aviation Management', href: '/aviation-management-course-kolkata/' },
          { label: 'BBA Course in Kolkata', href: '/bba-course-in-kolkata/' },
          { label: 'BCA Course in Kolkata', href: '/bca-course-in-kolkata/' },
        ],
      },
    ],
  },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact Us', href: '/contact-us/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Apply online', href: '/admissions/apply-online/' },
];
