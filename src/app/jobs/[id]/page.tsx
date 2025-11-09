'use client';

import { use } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { JobStatusBadge } from '@/components/jobs/JobStatusBadge';
import { useJob } from '@/lib/hooks/useJobs';
import { ROUTES } from '@/lib/utils/constants';
import { formatDateTime, formatFrameTime } from '@/lib/utils/formatters';

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const shouldPoll = true; // Always poll for updates
    const { data: job, isLoading, error } = useJob(id, shouldPoll);

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-2 text-gray-600">Loading job details...</p>
                </div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Card className="p-8 text-center">
                    <p className="text-red-600 mb-4">Job not found</p>
                    <Link href={ROUTES.JOBS}>
                        <Button>Back to Jobs</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    const isCompleted = job.status === 'COMPLETED';
    const isFailed = job.status === 'FAILED';

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Job Details
                    </h1>
                    <p className="text-gray-600">{job.jobId}</p>
                </div>
                <Link href={ROUTES.JOBS}>
                    <Button variant="outline">← Back to Jobs</Button>
                </Link>
            </div>

            {/* Job Info Card */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Job Information</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Status</label>
                            <JobStatusBadge status={job.status} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Type</label>
                            <p className="capitalize">{job.type}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Created</label>
                            <p>{formatDateTime(job.createdAt)}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Updated</label>
                            <p>{formatDateTime(job.updatedAt)}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Timestamp</label>
                            <p>{formatDateTime(job.timestamp)}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Duration</label>
                            <p>{job.durationSeconds} seconds ({Math.floor(job.durationSeconds / 60)} minutes)</p>
                        </div>
                    </div>

                    {job.errorMessage && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm font-medium text-red-800">Error:</p>
                            <p className="text-sm text-red-600">{job.errorMessage}</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Query Display */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Query</CardTitle>
                </CardHeader>
                <CardContent>
                    {job.type === 'image' && job.imageUrl && (
                        <div>
                            <img
                                src={job.imageUrl}
                                alt="Query image"
                                className="max-h-64 rounded-lg border border-gray-200"
                            />
                        </div>
                    )}
                    {job.type === 'text' && job.textValue && (
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-gray-900">{job.textValue}</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Results */}
            {isCompleted && job.frames && job.frames.length > 0 && (
                console.log('🎯 Job frames:', job.frames),
                <Card>
                    <CardHeader>
                        <CardTitle>Results ({job.frames.length} matches)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4">
                            {job.frames.map((frame, index) => (
                                <div key={frame.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                                    <img
                                        src={frame.imageUrl}
                                        alt={`Frame ${index + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-3 bg-gray-50">
                                        {frame.frameTime && frame.frameTime !== '0' ? (
                                            <p className="text-sm font-medium text-gray-900">
                                                ⏱️ {formatFrameTime(parseFloat(frame.frameTime))}
                                            </p>
                                        ) : (
                                            <p className="text-sm font-medium text-gray-900">
                                                🖼️ Frame {index + 1}
                                            </p>
                                        )}
                                        {frame.similarity && (
                                            <p className="text-xs text-gray-500 mt-1">
                                                Similarity: {(frame.similarity * 100).toFixed(1)}%
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* No Results */}
            {isCompleted && (!job.frames || job.frames.length === 0) && (
                <Card>
                    <CardContent className="text-center py-12">
                        <p className="text-gray-500">No matching frames found</p>
                    </CardContent>
                </Card>
            )}

            {/* Processing State */}
            {!isCompleted && !isFailed && (
                <Card>
                    <CardContent className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                        <p className="text-gray-600">Processing... This page will update automatically.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
