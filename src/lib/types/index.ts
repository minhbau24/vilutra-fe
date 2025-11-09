// Job status types
export type JobStatus =
    | 'PENDING'
    | 'PROCESSING'
    | 'AWAITING_EMBEDDING'
    | 'SEARCHING'
    | 'COMPLETED'
    | 'FAILED';

export type JobType = 'image' | 'text' | 'video';

// Frame/Result types
export interface Frame {
    id: string;
    imageUrl: string;
    frameTime: string;
    similarity?: number;
}

// Job entity
export interface JobEntity {
    jobId: string;
    type: JobType;
    status: JobStatus;
    imageUrl?: string;
    textValue?: string;
    timestamp: string;
    durationSeconds: number;
    isContinueSearch?: boolean;
    createdAt: string;
    updatedAt: string;
    errorMessage?: string;
    frames?: Frame[];
}

// Video upload metadata
export interface VideoMetadata {
    videoId: string;
    cameraId: string;
    timestampStart?: string;
}

// Video processing job (from cropping service)
export interface VideoProcessingJob {
    jobId: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    timeout?: boolean;
}

// Search request types
export interface ImageSearchRequest {
    file: File;
    timestamp: string;
    durationSeconds: number;
    isContinueSearch?: boolean;
}

export interface TextSearchRequest {
    text: string;
    timestamp: string;
    durationSeconds: number;
    isContinueSearch?: boolean;
}

export interface VideoUploadRequest {
    videoUrl: string;
    metadata: VideoMetadata;
}

// API Response types
export interface ApiResponse<T> {
    data: T;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    size: number;
    totalPages: number;
    totalElements: number;
}

// Job filters
export interface JobFilters {
    status?: JobStatus;
    type?: JobType;
    startDate?: string;
    endDate?: string;
    searchQuery?: string;
}
