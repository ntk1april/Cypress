import Link from 'next/link';

export default function About() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>About Page</h1>
      <p>This is a demo application for testing with Cypress.</p>
      <Link href="/" style={{ color: '#0070f3' }}>
        Back to Home
      </Link>
    </main>
  );
}