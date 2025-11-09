import { backendClient } from './client';
import type {
    ImageSearchRequest,
    TextSearchRequest,
    JobEntity,
    PaginatedResponse,
    JobFilters
} from '../types';

/**
 * Search by image - Real API
 */
export async function searchByImage(request: ImageSearchRequest): Promise<JobEntity> {
    const formData = new FormData();
    formData.append('image', request.file);

    const requestData = {
        timestamp: request.timestamp,
        duration_seconds: request.durationSeconds,  // snake_case for backend
        is_continue_search: request.isContinueSearch || false,  // snake_case for backend
    };

    // Create Blob with application/json Content-Type
    const requestBlob = new Blob([JSON.stringify(requestData)], {
        type: 'application/json'
    });
    formData.append('request', requestBlob);

    // Delete Content-Type to let browser set it automatically with boundary
    const response = await backendClient.post<{
        job_id?: string;
        jobId?: string;
        type: string;
        status: string;
        image_url?: string;
        imageUrl?: string;
    }>('/queries/images', formData, {
        headers: {
            'Content-Type': undefined as any, // Remove default application/json
        },
    });

    // Map QueryUploadResponse to JobEntity (handle both snake_case and camelCase)
    return {
        jobId: response.data.job_id || response.data.jobId || '',
        type: response.data.type as any,
        status: response.data.status as any,
        imageUrl: response.data.image_url || response.data.imageUrl,
        timestamp: request.timestamp,
        durationSeconds: request.durationSeconds,
        isContinueSearch: request.isContinueSearch,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

/**
 * Search by text - Real API
 */
export async function searchByText(request: TextSearchRequest): Promise<JobEntity> {
    const response = await backendClient.post<{
        job_id?: string;
        jobId?: string;
        type: string;
        status: string;
        text_value?: string;
        textValue?: string;
    }>('/queries/text', {
        text: request.text,
        timestamp: request.timestamp,
        duration_seconds: request.durationSeconds,  // snake_case for backend
        is_continue_search: request.isContinueSearch || false,  // snake_case for backend
    });

    console.log('🔍 Text search API response:', response.data);

    // Map QueryUploadResponse to JobEntity (handle both snake_case and camelCase)
    return {
        jobId: response.data.job_id || response.data.jobId || '',
        type: response.data.type as any,
        status: response.data.status as any,
        textValue: response.data.text_value || response.data.textValue,
        timestamp: request.timestamp,
        durationSeconds: request.durationSeconds,
        isContinueSearch: request.isContinueSearch,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

/**
 * Get job by ID - Real API
 */
export async function getJob(jobId: string): Promise<JobEntity> {
    const response = await backendClient.get<{ data: any }>(`/queries/${jobId}`);
    const rawData = response.data.data;

    // Transform snake_case to camelCase
    return {
        jobId: rawData.jobId || rawData.job_id,
        type: rawData.type,
        status: rawData.status,
        imageUrl: rawData.imageUrl || rawData.image_url,
        textValue: rawData.textValue || rawData.text_value,
        timestamp: rawData.timestamp,
        durationSeconds: rawData.durationSeconds || rawData.duration_seconds,
        isContinueSearch: rawData.isContinueSearch || rawData.is_continue_search,
        createdAt: rawData.createdAt || rawData.created_at,
        updatedAt: rawData.updatedAt || rawData.updated_at,
        errorMessage: rawData.errorMessage || rawData.error_message,
        // Transform frames array
        frames: rawData.frames?.map((frame: any) => ({
            id: frame.id,
            imageUrl: frame.imageUrl || frame.image_url,
            frameTime: frame.frameTime || frame.frame_time || '0',
            similarity: frame.similarity
        }))
    };
}

/**
 * Get all jobs with pagination and filters - Real API
 */
export async function getJobs(
    page: number = 0,
    size: number = 10,
    filters?: JobFilters
): Promise<PaginatedResponse<JobEntity>> {
    const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
    });

    if (filters?.status) {
        params.append('status', filters.status);
    }
    if (filters?.type) {
        params.append('type', filters.type);
    }

    const response = await backendClient.get<{ data: any }>(`/queries?${params}`);
    const rawData = response.data.data;

    // Transform each job from snake_case to camelCase
    const transformedJobs = rawData.content.map((job: any) => ({
        jobId: job.jobId || job.job_id,
        type: job.type,
        status: job.status,
        imageUrl: job.imageUrl || job.image_url,
        textValue: job.textValue || job.text_value,
        timestamp: job.timestamp,
        durationSeconds: job.durationSeconds || job.duration_seconds,
        isContinueSearch: job.isContinueSearch || job.is_continue_search,
        createdAt: job.createdAt || job.created_at,
        updatedAt: job.updatedAt || job.updated_at,
        errorMessage: job.errorMessage || job.error_message,
        frames: job.frames?.map((frame: any) => ({
            id: frame.id,
            imageUrl: frame.imageUrl || frame.image_url,
            frameTime: frame.frameTime || frame.frame_time || '0',
            similarity: frame.similarity
        }))
    }));

    return {
        data: transformedJobs,
        page: rawData.number,
        size: rawData.size,
        totalPages: rawData.totalPages || rawData.total_pages,
        totalElements: rawData.totalElements || rawData.total_elements,
    };
}

/**
 * Delete job - Real API
 */
export async function deleteJob(jobId: string): Promise<void> {
    await backendClient.delete(`/queries/${jobId}`);
}
