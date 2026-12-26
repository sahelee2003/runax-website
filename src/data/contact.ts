import type { ImageMetadata } from 'astro';
import banner from '@/assets/contact/banner.webp';
import { site } from './site';

interface ContactPage {
  heading: string;
  tagline: string;
  subtagline: string;
  banner: ImageMetadata;
  map: string;
}

const contact: ContactPage = {
  banner,
  heading: 'Contact Us',
  tagline: 'Transforming Dreams into Achievements',
  subtagline: 'Connect Us to Begin Extraordinary Journey!',
  map: site.mapEmbed,
};

export default contact;
