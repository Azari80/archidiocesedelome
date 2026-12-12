import React from "react";

/**
 * Rendu Markdown léger -> React. Prend en charge un sous-ensemble adapté aux
 * articles : titres H2/H3, gras, italique, souligné, listes, citations, liens,
 * images, vidéos YouTube, séparateurs. Sûr (pas de dangerouslySetInnerHTML).
 */

const ytId = (url: string) => {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
};

function allowedUrl(raw: string, image = false) {
  try {
    const url = new URL(raw, "https://archidiocesedelome.tg/");
    return url.protocol === "https:" || url.protocol === "http:" ||
      (!image && ["mailto:", "tel:"].includes(url.protocol));
  } catch {
    return false;
  }
}

const inline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = [];
  // Tokenize: links [t](u), bold **, italic _ or *, underline ++
  const regex = /(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(\+\+[^+]+\+\+)|(\*[^*]+\*)|(_[^_]+_)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyPrefix}-${i++}`;
    if (tok.startsWith("[")) {
      const lm = tok.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      nodes.push(allowedUrl(lm[2]) ? <a key={key} href={lm[2]} target="_blank" rel="noopener noreferrer" className="text-gold-dark underline hover:text-gold">{lm[1]}</a> : lm[1]);
    } else if (tok.startsWith("**")) {
      nodes.push(<strong key={key}>{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("++")) {
      nodes.push(<u key={key}>{tok.slice(2, -2)}</u>);
    } else {
      nodes.push(<em key={key}>{tok.slice(1, -1)}</em>);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

export const renderRichText = (content: string): React.ReactNode => {
  const lines = (content || "").split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];
  let k = 0;

  const flushPara = () => {
    if (para.length) {
      const text = para.join(" ");
      blocks.push(
        <p key={`p-${k++}`} className="text-base md:text-lg text-foreground/85 leading-relaxed mb-5 font-light text-justify hyphens-auto">
          {inline(text, `p${k}`)}
        </p>
      );
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={`ul-${k++}`} className="list-disc pl-6 mb-5 space-y-1 text-foreground/85">
          {list.map((li, idx) => <li key={idx}>{inline(li, `li${k}-${idx}`)}</li>)}
        </ul>
      );
      list = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flushPara(); flushList(); continue; }
    if (line.startsWith("### ")) { flushPara(); flushList(); blocks.push(<h3 key={`h3-${k++}`} className="font-serif text-xl md:text-2xl font-bold text-foreground mt-8 mb-3">{inline(line.slice(4), `h3${k}`)}</h3>); continue; }
    if (line.startsWith("## ")) { flushPara(); flushList(); blocks.push(<h2 key={`h2-${k++}`} className="font-serif text-2xl md:text-3xl font-bold text-foreground mt-10 mb-4">{inline(line.slice(3), `h2${k}`)}</h2>); continue; }
    if (line === "---") { flushPara(); flushList(); blocks.push(<hr key={`hr-${k++}`} className="my-8 border-gold-light/40" />); continue; }
    if (line.startsWith("> ")) { flushPara(); flushList(); blocks.push(<blockquote key={`q-${k++}`} className="border-l-4 border-gold pl-5 my-6 italic font-serif text-lg md:text-xl text-foreground/80">{inline(line.slice(2), `q${k}`)}</blockquote>); continue; }
    if (/^[-*] /.test(line)) { flushPara(); list.push(line.slice(2)); continue; }
    const img = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) { flushPara(); flushList(); blocks.push(allowedUrl(img[2], true) ? <img key={`img-${k++}`} src={img[2]} alt={img[1]} loading="lazy" decoding="async" className="w-full rounded-xl border border-border my-6" /> : img[1]); continue; }
    const yt = line.match(/^@youtube\((.+)\)$/);
    if (yt) {
      flushPara(); flushList();
      const id = ytId(yt[1]);
      if (id) blocks.push(<div key={`yt-${k++}`} className="aspect-video my-6 rounded-xl overflow-hidden border border-border"><iframe src={`https://www.youtube.com/embed/${id}`} title="Vidéo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" /></div>);
      continue;
    }
    para.push(line);
  }
  flushPara(); flushList();
  return <>{blocks}</>;
};

export const youtubeId = ytId;
