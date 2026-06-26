import Link from 'next/link';
import Counter from '../components/Counter';
import TodoList from '../components/TodoList';

export default function Home() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Next.js + Cypress Testing</h1>
      <p>Welcome to the Cypress testing demo with Next.js</p>
      
      <nav style={{ margin: '2rem 0' }}>
        <Link href="/about" style={{ color: '#0070f3', marginRight: '1rem' }}>
          About Page
        </Link>
      </nav>

      <section style={{ marginTop: '2rem' }}>
        <h2>Counter Component</h2>
        <Counter />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Todo List</h2>
        <TodoList />
      </section>
    </main>
  );
}