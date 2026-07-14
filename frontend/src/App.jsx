import { useState, useCallback, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import Header from './components/Header';
import Uploader from './components/Uploader';
import PreviewPanel from './components/PreviewPanel';
import Controls from './components/Controls';
import ProgressBar from './components/ui/ProgressBar';
import ToastContainer from './components/ui/Toast';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import {
  removeBackground,
  removeBackgroundWithBg,
  uploadBackground,
  resizeImage,
  cropImage,
} from './services/api';

export default function App() {
  const { isDark, toggle: toggleTheme } = useTheme();
  const toast = useToast();

  const [originalFile, setOriginalFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(null);
  const [processedBlob, setProcessedBlob] = useState(null);
  const [processedUrl, setProcessedUrl] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(-1);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [hasBackground, setHasBackground] = useState(false);
  const [customBgBlob, setCustomBgBlob] = useState(null);

  const originalBlobRef = useRef(null);
  const processedFilenameRef = useRef('removed-bg.png');

  useEffect(() => {
    return () => {
      if (originalUrl?.startsWith('blob:')) URL.revokeObjectURL(originalUrl);
      if (processedUrl?.startsWith('blob:')) URL.revokeObjectURL(processedUrl);
      if (customBgBlob) URL.revokeObjectURL(customBgBlob);
    };
  }, []);

  const handleFileSelect = useCallback((file) => {
    if (originalUrl?.startsWith('blob:')) URL.revokeObjectURL(originalUrl);
    if (processedUrl?.startsWith('blob:')) URL.revokeObjectURL(processedUrl);

    setOriginalFile(file);
    setOriginalUrl(URL.createObjectURL(file));
    setProcessedBlob(null);
    setProcessedUrl(null);
    setProgress(-1);

    originalBlobRef.current = null;
    processedFilenameRef.current = 'removed-bg.png';
  }, []);

  const handleRemoveBg = useCallback(async () => {
    if (!originalFile) return;

    setProcessing(true);
    setProgress(0);

    try {
      const hasBg =
        bgColor !== '#ffffff' || customBgBlob || hasBackground;

      let result;
      if (hasBg) {
        const color = bgColor.startsWith('#') ? bgColor : `#${bgColor}`;
        result = await removeBackgroundWithBg(
          originalFile,
          'color',
          color,
          setProgress
        );
      } else {
        result = await removeBackground(originalFile, setProgress);
      }

      const { blob, filename } = result;

      if (processedUrl?.startsWith('blob:')) URL.revokeObjectURL(processedUrl);

      processedFilenameRef.current = filename;
      setProcessedBlob(blob);
      setProcessedUrl(URL.createObjectURL(blob));
      toast.success('Background removed successfully!');
    } catch (err) {
      toast.error(err.message || 'Background removal failed');
      setProgress(-1);
    } finally {
      setProcessing(false);
    }
  }, [originalFile, bgColor, customBgBlob, hasBackground, processedUrl, toast]);

  const handleDownload = useCallback(() => {
    if (!processedBlob) return;

    const link = document.createElement('a');
    link.href = URL.createObjectURL(processedBlob);
    link.download = processedFilenameRef.current;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }, [processedBlob]);

  const handleReset = useCallback(() => {
    setProcessedBlob(null);
    if (processedUrl?.startsWith('blob:')) URL.revokeObjectURL(processedUrl);
    setProcessedUrl(null);
    setBgColor('#ffffff');
    setHasBackground(false);
    setCustomBgBlob(null);
    setProgress(-1);
  }, []);

  const handleBgColorChange = useCallback(
    async (color) => {
      setBgColor(color);

      if (processedBlob && originalFile) {
        setProcessing(true);
        try {
          const result = await removeBackgroundWithBg(
            originalFile,
            'color',
            color,
            setProgress
          );
          const { blob, filename } = result;

          if (processedUrl?.startsWith('blob:'))
            URL.revokeObjectURL(processedUrl);

          processedFilenameRef.current = filename;
          setProcessedBlob(blob);
          setProcessedUrl(URL.createObjectURL(blob));
        } catch (err) {
          toast.error(err.message || 'Failed to update background');
        } finally {
          setProcessing(false);
        }
      }
    },
    [processedBlob, originalFile, processedUrl, toast]
  );

  const handleCustomBgUpload = useCallback(
    async (file) => {
      try {
        const result = await uploadBackground(file);
        setHasBackground(true);

        toast.success('Background image uploaded');
      } catch (err) {
        toast.error(err.message || 'Failed to upload background');
      }
    },
    [toast]
  );

  const handleResize = useCallback(
    async (width, height) => {
      if (!processedBlob) return;

      try {
        const blob = await resizeImage(
          new File([processedBlob], 'image.png', { type: 'image/png' }),
          width,
          height
        );

        if (processedUrl?.startsWith('blob:'))
          URL.revokeObjectURL(processedUrl);

        setProcessedBlob(blob);
        setProcessedUrl(URL.createObjectURL(blob));
        toast.success(`Image resized to ${width}x${height}`);
      } catch (err) {
        toast.error(err.message || 'Resize failed');
      }
    },
    [processedBlob, processedUrl, toast]
  );

  const handleCrop = useCallback(
    async (croppedAreaPixels) => {
      if (!processedBlob) return;

      try {
        const blob = await cropImage(
          new File([processedBlob], 'image.png', { type: 'image/png' }),
          Math.round(croppedAreaPixels.x),
          Math.round(croppedAreaPixels.y),
          Math.round(croppedAreaPixels.x + croppedAreaPixels.width),
          Math.round(croppedAreaPixels.y + croppedAreaPixels.height)
        );

        if (processedUrl?.startsWith('blob:'))
          URL.revokeObjectURL(processedUrl);

        setProcessedBlob(blob);
        setProcessedUrl(URL.createObjectURL(blob));
        toast.success('Image cropped successfully');
      } catch (err) {
        toast.error(err.message || 'Crop failed');
      }
    },
    [processedBlob, processedUrl, toast]
  );

  return (
    <div className="min-h-screen">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-purple-600 dark:text-purple-400 mb-4">
            <Sparkles className="w-4 h-4" />
            AI-Powered Background Removal
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Remove Backgrounds{' '}
            <span className="text-gradient">Instantly</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Upload your image and let AI do the magic. Get transparent PNGs in
            seconds.
          </p>
        </div>

        <ProgressBar progress={progress} label="Processing image..." />

        <Uploader
          onFileSelect={handleFileSelect}
          hasFile={!!originalFile}
          disabled={processing}
        />

        <Controls
          onRemoveBg={handleRemoveBg}
          onReset={handleReset}
          onDownload={handleDownload}
          hasOriginal={!!originalFile}
          hasProcessed={!!processedBlob}
          hasBackground={hasBackground}
          processing={processing}
          bgColor={bgColor}
          onBgColorChange={handleBgColorChange}
          onCustomBgUpload={handleCustomBgUpload}
          originalUrl={originalUrl}
          onResize={handleResize}
          onCrop={handleCrop}
        />

        <PreviewPanel
          original={
            originalFile && originalUrl
              ? { url: originalUrl, name: originalFile.name }
              : null
          }
          processed={processedUrl ? { url: processedUrl } : null}
          onDownload={handleDownload}
          processing={processing}
        />

        {!originalFile && !processedBlob && (
          <div className="text-center py-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 mb-4">
              <Sparkles className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-sm">
              Ready when you are — upload an image to get started
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-white/20 dark:border-gray-700/30 glass-strong mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-400 dark:text-gray-500">
          <p>
            Built with React, FastAPI &bull; U²-Net AI Model &bull;{' '}
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
