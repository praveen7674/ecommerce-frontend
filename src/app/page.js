import Link from 'next/link';
import { Button } from '@/shared/components/ui/button';
import { ROUTES } from '@/shared/constants/routes';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Ecommerce Frontend Platform
        </h1>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href={ROUTES.products}>Browse Products</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={ROUTES.login}>Sign In</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
