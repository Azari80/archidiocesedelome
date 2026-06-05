import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const GalleryUploader = ({
  value,
  onChange,
  label = "Galerie d'images",
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  label?: string;
}) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList) => {
    setUploading(true);
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2)}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
      const { error } = await supabase.storage.from("archidiocese-media").upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });
      if (error) {
        toast({ title: "Erreur upload", description: error.message, variant: "destructive" });
        continue;
      }
      const { data } = supabase.storage.from("archidiocese-media").getPublicUrl(path);
      uploaded.push(data.publicUrl);
    }
    onChange([...value, ...uploaded]);
    setUploading(false);
    if (uploaded.length) toast({ title: `${uploaded.length} image(s) ajoutée(s)` });
  };

  const removeAt = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {value.map((url, i) => (
            <div key={i} className="relative aspect-square rounded-md overflow-hidden border border-border bg-muted">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeAt(i)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-background/90 hover:bg-background flex items-center justify-center shadow"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      <label className="flex flex-col items-center justify-center w-full py-5 border-2 border-dashed border-border rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
        {uploading ? (
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
        ) : (
          <>
            <Upload className="w-5 h-5 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">Ajouter des images (JPG, PNG, WEBP)</span>
          </>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => e.target.files?.length && handleFiles(e.target.files)}
        />
      </label>
    </div>
  );
};
