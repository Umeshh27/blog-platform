import Link from 'next/link';
import { format } from 'date-fns';
import { PostMetadata } from '@/lib/posts';

export default function PostCard({ post }: { post: PostMetadata }) {
  return (
    <div
      className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900 border-gray-200 dark:border-gray-800"
      data-testid={`post-card-${post.id}`}
    >
      <h2 className="text-2xl font-bold mb-2">
        <Link href={`/posts/${post.id}`} className="hover:text-blue-600 dark:hover:text-blue-400">
          {post.title}
        </Link>
      </h2>
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        <time dateTime={post.date}>{format(new Date(post.date), 'LLLL d, yyyy')}</time>
        {post.author && <span className="ml-2">by {post.author}</span>}
      </div>
      <p className="text-gray-700 dark:text-gray-300 mb-4">{post.excerpt}</p>
      <Link
        href={`/posts/${post.id}`}
        className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
        data-testid={`read-more-${post.id}`}
      >
        Read More
      </Link>
    </div>
  );
}
