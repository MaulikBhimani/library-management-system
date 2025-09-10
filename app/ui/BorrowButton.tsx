'use client';

import { useState } from 'react';

interface BorrowButtonProps {
  bookId: number;
  availableCopies: number;
  variant?: 'small' | 'large';
}

export default function BorrowButton({ bookId, availableCopies, variant = 'small' }: BorrowButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleBorrow = async () => {
    // Check authentication first
    try {
      const authResponse = await fetch('/api/me');
      const authData = await authResponse.json();
      
      if (!authData.user) {
        window.location.href = '/login';
        return;
      }
    } catch {
      window.location.href = '/login';
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/borrow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      });

      if (response.ok) {
        alert('Book borrowed successfully!');
        window.location.reload();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to borrow book');
      }
    } catch (error) {
      alert('Failed to borrow book');
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = variant === 'large' 
    ? 'btn btn-warning btn-lg px-4'
    : 'px-3 py-1 border text-sm rounded hover:bg-gray-50';

  const disabledClasses = variant === 'large'
    ? 'btn btn-outline-secondary'
    : 'px-3 py-1 bg-gray-300 text-sm rounded cursor-not-allowed';

  if (availableCopies === 0) {
    return (
      <button disabled className={disabledClasses}>
        {variant === 'large' ? '📋 Reserve (Not Available)' : 'Not Available'}
      </button>
    );
  }

  return (
    <button
      onClick={handleBorrow}
      disabled={isLoading}
      className={`${baseClasses} disabled:opacity-50`}
    >
      {isLoading 
        ? 'Borrowing...' 
        : variant === 'large' 
          ? '🛒 Borrow Now' 
          : 'Borrow'
      }
    </button>
  );
}
