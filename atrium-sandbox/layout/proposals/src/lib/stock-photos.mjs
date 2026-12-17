// Stock photos from the WordPress site, and branded teasers built on them. iSAQB does not want them in the relaunch, so the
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

// Branded teasers (blog, news, curriculum announcements) built around a stock picture or a
// generated photo-like image. Dropped on request of 2026-12-09. Teasers that show only real
// people (curator and conference interviews), conference key visuals and drawn infographics stay.
const BRANDED_WITH_STOCK = [
  '2025-04-iSAQB-Blog-DDoS-WP-v1', // lock on circuitry
  '2026-03-iSAQB-blog-article-wilde-frotscher-sippach', // "API" technology picture
  '2026-04-iSAQB-blog-article-Agile-Toth', // gears
  '2026-04-iSAQB-blog-article-Lilienthal', // hand with tech icons
  '2026-04-iSAQB-web-event-community', // stacked hands around the logo
  '2026-10-Gemeinsam-fur-Softwarearchitektur-Meetups', // stacked hands around the logo
  '2026-05-iSAQB-Blog-ITech-SOFT4AI-3', // generated scales and anchor
  '2026-08-iSAQB_REQ4ARC_Curriculum_Update', // cards on a desk
  '2026-09-ChatGPT-Image', // generated photo of a workshop
  '2026-09-featured_en-16', // laptop
  '2026-09-featured_en-17', // hands on a keyboard
  '2026-09-featured_en-2', // lock on circuitry
  '2026-09-featured_en-3', // laptop with CO2 icons
  '2026-09-iSAQB-blog-architectural-patterns-production-ai', // stock 3D layers
  '2026-10-iSAQB-Generative-AI', // woman with headset
  '2026-11-iSAQB-Blog-Cosmo-Interview', // sticky notes on a wall
  '2026-09-SAG-2026-EB-NL-Header', // Software Architecture Gathering banner, photo of the Berlin TV tower
];

/** true if the image URL is a stock photo */
export const isStockPhoto = (src) =>
  typeof src === 'string' && (STOCK.some((re) => re.test(src)) || BRANDED_WITH_STOCK.some((name) => src.includes(name)));
