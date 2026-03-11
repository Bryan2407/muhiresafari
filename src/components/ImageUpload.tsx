import { useState, useRef } from "react";
import { Camera, X, User } from "lucide-react";
import { getImageUrl } from "@/lib/api-client";

interface ImageUploadProps {
  currentImage?: string;
  onImageSelect: (file: File | null) => void;
  className?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  currentImage,
  onImageSelect,
  className = "",
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be less than 5MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onImageSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  // Determine the image to display
  const displayImage = preview || (currentImage ? getImageUrl(currentImage) : null);

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div
        onClick={handleClick}
        className="relative w-28 h-28 rounded-full border-4 border-dashed border-border hover:border-primary transition-colors cursor-pointer group overflow-hidden bg-muted"
      >
        {displayImage ? (
          <>
            <img
              src={displayImage}
              alt="Profile preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="h-8 w-8 text-white" />
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
            <User className="h-10 w-10 mb-1" />
            <Camera className="h-5 w-5" />
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {preview && (
        <button
          type="button"
          onClick={handleRemove}
          className="flex items-center gap-1 text-sm text-destructive hover:text-destructive/80 transition-colors"
        >
          <X className="h-4 w-4" />
          Remove
        </button>
      )}

      <p className="text-xs text-muted-foreground text-center">
        Click to upload profile photo
        <br />
        (Max 5MB)
      </p>
    </div>
  );
};

export default ImageUpload;
