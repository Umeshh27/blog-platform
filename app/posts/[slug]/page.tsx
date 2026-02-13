import { getPostData, getAllPostIds } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.map((path) => ({
    slug: path.params.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const postData = await getPostData(slug);
    return {
      title: postData.title,
      description: postData.excerpt,
      openGraph: {
        title: postData.title,
        description: postData.excerpt,
        type: 'article',
      },
      twitter: {
        card: 'summary_large_image',
      },
    };
  } catch (e) {
    return {
      title: 'Post Not Found',
    };
  }
}

const components = {
  img: (props: any) => (
    <span data-testid="optimized-image">
      <Image
        {...props}
        width={800}
        height={400}
        style={{ width: '100%', height: 'auto' }}
        alt={props.alt || 'Blog Image'}
      />
    </span>
  ),
  h1: (props: any) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />,
  p: (props: any) => <p className="mb-4 leading-relaxed" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside mb-4" {...props} />,
  li: (props: any) => <li className="mb-1" {...props} />,
  pre: (props: any) => (
    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto mb-4" data-testid="code-block" {...props} />
  ),
  code: (props: any) => <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded font-mono text-sm" {...props} />,
};

export default async function Post({ params }: Props) {
  const { slug } = await params;
  let postData;
  try {
    postData = await getPostData(slug);
  } catch (error) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto" data-testid="blog-post">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold mb-4" data-testid="post-title">
          {postData.title}
        </h1>
        <div className="text-gray-500 dark:text-gray-400 flex justify-center gap-4">
          <time dateTime={postData.date}>{postData.date}</time>
          <span data-testid="reading-time">{postData.readingTime}</span>
        </div>
      </header>
      <div className="prose dark:prose-invert max-w-none" data-testid="post-content">
        <MDXRemote source={postData.content} components={components} />
      </div>
    </article>
  );
}
