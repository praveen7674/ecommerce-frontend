import { Skeleton } from '@/shared/components/ui/skeleton';

export default function LoginLoading() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <Skeleton className="h-80 w-full max-w-md" />
    </div>
  );
}
