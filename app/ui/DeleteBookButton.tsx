'use client';

import { useState } from 'react';

interface DeleteBookButtonProps {
  bookId: number;
}

export default function DeleteBookButton({ bookId }: DeleteBookButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/delete-book', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      });

      if (response.ok) {
        alert('Book deleted successfully!');
        window.location.reload();
      } else {
        alert('Failed to delete book');
      }
    } catch (error) {
      alert('Error deleting book');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isLoading}
      className="btn btn-outline-danger"
      title="Delete"
    >
      {isLoading ? '⏳' : '🗑️'}
    </button>
  );
}
