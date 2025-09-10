'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ProtectedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function ProtectedLink({ href, children, className }: ProtectedLinkProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/me');
      const data = await response.json();
      setIsLoggedIn(!!data.user);
    } catch {
      setIsLoggedIn(false);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isLoggedIn === false) {
      e.preventDefault();
      router.push('/login');
    }
  };

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
