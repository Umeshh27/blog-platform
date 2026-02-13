import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default async function Home() {
  const allPostsData = getSortedPostsData();
  const recentPosts = allPostsData.slice(0, 5); // Show top 5 recent posts

  return (
    <div className="space-y-8">
      <section className="text-center py-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Welcome to My Tech Blog
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Exploring web development, Docker, and Next.js.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
        <div className="grid gap-6" data-testid="post-list">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
          >
            View All Posts
          </Link>
        </div>
      </section>
    </div>
  );
}
