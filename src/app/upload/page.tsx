'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useVideoUpload } from '@/lib/hooks/useVideoUpload';
import { ROUTES } from '@/lib/utils/constants';

export default function UploadPage() {
    const router = useRouter();
    const [videoUrl, setVideoUrl] = useState('');
    const [cameraId, setCameraId] = useState('');
    const [videoId, setVideoId] = useState('');
    const [timestamp, setTimestamp] = useState('');

    const { mutate: uploadVideo, isPending } = useVideoUpload({
        onSuccess: (job) => {
            alert(`Video processing started! Job ID: ${job.jobId}`);
            router.push(ROUTES.JOBS);
        },
        onError: (error) => {
            alert(`Upload failed: ${error.message}`);
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!videoUrl) return;

        uploadVideo({
            videoUrl,
            metadata: {
                cameraId,
                videoId,
                timestampStart: timestamp,
            },
        });
    };

    const canSubmit = videoUrl && cameraId && videoId && !isPending;

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Video</h1>
                <p className="text-gray-600">
                    Submit a video URL for processing and indexing
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Video Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="videoUrl" className="block text-sm font-medium text-gray-700 mb-2">
                                    Video URL *
                                </label>
                                <input
                                    id="videoUrl"
                                    type="url"
                                    value={videoUrl}
                                    onChange={(e) => setVideoUrl(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="https://example.com/video.mp4"
                                    required
                                />
                                <p className="mt-1 text-sm text-gray-500">
                                    Enter the full URL to the video file
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Video Metadata</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="cameraId" className="block text-sm font-medium text-gray-700 mb-2">
                                    Camera ID *
                                </label>
                                <input
                                    id="cameraId"
                                    type="text"
                                    value={cameraId}
                                    onChange={(e) => setCameraId(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., CAM-001"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="videoId" className="block text-sm font-medium text-gray-700 mb-2">
                                    Video ID *
                                </label>
                                <input
                                    id="videoId"
                                    type="text"
                                    value={videoId}
                                    onChange={(e) => setVideoId(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., VID-20240101-001"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="timestamp" className="block text-sm font-medium text-gray-700 mb-2">
                                    Timestamp (Optional)
                                </label>
                                <input
                                    id="timestamp"
                                    type="datetime-local"
                                    value={timestamp}
                                    onChange={(e) => setTimestamp(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <p className="mt-1 text-sm text-gray-500">
                                    When the video was recorded
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex gap-3">
                    <Button
                        type="submit"
                        disabled={!canSubmit}
                        className="flex-1"
                    >
                        {isPending ? 'Submitting...' : 'Process Video'}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push(ROUTES.JOBS)}
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
