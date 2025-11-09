// App constants
export const APP_NAME = 'ViLutra';
export const APP_DESCRIPTION = 'Video Search System - Find similar frames in video archive';

// API URLs
export const BACKEND_API_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:8080/api/v1';
export const CROPPING_API_URL = process.env.NEXT_PUBLIC_CROPPING_API_URL || 'http://localhost:8000';

// File upload constraints
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_VIDEO_SIZE = 2 * 1024 * 1024 * 1024; // 2GB
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
export const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/avi', 'video/mov', 'video/quicktime'];

// Duration presets (in seconds)
export const DURATION_PRESETS = [
    { label: '15 minutes', value: 900 },
    { label: '30 minutes', value: 1800 },
    { label: '1 hour', value: 3600 },
    { label: '2 hours', value: 7200 },
    { label: '4 hours', value: 14400 },
    { label: '24 hours', value: 86400 },
];

// Polling intervals
export const JOB_POLLING_INTERVAL = 2000; // 2 seconds
export const JOB_POLLING_MAX_ATTEMPTS = 300; // Stop after 10 minutes

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Status colors
export const STATUS_COLORS = {
    PENDING: 'bg-gray-500',
    PROCESSING: 'bg-yellow-500',
    AWAITING_EMBEDDING: 'bg-orange-500',
    SEARCHING: 'bg-blue-500',
    COMPLETED: 'bg-green-500',
    FAILED: 'bg-red-500',
} as const;

// Status icons
export const STATUS_ICONS = {
    PENDING: '⏳',
    PROCESSING: '🔄',
    AWAITING_EMBEDDING: '⏱️',
    SEARCHING: '🔍',
    COMPLETED: '✅',
    FAILED: '❌',
} as const;

// Routes
export const ROUTES = {
    HOME: '/',
    SEARCH: '/search',
    UPLOAD: '/upload',
    JOBS: '/jobs',
    JOB_DETAIL: (id: string) => `/jobs/${id}`,
} as const;
