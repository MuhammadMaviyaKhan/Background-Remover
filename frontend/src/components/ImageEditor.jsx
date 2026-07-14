import { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Maximize2, Minus, Plus, Check, X } from 'lucide-react';

export default function ImageEditor({
  imageUrl,
  onSaveResize,
  onSaveCrop,
  onClose,
}) {
  const [mode, setMode] = useState(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(800);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleResize = () => {
    onSaveResize(width, height);
    setMode(null);
  };

  const handleCrop = () => {
    if (croppedAreaPixels) {
      onSaveCrop(croppedAreaPixels);
    }
    setMode(null);
  };

  return (
    <div className="glass-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode(mode === 'resize' ? null : 'resize')}
            className={`btn-secondary text-sm !px-3 !py-1.5 ${
              mode === 'resize' ? 'ring-2 ring-purple-500' : ''
            }`}
          >
            <Maximize2 className="w-4 h-4 inline mr-1" />
            Resize
          </button>
          <button
            type="button"
            onClick={() => setMode(mode === 'crop' ? null : 'crop')}
            className={`btn-secondary text-sm !px-3 !py-1.5 ${
              mode === 'crop' ? 'ring-2 ring-purple-500' : ''
            }`}
          >
            <Maximize2 className="w-4 h-4 inline mr-1 rotate-45" />
            Crop
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="btn-icon"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {mode === 'resize' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Width (px)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWidth(Math.max(50, width - 50))}
                  className="btn-icon !p-1.5"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Math.max(1, Number(e.target.value)))}
                  min={1}
                  max={4096}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-center"
                />
                <button
                  type="button"
                  onClick={() => setWidth(Math.min(4096, width + 50))}
                  className="btn-icon !p-1.5"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Height (px)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHeight(Math.max(50, height - 50))}
                  className="btn-icon !p-1.5"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Math.max(1, Number(e.target.value)))}
                  min={1}
                  max={4096}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-center"
                />
                <button
                  type="button"
                  onClick={() => setHeight(Math.min(4096, height + 50))}
                  className="btn-icon !p-1.5"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResize}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Apply Resize
          </button>
        </div>
      )}

      {mode === 'crop' && (
        <div className="space-y-4 animate-fade-in">
          <div className="relative w-full h-64 rounded-xl overflow-hidden bg-gray-900">
            <Cropper
              image={imageUrl}
              crop={crop}
              zoom={zoom}
              aspect={4 / 3}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
          <div className="flex items-center gap-3">
            <Minus className="w-4 h-4 text-gray-400" />
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1 accent-purple-500"
            />
            <Plus className="w-4 h-4 text-gray-400" />
          </div>
          <button
            type="button"
            onClick={handleCrop}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Apply Crop
          </button>
        </div>
      )}

      {!mode && (
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-4">
          Select an option above to edit your image
        </p>
      )}
    </div>
  );
}
