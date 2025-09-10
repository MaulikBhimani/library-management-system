'use client';

import { useState } from 'react';

interface ReturnButtonProps {
  borrowId: number;
}

export default function ReturnButton({ borrowId }: ReturnButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleReturn = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/return', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ borrowId }),
      });

      if (response.ok) {
        alert('Book returned successfully!');
        window.location.reload();
      } else {
        alert('Failed to return book');
      }
    } catch (error) {
      alert('Error returning book');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleReturn}
      disabled={isLoading}
      className="btn btn-sm btn-success"
    >
      {isLoading ? 'Returning...' : '↩️ Return'}
    </button>
  );
}
