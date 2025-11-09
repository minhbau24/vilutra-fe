import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { searchByImage, searchByText, getJob, getJobs, deleteJob } from '../api/search';
import type { ImageSearchRequest, TextSearchRequest, JobFilters } from '../types';

// Query keys
export const jobKeys = {
    all: ['jobs'] as const,
    lists: () => [...jobKeys.all, 'list'] as const,
    list: (page: number, size: number, filters?: JobFilters) =>
        [...jobKeys.lists(), { page, size, filters }] as const,
    details: () => [...jobKeys.all, 'detail'] as const,
    detail: (id: string) => [...jobKeys.details(), id] as const,
};

/**
 * Hook to search by image
 */
export function useImageSearch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: ImageSearchRequest) => searchByImage(request),
        onSuccess: () => {
            // Invalidate jobs list to refetch
            queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
        },
    });
}

/**
 * Hook to search by text
 */
export function useTextSearch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: TextSearchRequest) => searchByText(request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
        },
    });
}

/**
 * Hook to get single job with optional polling
 */
export function useJob(jobId: string, polling: boolean = false) {
    return useQuery({
        queryKey: jobKeys.detail(jobId),
        queryFn: () => getJob(jobId),
        enabled: !!jobId,
        refetchInterval: polling ? 2000 : false,
        refetchIntervalInBackground: false,
    });
}

/**
 * Hook to get jobs list
 */
export function useJobs(page: number = 0, size: number = 10, filters?: JobFilters) {
    return useQuery({
        queryKey: jobKeys.list(page, size, filters),
        queryFn: () => getJobs(page, size, filters),
    });
}

/**
 * Hook to delete job
 */
export function useDeleteJob() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (jobId: string) => deleteJob(jobId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
        },
    });
}
