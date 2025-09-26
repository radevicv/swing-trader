'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Automatski preusmeri na login stranicu
    router.push('/login');
  }, [router]);

  return null;
}
