import { useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, AlertCircle } from 'lucide-react';

const MAX_SIZE = 10 * 1024 * 1024;

export default function Uploader({ onFileSelect, hasFile, disabled }) {
  const inputRef = useRef(null);

  const onDrop = useCallback(
    (acceptedFiles, rejections) => {
      if (rejections.length > 0) {
        const err = rejections[0].errors[0];
        if (err.code === 'file-too-large') {
          alert('File exceeds 10MB limit');
        } else if (err.code === 'file-invalid-type') {
          alert('Only JPG, PNG, and WebP files are allowed');
        } else {
          alert(err.message);
        }
        return;
      }
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxSize: MAX_SIZE,
    maxFiles: 1,
    disabled,
    multiple: false,
  });

  const handleClick = () => {
    inputRef.current?.click();
  };

  if (hasFile) return null;

  return (
    <div className="animate-fade-in w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={`upload-zone ${isDragActive ? 'active' : ''} ${
          disabled ? 'opacity-50 pointer-events-none' : ''
        }`}
      >
        <input {...getInputProps()} ref={inputRef} />

        <div className="flex flex-col items-center gap-4">
          <div
            className={`p-4 rounded-2xl transition-colors ${
              isDragActive
                ? 'bg-purple-100 dark:bg-purple-900/30'
                : 'bg-gray-100 dark:bg-gray-800'
            }`}
          >
            {isDragActive ? (
              <Image className="w-10 h-10 text-purple-500" />
            ) : (
              <Upload className="w-10 h-10 text-gray-400 dark:text-gray-500" />
            )}
          </div>

          <div className="space-y-2">
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              {isDragActive ? (
                'Drop your image here'
              ) : (
                <>
                  Drag & drop your image here, or{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClick();
                    }}
                    className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                  >
                    browse
                  </button>
                </>
              )}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Supports JPG, PNG, WebP &bull; Max 10MB
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 mt-2">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Your images are processed locally via API</span>
          </div>
        </div>
      </div>
    </div>
  );
}
