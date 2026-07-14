import { Download, Image as ImageIcon } from 'lucide-react';
import ComparisonSlider from './ComparisonSlider';

export default function PreviewPanel({
  original,
  processed,
  onDownload,
  processing,
}) {
  if (!original && !processed) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {original && (
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Original
              </h3>
              <span className="text-xs text-gray-400">
                {original.name || 'Uploaded image'}
              </span>
            </div>
            <div className="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square">
              <img
                src={original.url}
                alt="Original"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        )}

        {processed && (
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Processed
              </h3>
              <button
                onClick={onDownload}
                disabled={processing}
                className="btn-primary text-sm !px-3 !py-1.5 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
            <div className="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square">
              <img
                src={processed.url}
                alt="Processed"
                className="w-full h-full object-contain"
                style={{
                  backgroundImage:
                    'url("data:image/svg+xml,%3Csvg width=\'16\' height=\'16\' viewBox=\'0 0 16 16\' fill=\'%23e5e7eb\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect width=\'8\' height=\'8\'/%3E%3Crect x=\'8\' y=\'8\' width=\'8\' height=\'8\'/%3E%3C/svg%3E")',
                }}
              />
              {processing && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center rounded-xl">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="text-white text-sm font-medium">
                      Processing...
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {original && processed && (
        <ComparisonSlider original={original.url} processed={processed.url} />
      )}
    </div>
  );
}
