// Stock photos from the WordPress site. iSAQB does not want them in the relaunch, so the
// Markdown pipeline removes them from every page (rehype-site-links.mjs). Branded graphics
// (blog and interview teasers, diagrams, CPSA marks) and real photos of iSAQB people and
// events stay: 2025-02-box_thumb_3 (members), 2026-04-iSAQB-web-event-*, 2026-04-Jax_2016_Stand.
const STOCK = [
  /istock/i, // iStock, istockphoto
  /unsplash/i,
  /pexels|library-high-angle-photro/i, // Pexels photo 159775
  /shutterstock|adobestock|gettyimages/i,
  /-pages-bg\d/i, // page background photos (people at desks, campus)
  /-pages-exams\d/i, // portrait photos on the exam pages
  /2025-04-news-hero/i, // newspaper reader
  /2025-02-box_thumb_2/i, // stacked hands
];

/** true if the image URL is a stock photo */
export const isStockPhoto = (src) => typeof src === 'string' && STOCK.some((re) => re.test(src));
