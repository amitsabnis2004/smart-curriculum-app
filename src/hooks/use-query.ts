// Wrapper for TanStack Query's useQuery
// This will be implemented once TanStack Query is added to the project

export function useQuery(key: any[], fetcher: () => Promise<any>, options?: any) {
  // TODO: Implement with TanStack Query once it's installed
  // For now, return a placeholder structure
  return {
    data: null,
    isLoading: false,
    error: null,
    refetch: () => {},
  };
}