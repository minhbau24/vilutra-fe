# Backend Integration Guide

## ✅ Đã hoàn thành

Frontend đã được update để connect với **2 backend services**:

### 🔵 Backend Service (Java Spring Boot) - Port 8080
- **Base URL:** `http://localhost:8080/api/v1`
- **Endpoints:**
  - `POST /queries/images` - Search by image
  - `POST /queries/text` - Search by text  
  - `GET /queries/{jobId}` - Get job details
  - `GET /queries?page=0&size=10` - Get all jobs

### 🟢 Cropping Service (FastAPI Python) - Port 8000
- **Base URL:** `http://localhost:8000`
- **Endpoints:**
  - `POST /process-video` - Upload video for processing
  - `GET /job-status/{job_id}` - Get video job status

---

## 📝 Những gì đã thay đổi

### 1. **Constants** (`src/lib/utils/constants.ts`)
```typescript
export const BACKEND_API_URL = 'http://localhost:8080/api/v1';
export const CROPPING_API_URL = 'http://localhost:8000';
```

### 2. **Types** (`src/lib/types/index.ts`)
- Updated `VideoMetadata` to match cropping service schema
- Added `VideoProcessingJob` type for cropping service responses
- Updated `VideoUploadRequest` to use video URL instead of file

### 3. **API Clients** (`src/lib/api/client.ts`)
- Created `backendClient` for Java Spring Boot API
- Created `croppingClient` for FastAPI cropping service
- Added separate interceptors for each service

### 4. **Search API** (`src/lib/api/search.ts`)
- ✅ Removed all mock data
- ✅ Using real `backendClient` 
- ✅ Proper multipart/form-data for image upload
- ✅ JSON body for text search
- ✅ Unwrapping `Resource<T>` response format
- ✅ Handling Spring Boot pagination format

### 5. **Upload API** (`src/lib/api/upload.ts`)
- ✅ Removed mock data
- ✅ Using `croppingClient` for video processing
- ✅ Submitting video URL instead of file upload
- ✅ Added `getVideoJobStatus()` function

### 6. **Upload Page** (`src/app/upload/page.tsx`)
- ✅ Removed drag-and-drop file upload
- ✅ Changed to video URL input field
- ✅ Updated metadata fields to match cropping service

### 7. **Environment Variables**
```env
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_CROPPING_API_URL=http://localhost:8000
```

---

## 🚀 Cách test

### 1. Start Backend Services

```bash
# Terminal 1: Java Spring Boot Backend
cd vilutra-be-master
./mvnw spring-boot:run

# Terminal 2: FastAPI Cropping Service  
cd vilutra-cropping-frame-service-without-sahi
python app/main.py

# Terminal 3: Frontend
cd vilutra-fe
npm run dev
```

### 2. Test Flow

#### A. Search by Image
1. Go to http://localhost:3000/search
2. Upload an image file
3. Set timestamp and duration
4. Click "Search"
5. Should create job via `POST /queries/images`
6. Redirect to job detail page
7. Job detail page polls `GET /queries/{jobId}` every 2s

#### B. Search by Text
1. Go to http://localhost:3000/search
2. Switch to "Text Search" tab
3. Enter text query (e.g., "person wearing red shirt")
4. Set timestamp and duration
5. Click "Search"
6. Should create job via `POST /queries/text`

#### C. Upload Video
1. Go to http://localhost:3000/upload
2. Enter video URL (e.g., `https://example.com/video.mp4`)
3. Enter Camera ID and Video ID
4. Click "Process Video"
5. Should create job via `POST /process-video`
6. Redirect to jobs list

#### D. View Jobs
1. Go to http://localhost:3000/jobs
2. Should fetch jobs via `GET /queries?page=0&size=10`
3. Filter by status/type
4. Click on a job to view details

---

## ⚠️ Lưu ý quan trọng

### API Response Formats

#### Backend Service (Spring Boot)
```json
{
  "data": {
    "jobId": "abc-123",
    "type": "image",
    "status": "COMPLETED",
    "frames": [...]
  }
}
```

#### Cropping Service (FastAPI)
```json
{
  "job_id": "vid-456",
  "status": "queued"
}
```

### Field Name Differences
- Backend: `jobId`, `timeStamp` (Instant)
- Cropping: `job_id`, `timestamp_start` (ISO string)
- Frontend handles conversion automatically

### CORS Configuration
Make sure both backend services allow CORS from `http://localhost:3000`:

**Spring Boot (application.yml):**
```yaml
spring:
  web:
    cors:
      allowed-origins: http://localhost:3000
      allowed-methods: GET,POST,PUT,DELETE
```

**FastAPI (main.py):**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 🐛 Troubleshooting

### Network Errors
- Check if backend services are running on correct ports
- Verify CORS is configured properly
- Check browser console for detailed error messages

### 404 Not Found
- Verify API endpoints match backend routes
- Check base URLs in `.env.local`

### 500 Server Error
- Check backend logs for detailed error messages
- Verify request payload format matches backend expectations

### Type Errors
- Make sure TypeScript types match backend response schemas
- Check if response needs unwrapping (e.g., `Resource<T>`)

---

## 📚 Next Steps

1. ✅ Test all endpoints with real backend
2. ⏳ Add error handling UI (toasts, error boundaries)
3. ⏳ Add loading states for better UX
4. ⏳ Implement retry logic for failed requests
5. ⏳ Add authentication/authorization
6. ⏳ Add video job tracking on separate page
7. ⏳ Implement real-time updates via WebSocket/SSE

---

## 🎯 Production Deployment

Update environment variables for production:

```env
NEXT_PUBLIC_BACKEND_API_URL=https://api.vilutra.com/api/v1
NEXT_PUBLIC_CROPPING_API_URL=https://cropping.vilutra.com
```

Build and deploy:
```bash
npm run build
npm start
```
