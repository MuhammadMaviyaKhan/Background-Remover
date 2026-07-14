import { useState } from 'react';
import {
  RotateCcw,
  Image,
  Palette,
  Upload,
  Layers,
} from 'lucide-react';
import ColorPicker from './ColorPicker';
import ImageEditor from './ImageEditor';

export default function Controls({
  onRemoveBg,
  onReset,
  onDownload,
  hasOriginal,
  hasProcessed,
  hasBackground,
  processing,
  bgColor,
  onBgColorChange,
  onCustomBgUpload,
  originalUrl,
  onResize,
  onCrop,
}) {
  const [showBgOptions, setShowBgOptions] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const handleCustomBg = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files?.[0];
      if (file) {
        onCustomBgUpload(file);
      }
    };
    input.click();
  };

  const handleResizeSave = (width, height) => {
    onResize(width, height);
  };

  const handleCropSave = (croppedAreaPixels) => {
    onCrop(croppedAreaPixels);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 animate-fade-in">
      <div className="glass-card p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRemoveBg}
            disabled={!hasOriginal || processing}
            className="btn-primary flex items-center gap-2"
          >
            <Layers className="w-4 h-4" />
            {processing ? 'Processing...' : 'Remove Background'}
          </button>

          {hasProcessed && (
            <>
              <button
                type="button"
                onClick={() => setShowBgOptions(!showBgOptions)}
                className={`btn-secondary flex items-center gap-2 text-sm ${
                  showBgOptions ? 'ring-2 ring-purple-500' : ''
                }`}
              >
                <Palette className="w-4 h-4" />
                Background
              </button>

              <button
                type="button"
                onClick={() => setShowEditor(!showEditor)}
                className={`btn-secondary flex items-center gap-2 text-sm ${
                  showEditor ? 'ring-2 ring-purple-500' : ''
                }`}
              >
                <Image className="w-4 h-4" />
                Edit
              </button>

              <button
                type="button"
                onClick={onReset}
                className="btn-secondary flex items-center gap-2 text-sm !text-red-500 hover:!text-red-600"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {showBgOptions && hasProcessed && (
        <div className="glass-card p-4 animate-slide-up space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Background Options
          </h4>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
                Solid Color
              </p>
              <ColorPicker value={bgColor} onChange={onBgColorChange} />
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
                Custom Image Background
              </p>
              <button
                type="button"
                onClick={handleCustomBg}
                className="btn-secondary text-sm flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Background Image
              </button>
              {hasBackground && (
                <p className="text-xs text-emerald-500 mt-1">
                  Background image uploaded
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {showEditor && hasProcessed && originalUrl && (
        <ImageEditor
          imageUrl={originalUrl}
          onSaveResize={handleResizeSave}
          onSaveCrop={handleCropSave}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  );
}
