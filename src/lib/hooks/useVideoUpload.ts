import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { uploadVideo } from '../api/upload';
import type { VideoUploadRequest, VideoProcessingJob } from '../types';

/**
 * Hook to upload video
 */
export function useVideoUpload(
    options?: Omit<UseMutationOptions<VideoProcessingJob, Error, VideoUploadRequest>, 'mutationFn'>
) {
    return useMutation({
        mutationFn: (request: VideoUploadRequest) => uploadVideo(request),
        ...options,
    });
}
