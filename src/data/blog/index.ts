export { default as articles } from './posts';
export { default as listing } from './listing';
export type { BlogListing, Post } from './types';

export const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric',
});
