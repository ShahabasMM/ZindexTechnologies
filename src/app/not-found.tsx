import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-[#80FB7F]">404</p>
      <h1 className="mt-4 font-mono text-3xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 text-[#F5F5F5]/70">The page you requested is unavailable.</p>
      <Link href="/" className="mt-8 font-mono text-sm text-[#80FB7F] hover:underline">Return to Zindex Technologies</Link>
    </section>
  );
}
