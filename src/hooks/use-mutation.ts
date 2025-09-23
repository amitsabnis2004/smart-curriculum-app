// Wrapper for data mutation operations (POST, PUT, DELETE)
// This will be implemented once TanStack Query is added to the project

export function useMutation(mutationFn: (variables: any) => Promise<any>, options?: any) {
  // TODO: Implement with TanStack Query once it's installed
  // For now, return a placeholder structure
  return {
    mutate: (variables: any) => {},
    mutateAsync: (variables: any) => Promise.resolve(),
    isLoading: false,
    error: null,
    data: null,
    reset: () => {},
  };
}