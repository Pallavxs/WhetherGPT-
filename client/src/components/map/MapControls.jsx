import { Minus, Plus, RotateCcw } from 'lucide-react';
import { useMap } from 'react-leaflet';

export default function MapControls({ onReset }) {
  const map = useMap();

  return (
    <div className="absolute right-4 bottom-5 z-[400] flex flex-col gap-1.5 rounded-2xl border border-slate-200/80 bg-white/95 p-1.5 backdrop-blur-md ambient-shadow">
      <button
        type="button"
        onClick={() => map.zoomIn()}
        aria-label="Zoom in"
        className="flex h-9 w-9 items-center justify-center rounded-xl text-[#0b1c30] transition hover:bg-[#eff4ff]"
      >
        <Plus className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => map.zoomOut()}
        aria-label="Zoom out"
        className="flex h-9 w-9 items-center justify-center rounded-xl text-[#0b1c30] transition hover:bg-[#eff4ff]"
      >
        <Minus className="h-4 w-4" />
      </button>
      <div className="my-0.5 h-px bg-slate-200" />
      <button
        type="button"
        onClick={onReset}
        title="Reset to Bhopal view"
        aria-label="Reset map view"
        className="flex h-9 w-9 items-center justify-center rounded-xl text-[#006591] transition hover:bg-[#eff4ff]"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
    </div>
  );
}
