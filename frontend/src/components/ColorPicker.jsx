import { useState } from 'react';
import { Pipette } from 'lucide-react';

const PRESET_COLORS = [
  '#ffffff',
  '#000000',
  '#ff0000',
  '#00ff00',
  '#0000ff',
  '#ffff00',
  '#ff00ff',
  '#00ffff',
  '#ff8800',
  '#ff0088',
  '#88ff00',
  '#0088ff',
  '#8800ff',
  '#ff4444',
  '#44ff44',
  '#4444ff',
];

export default function ColorPicker({ value, onChange }) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setShowPicker(!showPicker)}
          className="flex items-center gap-2 btn-secondary text-sm !px-3 !py-2"
        >
          <div
            className="w-5 h-5 rounded-md border border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: value }}
          />
          <span className="text-xs font-mono">{value}</span>
        </button>
      </div>

      {showPicker && (
        <div className="glass-card p-3 animate-fade-in">
          <div className="flex flex-wrap gap-2 mb-3">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => onChange(color)}
                className={`w-7 h-7 rounded-lg border-2 transition-transform hover:scale-110 ${
                  value === color
                    ? 'border-purple-500 scale-110'
                    : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Pipette className="w-4 h-4 text-gray-400" />
            <input
              type="color"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-10 h-8 rounded cursor-pointer border-0 bg-transparent"
            />
            <input
              type="text"
              value={value}
              onChange={(e) => {
                const val = e.target.value;
                if (/^#[0-9a-fA-F]{0,6}$/.test(val)) {
                  onChange(val.length === 7 ? val : value);
                }
              }}
              className="flex-1 px-2 py-1 text-xs font-mono rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              placeholder="#000000"
              maxLength={7}
            />
          </div>
        </div>
      )}
    </div>
  );
}
