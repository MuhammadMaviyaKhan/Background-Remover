# AI Background Remover

A professional web application that removes image backgrounds using AI (U²-Net model). Built with React 19, FastAPI, and rembg.

## Features

- **AI-Powered** - Uses rembg (U²-Net) for state-of-the-art background removal
- **Drag & Drop** - Simple drag-and-drop file upload with file picker fallback
- **Before/After Comparison** - Interactive slider to compare original and processed images
- **Image Editing** - Resize and crop tools
- **Background Options** - Solid color background or custom image upload
- **Transparent PNG** - Download with transparent background
- **Dark/Light Mode** - Toggle between themes
- **Glassmorphism UI** - Modern, sleek interface design
- **Responsive** - Works on desktop and mobile
- **Progress Indicator** - Real-time processing progress
- **Toast Notifications** - User-friendly feedback

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Python FastAPI |
| AI Model | rembg (U²-Net) |
| Image Processing | Pillow |

## Prerequisites

- **Node.js** 18+ and **npm**
- **Python** 3.10+ and **pip**

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd ai-background-remover
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file (optional, defaults are provided):

```env
MAX_FILE_SIZE_MB=10
UPLOAD_DIR=../frontend/uploads
CORS_ORIGINS=http://localhost:5173
```

Start the backend server:

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Usage

1. Open the app in your browser
2. Drag and drop an image (or click to browse)
3. Click **Remove Background**
4. Wait for AI processing (progress bar shown)
5. Download the result or add a background color/image

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/remove-bg` | Remove background (returns PNG) |
| POST | `/api/remove-bg-with-bg` | Remove background + add solid color background |
| POST | `/api/upload-bg` | Upload custom background image |
| POST | `/api/resize` | Resize image |
| POST | `/api/crop` | Crop image |

## Project Structure

```
ai-background-remover/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Toast.jsx
│   │   │   │   ├── ProgressBar.jsx
│   │   │   │   └── ThemeToggle.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Uploader.jsx
│   │   │   ├── PreviewPanel.jsx
│   │   │   ├── ComparisonSlider.jsx
│   │   │   ├── Controls.jsx
│   │   │   ├── ColorPicker.jsx
│   │   │   └── ImageEditor.jsx
│   │   ├── hooks/
│   │   │   ├── useTheme.js
│   │   │   └── useToast.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```
