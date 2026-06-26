'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <p data-testid="count-display">Count: {count}</p>
      <button
        data-testid="increment-btn"
        onClick={() => setCount(count + 1)}
        style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
      >
        Increment
      </button>
      <button
        data-testid="decrement-btn"
        onClick={() => setCount(count - 1)}
        style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
      >
        Decrement
      </button>
      <button
        data-testid="reset-btn"
        onClick={() => setCount(0)}
        style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
      >
        Reset
      </button>
    </div>
  );
}