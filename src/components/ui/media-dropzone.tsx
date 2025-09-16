import { useRef, useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface MediaDropzoneProps {
  field: {
    value: File | null | undefined;
    onChange: (file: File | null | undefined) => void;
  };
}

export function MediaDropzone({ field }: MediaDropzoneProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Handlers
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      field.onChange(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      field.onChange(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemove = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    field.onChange(null);
    setPreview(null);
  };

  const handleClick = () => {
    // document.getElementById("hidden-file-input")?.click();
    inputRef.current?.click();
  };

  return (
    <div
      className="relative flex items-center justify-center w-full border-2 border-dashed rounded-md cursor-pointer border-card-border transition"
      onDrop={handleDrop}
      onDragOver={(event) => event.preventDefault()}
      onClick={handleClick}
    >
      {preview ? (
        <div className="relative w-full">
          <button
            type="button"
            className="absolute top-2 right-2 z-10 bg-red-700 text-white px-2 py-1 rounded text-xs cursor-pointer hover:bg-red-700"
            onClick={handleRemove}
          >
            Remove
          </button>

          <AspectRatio ratio={16 / 9}>
            {field.value?.type.startsWith("image/") ? (
              <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-md" />
            ) : (
              <video src={preview} controls className="w-full h-full object-contain rounded-md" />
            )}
          </AspectRatio>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 mb-2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M4 12l8-8 8 8M12 4v12"
            />
          </svg>
          <p className="text-sm">
            Drag and Drop or <span className="text-blue-600 underline">Click to upload</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">Supported formats: JPG, PNG, MP4. Max Size: 25MB</p>
        </div>
      )}

      <input
        ref={inputRef}
        id="hidden-file-input"
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
