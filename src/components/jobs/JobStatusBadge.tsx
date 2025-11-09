import React from 'react';
import { cn } from '@/lib/utils/helpers';
import type { JobStatus } from '@/lib/types';
import { STATUS_COLORS, STATUS_ICONS } from '@/lib/utils/constants';

interface JobStatusBadgeProps {
    status: JobStatus;
    size?: 'sm' | 'md' | 'lg';
    showIcon?: boolean;
    className?: string;
}

export function JobStatusBadge({
    status,
    size = 'md',
    showIcon = true,
    className
}: JobStatusBadgeProps) {
    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-base',
    };

    const statusText = status.replace(/_/g, ' ');

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-full font-medium text-white',
                STATUS_COLORS[status],
                sizes[size],
                className
            )}
        >
            {showIcon && <span>{STATUS_ICONS[status]}</span>}
            <span>{statusText}</span>
        </span>
    );
}
