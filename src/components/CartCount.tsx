'use client';

import { useAppSelector } from '@/store/hooks';
import ClientOnly from './ClientOnly';

export default function CartCount() {
  const totalItems = useAppSelector((state) => state.cart.totalItems);

  return (
    <ClientOnly>
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </ClientOnly>
  );
}

