import RSS from 'rss';
import { getSortedPostsData } from '@/lib/posts';

export const dynamic = 'force-static';

export async function GET() {
  const posts = getSortedPostsData();
  const siteUrl = process.env.BASE_URL || 'http://localhost:3000';

  const feed = new RSS({
    title: 'My Tech Blog',
    description: 'Exploring web development, Docker, and Next.js.',
    site_url: siteUrl,
    feed_url: `${siteUrl}/rss.xml`,
    language: 'en',
    pubDate: new Date(),
    copyright: `All rights reserved ${new Date().getFullYear()}, My Tech Blog`,
  });

  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.excerpt || '',
      url: `${siteUrl}/posts/${post.id}`,
      date: post.date,
      author: post.author,
    });
  });

  return new Response(feed.xml({ indent: true }), {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
