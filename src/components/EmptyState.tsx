import { LuPackageOpen as PackageOpen } from '@/components/ui/icons';

interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = 'No products found' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
      <PackageOpen className="h-16 w-16 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold mb-2">No Products</h3>
      <p className="text-muted-foreground max-w-sm">{message}</p>
    </div>
  );
}
