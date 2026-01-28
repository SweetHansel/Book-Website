"use client";

import { forwardRef, useState } from "react";

interface DomPanelProps {
  onContentChange?: () => void;
}

const DomPanel = forwardRef<HTMLDivElement, DomPanelProps>(
  ({ onContentChange }, ref) => {
    const [text, setText] = useState("Hello Three.js!");
    const [bgColor, setBgColor] = useState("#3b82f6");
    const [rotation, setRotation] = useState(0);

    const handleChange = (callback: () => void) => {
      callback();
      setTimeout(() => onContentChange?.(), 50);
    };

    return (
      <div className="flex flex-col gap-4 p-4 h-full">
        <h2 className="text-xl font-bold">DOM Content Editor</h2>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Text Content</label>
          <input
            type="text"
            value={text}
            onChange={(e) => handleChange(() => setText(e.target.value))}
            className="px-3 py-2 border rounded-md bg-white text-black"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Background Color</label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => handleChange(() => setBgColor(e.target.value))}
            className="w-full h-10 cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">
            Element Rotation: {rotation}°
          </label>
          <input
            type="range"
            min="0"
            max="360"
            value={rotation}
            onChange={(e) =>
              handleChange(() => setRotation(Number(e.target.value)))
            }
            className="w-full"
          />
        </div>

        <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg mt-4">
          <div
            ref={ref}
            className="w-64 h-64 flex items-center justify-center rounded-lg shadow-lg"
            style={{
              backgroundColor: bgColor,
              transform: `rotate(${rotation}deg)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            <div className="text-center p-4">
              <p className="text-2xl font-bold text-white drop-shadow-md">
                {text}
              </p>
              <p className="text-sm text-white/80 mt-2">
                This DOM will become a texture
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <div className="w-4 h-4 bg-white rounded-full animate-bounce" />
                <div
                  className="w-4 h-4 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <div
                  className="w-4 h-4 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-500 text-center">
          Edit the controls above to see changes reflected on the 3D object
        </p>
      </div>
    );
  }
);

DomPanel.displayName = "DomPanel";

export default DomPanel;
