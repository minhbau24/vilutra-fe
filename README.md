# Vilutra Frontend

Modern web application for video search and person retrieval using image and text queries.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** 
  - TanStack Query (server state)
  - Zustand (client state)
- **UI Components:** Custom components with Lucide icons
- **HTTP Client:** Axios
- **File Upload:** react-dropzone

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Features

### 1. Home Page (`/`)
- Hero section with app overview
- Quick action cards (Search, Upload)
- Statistics display
- Recent jobs preview

### 2. Search Page (`/search`)
- **Image Search Tab:** Upload image, set timestamp and duration
- **Text Search Tab:** Enter text query, set timestamp and duration
- Continue search from previous results option
- Real-time job creation and redirect to results

### 3. Upload Page (`/upload`)
- Drag-and-drop video upload
- Video metadata form (Camera ID, Video ID, Timestamp)
- File validation (size, format)
- Progress tracking
- Auto-redirect to job details on success

### 4. Jobs Page (`/jobs`)
- List all search and upload jobs
- Filter by status (All, Pending, Processing, Completed, Failed)
- Filter by type (All, Image, Text, Upload)
- Sortable table columns
- Pagination
- Click row to view details

### 5. Job Detail Page (`/jobs/[id]`)
- Real-time status updates with polling
- Job information (ID, type, status, timestamps)
- Query display (image preview or text)
- Results grid (matched frames with similarity scores)
- Frame thumbnails with timestamps
- Error messages for failed jobs

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with header
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # React Query provider
│   ├── search/            # Search page
│   ├── upload/            # Upload page
│   └── jobs/              # Jobs list and detail pages
├── components/            # React components
│   ├── ui/               # Base UI components (Button, Card)
│   ├── layout/           # Layout components (Header)
│   └── jobs/             # Job-specific components (StatusBadge)
└── lib/                   # Core utilities
    ├── api/              # API clients (mock data)
    ├── hooks/            # React Query and custom hooks
    ├── store/            # Zustand state store
    ├── types/            # TypeScript types
    └── utils/            # Helper functions and constants
```

## API Integration

Currently using **mock APIs** with hardcoded data for development. 

To integrate with real backend:

1. Update API URLs in `.env.local`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://your-api.com/api
   NEXT_PUBLIC_SEARCH_API_URL=https://your-api.com/api/search
   NEXT_PUBLIC_UPLOAD_API_URL=https://your-api.com/api/upload
   ```

2. Replace mock implementations in `src/lib/api/`:
   - `search.ts` - Remove mock data, use real endpoints
   - `upload.ts` - Implement real multipart upload

3. Update type definitions in `src/lib/types/index.ts` if API schema differs

## State Management

### Server State (TanStack Query)
- Job fetching with automatic refetching
- Search mutations (image/text)
- Upload mutations with progress
- Polling for job status updates
- Cache invalidation on mutations

### Client State (Zustand)
- UI state (sidebar, theme)
- Active job tracking
- Notifications queue
- User preferences (persisted to localStorage)

## Environment Variables

```env
# API Base URLs
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_SEARCH_API_URL=http://localhost:8000/api/search
NEXT_PUBLIC_UPLOAD_API_URL=http://localhost:8000/api/upload
```

## Development Notes

### Mock Data Behavior
- All API calls include simulated delays (`sleep()`)
- Job status progresses: PENDING → PROCESSING → COMPLETED
- Search returns 3 hardcoded jobs
- Upload creates a new job with unique ID

### Polling Strategy
- Job detail page polls every 3 seconds when status is not final
- Polling stops when status is COMPLETED, FAILED, or CANCELLED
- Uses React Query's `refetchInterval` option

### File Upload Constraints
- Max image size: 10MB
- Max video size: 2GB
- Supported video formats: MP4, AVI, MOV, MKV
- Supported image formats: JPG, PNG, GIF, WebP

## Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## License

MIT

