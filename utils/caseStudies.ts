/**
 * Case studies that are ready to show. A case study is only published once it
 * has real imagery. Unpublished ones are hidden from every list and are not
 * built as pages (their content stays in app/past-work/[id]/page.tsx).
 *
 * To publish one, add its id here.
 */
export const PUBLISHED_CASE_STUDIES = [
  // 'in-house-ai-products', // hidden for now
  'ecommerce-redesign',
  // 'best-buy-b2b-growth', // add back once it has images
]

export const isPublished = (id: string) => PUBLISHED_CASE_STUDIES.includes(id)
