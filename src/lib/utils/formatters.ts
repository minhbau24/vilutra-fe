import { format, parseISO } from 'date-fns';

/**
 * Format ISO date string to readable format
 */
export function formatDate(dateString: string, formatString: string = 'MMM d, yyyy'): string {
    try {
        const date = parseISO(dateString);
        return format(date, formatString);
    } catch {
        return dateString;
    }
}

/**
 * Format ISO date string to date and time
 */
export function formatDateTime(dateString: string): string {
    return formatDate(dateString, 'MMM d, yyyy HH:mm');
}

/**
 * Format date to ISO string for API
 */
export function toISOString(date: Date): string {
    return date.toISOString();
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export function getRelativeTime(dateString: string): string {
    const date = parseISO(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return formatDate(dateString);
}

/**
 * Format frame time in seconds to HH:MM:SS or MM:SS
 */
export function formatFrameTime(frameTime: number): string {
    const hours = Math.floor(frameTime / 3600);
    const minutes = Math.floor((frameTime % 3600) / 60);
    const seconds = Math.floor(frameTime % 60);

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
