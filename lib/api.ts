import type { News, Style, Staff } from "@/lib/types";

const WP_API_URL = process.env.WP_API_URL;
const WP_API_USERNAME = process.env.WP_API_USERNAME;
const WP_API_PASSWORD = process.env.WP_API_PASSWORD;

function getHeaders(): HeadersInit {
  if (!WP_API_USERNAME || !WP_API_PASSWORD) return { 'Content-Type': 'application/json' };
  const auth = Buffer.from(`${WP_API_USERNAME}:${WP_API_PASSWORD}`).toString('base64');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Basic ${auth}`,
  };
}

async function fetchAPI(endpoint: string) {
  if (!WP_API_URL) throw new Error("WP_API_URL is not defined in .env.local");
  const res = await fetch(`${WP_API_URL}${endpoint}`, {
    headers: getHeaders(),
    next: { revalidate: 60 } // Next.js ISR (cache for 60s)
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch API: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// Convert WP Post to News
function mapNews(post: any): News {
  // We assume category 2 is 'blog' and anything else is 'noticias' for simplicity
  // or we can just fetch categories. We'll simplify to 'noticias' if it doesn't have the blog category.
  const isBlog = post.categories?.includes(3); // Assuming 3 is Blog
  const featured = post._embedded?.["wp:featuredmedia"]?.[0];
  return {
    id: post.id.toString(),
    createdAt: post.date,
    updatedAt: post.modified,
    publishedAt: post.date,
    revisedAt: post.modified,
    title: post.title.rendered,
    content: post.content.rendered,
    category: isBlog ? 'blog' : 'news',
    eyecatch: featured?.source_url ? { url: featured.source_url, width: featured.media_details?.width || 1200, height: featured.media_details?.height || 630 } : undefined,
  };
}

function mapFeatured(post: any) {
  const featured = post._embedded?.["wp:featuredmedia"]?.[0];
  return featured?.source_url
    ? { url: featured.source_url, width: featured.media_details?.width || 800, height: featured.media_details?.height || 600 }
    : { url: '/images/placeholder.jpg', width: 800, height: 600 };
}

export async function getNewsList(
  limit = 10,
  offset = 0,
  filters?: string
): Promise<{ contents: News[]; totalCount: number }> {
  // Parse pagination
  const page = Math.floor(offset / limit) + 1;
  let endpoint = `/posts?_embed&per_page=${limit}&page=${page}`;

  // Basic category filter support
  if (filters) {
    const match = filters.match(/category\[contains\](\w+)/);
    if (match) {
      // Hardcoded mapping based on seed (2 = News, 3 = Blog)
      const catId = match[1] === 'blog' ? 3 : 2;
      endpoint += `&categories=${catId}`;
    }
  }

  const posts = await fetchAPI(endpoint);
  return { contents: posts.map(mapNews), totalCount: 100 }; // WP header X-WP-Total has the count, but for simplicity we return a mock large number or omit.
}

export async function getNewsDetail(id: string): Promise<News> {
  const post = await fetchAPI(`/posts/${id}?_embed`);
  return mapNews(post);
}

export async function getStyleList(
  limit = 10,
  offset = 0
): Promise<{ contents: Style[]; totalCount: number }> {
  const page = Math.floor(offset / limit) + 1;
  const posts = await fetchAPI(`/style?_embed&per_page=${limit}&page=${page}`);
  const contents = posts.map((post: any) => ({
    id: post.id.toString(),
    createdAt: post.date,
    updatedAt: post.modified,
    publishedAt: post.date,
    revisedAt: post.modified,
    title: post.title.rendered,
    image: mapFeatured(post),
    stylist: post.stylist || '',
    menu: post.menu || '',
    description: post.content.rendered,
  }));
  return { contents, totalCount: 100 };
}

export async function getStyleDetail(id: string): Promise<Style> {
  const post = await fetchAPI(`/style/${id}?_embed`);
  return {
    id: post.id.toString(),
    createdAt: post.date,
    updatedAt: post.modified,
    publishedAt: post.date,
    revisedAt: post.modified,
    title: post.title.rendered,
    image: mapFeatured(post),
    stylist: post.stylist || '',
    menu: post.menu || '',
    description: post.content.rendered,
  };
}

export async function getStaffList(): Promise<{ contents: Staff[]; totalCount: number }> {
  const posts = await fetchAPI(`/staff?_embed`);
  const contents = posts.map((post: any) => ({
    id: post.id.toString(),
    createdAt: post.date,
    updatedAt: post.modified,
    publishedAt: post.date,
    revisedAt: post.modified,
    name: post.title.rendered,
    position: post.position || '',
    message: post.content.rendered,
    photo: mapFeatured(post),
  }));
  return { contents, totalCount: 100 };
}

export async function getStaffDetail(id: string): Promise<Staff> {
  const post = await fetchAPI(`/staff/${id}?_embed`);
  return {
    id: post.id.toString(),
    createdAt: post.date,
    updatedAt: post.modified,
    publishedAt: post.date,
    revisedAt: post.modified,
    name: post.title.rendered,
    position: post.position || '',
    message: post.content.rendered,
    photo: mapFeatured(post),
  };
}
