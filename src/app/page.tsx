import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ROUTES, APP_NAME, APP_DESCRIPTION } from '@/lib/utils/constants';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          🔍 {APP_NAME}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {APP_DESCRIPTION}
        </p>
      </div>

      {/* CTA Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Image Search Card */}
        <Link href={ROUTES.SEARCH}>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-4xl">🖼️</span>
              </div>
              <CardTitle>Image Search</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Find similar frames using an image or text description
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>• Upload an image to search</li>
                <li>• Or describe what you're looking for</li>
                <li>• Get matching video frames instantly</li>
              </ul>
              <div className="mt-6">
                <span className="text-blue-600 font-medium inline-flex items-center">
                  Start Search
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Video Upload Card */}
        <Link href={ROUTES.UPLOAD}>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-4xl">🎥</span>
              </div>
              <CardTitle>Video Upload</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Upload video for frame extraction and embedding generation
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>• Upload MP4, AVI, or MOV files</li>
                <li>• Automatic frame extraction</li>
                <li>• Frames become searchable</li>
              </ul>
              <div className="mt-6">
                <span className="text-green-600 font-medium inline-flex items-center">
                  Start Upload
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-6 mb-16">
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1,234</div>
            <div className="text-sm text-gray-500">Total Jobs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-sm text-gray-500">Success Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">2.5s</div>
            <div className="text-sm text-gray-500">Avg Processing Time</div>
          </CardContent>
        </Card>
      </div>

      {/* View All Jobs Link */}
      <div className="text-center">
        <Link
          href={ROUTES.JOBS}
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
        >
          View All Jobs
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
