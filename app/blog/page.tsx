import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | My Tech Blog',
  description: 'Read all our latest articles on web development.',
};

const POSTS_PER_PAGE = 10;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const allPostsData = getSortedPostsData();
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const totalPosts = allPostsData.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = allPostsData.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Blog Posts</h1>
      <div className="grid gap-6 mb-8" data-testid="post-list">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-4" data-testid="pagination">
          {currentPage > 1 && (
            <Link
              href={`/blog?page=${currentPage - 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              data-testid="pagination-prev"
            >
              Previous
            </Link>
          )}
          
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages && (
            <Link
              href={`/blog?page=${currentPage + 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              data-testid="pagination-next"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
