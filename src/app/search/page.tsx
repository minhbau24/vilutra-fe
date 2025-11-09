'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useImageSearch, useTextSearch } from '@/lib/hooks/useJobs';
import { ROUTES, DURATION_PRESETS } from '@/lib/utils/constants';
import { useAppStore } from '@/lib/store/useAppStore';

export default function SearchPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'image' | 'text'>('image');
    const addNotification = useAppStore((state) => state.addNotification);

    // Image search state
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Text search state
    const [textQuery, setTextQuery] = useState('');

    // Common parameters
    const [timestamp, setTimestamp] = useState(new Date().toISOString().slice(0, 16));
    const [durationSeconds, setDurationSeconds] = useState(3600);
    const [isContinueSearch, setIsContinueSearch] = useState(false);

    const imageSearchMutation = useImageSearch();
    const textSearchMutation = useTextSearch();

    const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageSearch = () => {
        if (!imageFile) {
            addNotification({ type: 'error', message: 'Please select an image' });
            return;
        }

        imageSearchMutation.mutate(
            {
                file: imageFile,
                timestamp: new Date(timestamp).toISOString(),
                durationSeconds,
                isContinueSearch,
            },
            {
                onSuccess: (data) => {
                    console.log('✅ Image search SUCCESS:', data);
                    addNotification({ type: 'success', message: 'Search started!' });
                    router.push(ROUTES.JOB_DETAIL(data.jobId));
                },
                onError: () => {
                    addNotification({ type: 'error', message: 'Search failed' });
                },
            }
        );
    };

    const handleTextSearch = () => {
        if (!textQuery.trim()) {
            addNotification({ type: 'error', message: 'Please enter a search query' });
            return;
        }

        textSearchMutation.mutate(
            {
                text: textQuery,
                timestamp: new Date(timestamp).toISOString(),
                durationSeconds,
                isContinueSearch,
            },
            {
                onSuccess: (data) => {
                    console.log('✅ Text search SUCCESS:', data);
                    addNotification({ type: 'success', message: 'Search started!' });
                    router.push(ROUTES.JOB_DETAIL(data.jobId));
                },
                onError: () => {
                    addNotification({ type: 'error', message: 'Search failed' });
                },
            }
        );
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Image Search</h1>
                <p className="text-gray-600">Find similar frames in video archive</p>
            </div>

            <Card>
                {/* Tabs */}
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px">
                        <button
                            onClick={() => setActiveTab('image')}
                            className={`px-6 py-3 text-sm font-medium border-b-2 ${activeTab === 'image'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Search by Image
                        </button>
                        <button
                            onClick={() => setActiveTab('text')}
                            className={`px-6 py-3 text-sm font-medium border-b-2 ${activeTab === 'text'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Search by Text
                        </button>
                    </nav>
                </div>

                <CardContent className="pt-6">
                    {activeTab === 'image' ? (
                        <div className="space-y-6">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Upload Image
                                </label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                                    {imagePreview ? (
                                        <div>
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="max-h-64 mx-auto rounded-lg mb-4"
                                            />
                                            <p className="text-sm text-gray-600 mb-2">
                                                {imageFile?.name} ({(imageFile!.size / 1024 / 1024).toFixed(2)} MB)
                                            </p>
                                            <Button variant="outline" size="sm" onClick={() => {
                                                setImageFile(null);
                                                setImagePreview(null);
                                            }}>
                                                Change Image
                                            </Button>
                                        </div>
                                    ) : (
                                        <div>
                                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <p className="mt-2 text-sm text-gray-600">
                                                Drag and drop an image here, or click to browse
                                            </p>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageSelect}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label htmlFor="image-upload" className="inline-block mt-4">
                                                <span className="inline-flex items-center justify-center px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                                    Choose File
                                                </span>
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Text Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Search Query
                                </label>
                                <textarea
                                    value={textQuery}
                                    onChange={(e) => setTextQuery(e.target.value)}
                                    rows={4}
                                    placeholder="Describe what you're looking for (e.g., 'a person wearing red shirt and blue jeans')"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <p className="mt-1 text-sm text-gray-500">
                                    {textQuery.length} characters
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Common Parameters */}
                    <div className="mt-8 space-y-6 pt-6 border-t border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Search Parameters</h3>

                        {/* Timestamp */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Timestamp
                            </label>
                            <input
                                type="datetime-local"
                                value={timestamp}
                                onChange={(e) => setTimestamp(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Duration */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Duration
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <select
                                    value={durationSeconds}
                                    onChange={(e) => setDurationSeconds(Number(e.target.value))}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    {DURATION_PRESETS.map((preset) => (
                                        <option key={preset.value} value={preset.value}>
                                            {preset.label}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="number"
                                    value={durationSeconds}
                                    onChange={(e) => setDurationSeconds(Number(e.target.value))}
                                    placeholder="Seconds"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Continue Search */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="continue-search"
                                checked={isContinueSearch}
                                onChange={(e) => setIsContinueSearch(e.target.checked)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="continue-search" className="ml-2 block text-sm text-gray-700">
                                Continue search beyond duration
                            </label>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="mt-8">
                        <Button
                            onClick={activeTab === 'image' ? handleImageSearch : handleTextSearch}
                            isLoading={imageSearchMutation.isPending || textSearchMutation.isPending}
                            className="w-full"
                            size="lg"
                        >
                            🔍 Search
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
