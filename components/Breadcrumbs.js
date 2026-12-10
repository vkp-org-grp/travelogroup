// Breadcrumb trail for a detail page, rendered by PageHero.
export function getBreadcrumb(section, sectionHref, title) {
  return [['Home', '/'], [section, sectionHref], [title]];
}
