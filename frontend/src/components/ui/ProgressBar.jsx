export default function ProgressBar({ progress, label }) {
  if (progress < 0 || progress >= 100) return null;

  return (
    <div className="w-full animate-fade-in">
      {label && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 font-medium">
          {label}
        </p>
      )}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
        {progress}%
      </p>
    </div>
  );
}
