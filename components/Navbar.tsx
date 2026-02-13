import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:underline">
          My Blog
        </Link>
        <div className="flex gap-4 items-center">
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
