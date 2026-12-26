import banner from '@/assets/about/overview/banner.webp';
import { site } from '@/data/site';

const privacy = {
  heading: 'Privacy Policy',
  banner,
  intro:
    'Thank you for choosing Runax Institute. This Privacy Policy outlines how we collect, use, and safeguard your information. By using our website or services, you agree to the terms of this Privacy Policy.',
  sections: [
    {
      title: 'Information We Collect',
      items: [
        {
          lead: 'Personal Information:',
          body: 'We may collect personal information voluntarily provided by you, including your name, email address, phone number, and postal address when you:',
          points: [
            'Register for our courses or programs.',
            'Subscribe to our newsletter or updates.',
            'Contact us through our website or other communication channels.',
            'Apply for employment or other opportunities with Runax Institute.',
          ],
        },
        {
          lead: 'Usage Information:',
          body: 'We collect information about your website usage, including:',
          points: [
            'Log data: This includes information such as your IP address, browser type, and operating system.',
            'Cookies and similar tracking technologies: We use cookies to enhance your website experience and for analytics purposes. You can manage cookie preferences through your browser settings.',
          ],
        },
      ],
    },
    {
      title: 'How We Use Your Information',
      body: 'We may use the collected information for various purposes, including:',
      points: [
        'Providing and improving our services, including course registration and communication.',
        'Sending updates, newsletters, and promotional materials.',
        'Responding to your inquiries and providing customer support.',
        'Analyzing and improving our website’s performance and functionality.',
        'Complying with legal obligations.',
      ],
    },
    {
      title: 'Data Security',
      body: 'We take reasonable measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. However, please be aware that no data transmission over the Internet or method of electronic storage is completely secure.',
    },
    {
      title: 'Disclosure of Your Information',
      body: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:',
      points: [
        'To trusted third-party service providers who assist us in operating our website or conducting our business.',
        'To comply with legal obligations or protect our rights, privacy, safety, or property.',
        'In the event of a merger, acquisition, or sale of all or a portion of our assets.',
      ],
    },
    {
      title: 'Your Choices',
      body: 'You have the following choices regarding your personal information:',
      points: [
        'Access, update, or delete your personal information by contacting us.',
        'Opt out of receiving promotional emails by following the unsubscribe instructions provided in the email.',
        'Disable cookies through your browser settings.',
      ],
    },
    {
      title: 'Changes to this Privacy Policy',
      body: 'We may update this Privacy Policy to reflect changes in our practices or for operational, legal, or regulatory reasons. Any updates will be posted on this page, and the revised policy will be effective as of the date of posting.',
    },
    {
      title: 'Contact Us',
      body: `If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:`,
      contact: {
        address: `${site.campusName}, ${site.address}`,
        phones: [
          { label: site.phone, href: site.phoneHref },
          { label: site.alternatePhone, href: site.alternatePhoneHref },
        ],
        email: site.email,
      },
    },
  ],
};

export default privacy;
