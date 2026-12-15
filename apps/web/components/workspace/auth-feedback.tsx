'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Toaster, toast } from 'sonner';
import { consumeAuthFeedback } from '@/lib/product/auth-feedback';

export function AuthFeedback() {
  const pathname = usePathname();
  useEffect(() => {
    const message = consumeAuthFeedback();
    if (message) toast.success(message, { id: 'auth-feedback' });
  }, [pathname]);

  return <Toaster position="top-right" richColors closeButton duration={5000} />;
}
