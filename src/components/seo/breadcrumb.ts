export function breadcrumbSchema(crumbs: { label: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ label, url }, i) => ({
      '@type': 'ListItem', position: i + 1, name: label, item: url,
    })),
  };
}
