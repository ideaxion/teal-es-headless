import fs from 'fs';
import path from 'path';
import { dummyNewsList, dummyStyleList, dummyStaffList } from './lib/dummy-data';

const WP_API_URL = 'https://palegoldenrod-bear-138937.hostingersite.com/wp-json/wp/v2';
const WP_API_USERNAME = 'idea.axion@gmail.com';
const WP_API_PASSWORD = 'KOkr3L2rJht2UC8QXTqQdp2n';
const auth = Buffer.from(`${WP_API_USERNAME}:${WP_API_PASSWORD}`).toString('base64');
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Basic ${auth}`
};

async function createCategory(name: string, slug: string) {
  console.log(`Creating category ${name}...`);
  const res = await fetch(`${WP_API_URL}/categories`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ name, slug })
  });
  const data = await res.json();
  if (data.code === 'term_exists') {
    return data.data.term_id;
  }
  return data.id;
}

async function createPost(postType: string, payload: any) {
  console.log(`Creating ${postType}: ${payload.title}...`);
  const res = await fetch(`${WP_API_URL}/${postType}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    console.error(`Failed to create ${postType}:`, await res.text());
  } else {
    console.log(`Successfully created ${postType}.`);
  }
}

async function seed() {
  // Create standard categories
  const newsCatId = await createCategory('News', 'news');
  const blogCatId = await createCategory('Blog', 'blog');

  // Seed News and Blog
  for (const item of dummyNewsList) {
    await createPost('posts', {
      title: item.title,
      content: item.content,
      status: 'publish',
      date: new Date(item.publishedAt).toISOString(),
      categories: [item.category === 'news' ? newsCatId : blogCatId],
    });
  }

  // Seed Style
  for (const item of dummyStyleList) {
    await createPost('style', {
      title: item.id, // we don't have title, use ID for now
      content: item.description,
      status: 'publish',
      date: new Date(item.publishedAt).toISOString(),
      stylist: item.stylist,
      menu: item.menu
    });
  }

  // Seed Staff
  for (const item of dummyStaffList) {
    await createPost('staff', {
      title: item.name,
      content: item.message,
      status: 'publish',
      date: new Date(item.publishedAt).toISOString(),
      position: item.position
    });
  }

  console.log('Seeding complete!');
}

seed().catch(console.error);
