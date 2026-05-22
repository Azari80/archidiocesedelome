import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Upload, X, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const PdfUploader = ({
  value,
  onChange,
  label = "Document PDF",
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    setUploading(true);
    const path = `pdfs/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
    const { error } = await supabase.storage.from("archidiocese-media").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "application/pdf",
    });
    if (error) {
      setUploading(false);
      return toast({ title: "Erreur upload", description: error.message, variant: "destructive" });
    }
    const { data } = supabase.storage.from("archidiocese-media").getPublicUrl(path);
    onChange(data.publicUrl);
    setUploading(false);
    toast({ title: "PDF téléversé" });
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      {value ? (
        <div className="flex items-center gap-3 p-3 border border-border rounded-md bg-muted/30">
          <FileText className="w-5 h-5 text-gold-dark shrink-0" />
          <a href={value} target="_blank" rel="noopener noreferrer" className="flex-1 text-xs text-navy-dark underline truncate">
            Voir le PDF
          </a>
          <button type="button" onClick={() => onChange("")} className="w-7 h-7 rounded-full hover:bg-background flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full py-6 border-2 border-dashed border-border rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-accent" />
          ) : (
            <>
              <Upload className="w-6 h-6 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">Cliquez pour téléverser un PDF</span>
            </>
          )}
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
        </label>
      )}
      <input
        type="text"
        placeholder="ou collez une URL"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm"
      />
    </div>
  );
};
