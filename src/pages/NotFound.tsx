import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-[120px] font-bold text-[#B87333] leading-none mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          404
        </h1>
        <h2 className="text-2xl font-bold text-[#F5F5F7] mb-4">Page Not Found</h2>
        <p className="text-[#8E8E93] mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
