import { croppingClient } from './client';
import type { VideoUploadRequest, VideoProcessingJob } from '../types';

/**
 * Upload video to cropping service - Real API
 */
export async function uploadVideo(request: VideoUploadRequest): Promise<VideoProcessingJob> {
    const response = await croppingClient.post<{ job_id: string; status: string }>('/process-video', {
        video_url: request.videoUrl,
        metadata: {
            video_id: request.metadata.videoId,
            camera_id: request.metadata.cameraId,
            timestamp_start: request.metadata.timestampStart,
        }
    });

    return {
        jobId: response.data.job_id,
        status: response.data.status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

/**
 * Get video processing job status - Real API
 */
export async function getVideoJobStatus(jobId: string): Promise<VideoProcessingJob> {
    const response = await croppingClient.get<{
        job_id: string;
        status: string;
        created_at: string;
        updated_at: string;
        timeout: boolean;
    }>(`/job-status/${jobId}`);

    return {
        jobId: response.data.job_id,
        status: response.data.status,
        createdAt: response.data.created_at,
        updatedAt: response.data.updated_at,
        timeout: response.data.timeout,
    };
}
