import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface InfiniteScrollContainerProps {
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  children: React.ReactNode;
  threshold?: number;
}

export const InfiniteScrollContainer = ({ 
  loading, 
  hasMore, 
  onLoadMore, 
  children,
  threshold = 100 
}: InfiniteScrollContainerProps) => {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasMore && !loading) {
          onLoadMore();
        }
      },
      {
        rootMargin: `${threshold}px`,
        threshold: 0.1
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.unobserve(sentinel);
    };
  }, [hasMore, loading, onLoadMore, threshold]);

  return (
    <div>
      {children}
      
      {/* Loading indicator */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="ml-2 text-sm text-muted-foreground">Loading more stocks...</span>
        </div>
      )}

      {/* End of results indicator */}
      {!hasMore && !loading && (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">You've reached the end of the list</p>
        </div>
      )}

      {/* Intersection observer sentinel */}
      <div ref={sentinelRef} className="h-1" />
    </div>
  );
};