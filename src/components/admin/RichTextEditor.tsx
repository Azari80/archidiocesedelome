import { useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { renderRichText } from "@/lib/richText";
import { Bold, Italic, Underline, Heading2, Heading3, List, Quote, Link2, Image as ImageIcon, Youtube, Minus, Eye, Pencil } from "lucide-react";

type Props = { value: string; onChange: (v: string) => void; label?: string };

/** Éditeur enrichi (Markdown) avec barre d'outils et aperçu. */
export const RichTextEditor = ({ value, onChange, label = "Contenu" }: Props) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  const surround = (before: string, after = before) => {
    const ta = ref.current;
    if (!ta) return;
    const start = ta.selectionStart, end = ta.selectionEnd;
    const sel = value.slice(start, end) || "texte";
    const next = value.slice(0, start) + before + sel + after + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => { ta.focus(); ta.selectionStart = start + before.length; ta.selectionEnd = start + before.length + sel.length; });
  };

  const prefixLine = (prefix: string) => {
    const ta = ref.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const next = value.slice(0, lineStart) + prefix + value.slice(lineStart);
    onChange(next);
    requestAnimationFrame(() => { ta.focus(); ta.selectionStart = ta.selectionEnd = start + prefix.length; });
  };

  const insert = (text: string) => {
    const ta = ref.current;
    const start = ta ? ta.selectionStart : value.length;
    const next = value.slice(0, start) + text + value.slice(start);
    onChange(next);
    requestAnimationFrame(() => { ta?.focus(); if (ta) ta.selectionStart = ta.selectionEnd = start + text.length; });
  };

  const tools = [
    { icon: Heading2, title: "Titre H2", fn: () => prefixLine("## ") },
    { icon: Heading3, title: "Titre H3", fn: () => prefixLine("### ") },
    { icon: Bold, title: "Gras", fn: () => surround("**") },
    { icon: Italic, title: "Italique", fn: () => surround("*") },
    { icon: Underline, title: "Souligné", fn: () => surround("++") },
    { icon: List, title: "Liste", fn: () => prefixLine("- ") },
    { icon: Quote, title: "Citation", fn: () => prefixLine("> ") },
    { icon: Link2, title: "Lien", fn: () => { const u = prompt("URL du lien ?"); if (u) surround("[", `](${u})`); } },
    { icon: ImageIcon, title: "Image", fn: () => { const u = prompt("URL de l'image ?"); if (u) insert(`\n![](${u})\n`); } },
    { icon: Youtube, title: "Vidéo YouTube", fn: () => { const u = prompt("URL YouTube ?"); if (u) insert(`\n@youtube(${u})\n`); } },
    { icon: Minus, title: "Séparateur", fn: () => insert("\n---\n") },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <Label>{label}</Label>
        <Button type="button" size="sm" variant="ghost" onClick={() => setPreview((p) => !p)}>
          {preview ? <><Pencil className="w-3.5 h-3.5 mr-1" /> Éditer</> : <><Eye className="w-3.5 h-3.5 mr-1" /> Aperçu</>}
        </Button>
      </div>
      {preview ? (
        <div className="min-h-[240px] rounded-md border border-input bg-ivory p-5">
          {renderRichText(value) || <p className="text-sm text-muted-foreground">Rien à prévisualiser.</p>}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-1 mb-2 rounded-md border border-input bg-muted/50 p-1">
            {tools.map((t) => (
              <button key={t.title} type="button" title={t.title} onClick={t.fn}
                className="w-8 h-8 inline-flex items-center justify-center rounded hover:bg-background text-foreground/70 hover:text-foreground transition-colors">
                <t.icon className="w-4 h-4" />
              </button>
            ))}
          </div>
          <Textarea ref={ref} rows={12} value={value} onChange={(e) => onChange(e.target.value)}
            placeholder="Rédigez ici. ## Titre, **gras**, *italique*, ++souligné++, > citation, - liste…" />
        </>
      )}
    </div>
  );
};
