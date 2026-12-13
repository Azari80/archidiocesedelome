import { useState } from "react";
import { uploadOptimizedImage } from "@/lib/uploadImage";
import { Loader2, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const ImageUploader = ({
  value,
  onChange,
  label = "Image",
  onTransfer,
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  onTransfer?: (delta: number) => void;
}) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    setUploading(true);
    onTransfer?.(1);
    try {
      const up = await uploadOptimizedImage(file);
      onChange(up.publicUrl);
      toast({ title: "Image téléversée", description: up.summary });
    } catch (e) {
      toast({ title: "Erreur upload", description: (e as Error).message, variant: "destructive" });
    } finally {
      setUploading(false);
      onTransfer?.(-1);
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      {value ? (
        <div className="relative w-full aspect-video rounded-md overflow-hidden border border-border bg-muted">
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button" aria-label="Retirer cette image"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/90 hover:bg-background flex items-center justify-center shadow"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-border rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-accent" />
          ) : (
            <>
              <Upload className="w-6 h-6 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">Cliquez pour téléverser</span>
            </>
          )}
          <input
            type="file"
            accept="image/*" disabled={uploading}
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
        </label>
      )}
      <input
        type="text"
        aria-label={label + " — URL"} placeholder="ou collez une URL"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm"
      />
    </div>
  );
};
