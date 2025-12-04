import ShoppingCart from '@/components/shopping-cart';
import { Toaster } from '@/components/ui/sonner';

export default function Home() {
  return (
    <main>
      <ShoppingCart />
      <Toaster richColors position="top-right" />
    </main>
  );
}
