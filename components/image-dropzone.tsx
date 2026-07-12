"use client";

import { ImagePlus } from "lucide-react";
import { useState } from "react";

export function ImageDropzone() {
  const [dragging, setDragging] = useState(false);

  return (
    <label
      className={`flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center transition ${
        dragging ? "border-clay bg-clay/10" : "border-stone-400 bg-white"
      }`}
      onDragEnter={() => setDragging(true)}
      onDragLeave={() => setDragging(false)}
      onDrop={() => setDragging(false)}
    >
      <ImagePlus className="text-clay" />
      <span className="mt-3 font-bold">Drag and drop artwork images</span>
      <span className="mt-1 text-sm text-stone-500">or click to select multiple files</span>
      <input className="sr-only" type="file" name="images" multiple accept="image/*" />
    </label>
  );
}
