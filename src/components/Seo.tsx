import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://archidiocesedelome.tg";
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`;
const DEFAULT_TITLE = "Archidiocèse de Lomé – Église catholique au Togo";
const DEFAULT_DESCRIPTION =
  "Portail officiel de l'Archidiocèse de Lomé : actualités, messes, paroisses et vie de l'Église catholique au Togo.";

export function socialImage(image?: string) {
  if (!image?.trim()) return DEFAULT_IMAGE;
  try {
    const url = new URL(image, SITE);
    return ["http:", "https:"].includes(url.protocol) ? url.href : DEFAULT_IMAGE;
  } catch {
    return DEFAULT_IMAGE;
  }
}

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

type SeoProps = {
  title?: string;
  description?: string;
  type?: "website" | "article";
  image?: string;
  jsonLd?: JsonLd;
  noindex?: boolean;
  canonicalPath?: string;
};

const Seo = ({
  title,
  description,
  type = "website",
  image,
  jsonLd,
  noindex,
  canonicalPath,
}: SeoProps) => {
  const { pathname } = useLocation();
  const path = canonicalPath ?? pathname;
  const clean = path.replace(/\/+$/, "") || "/";
  const url = SITE + (clean === "/mediatheque" ? "/centre-media" : clean);
  const preview = /\.(vercel\.app|lovable\.app|lovableproject\.com)$/.test(window.location.hostname);
  const privatePage = /^\/(admin|auth|reinitialiser-mot-de-passe)(\/|$)/i.test(pathname);
  const shareImage = socialImage(image);

  // Les balises statiques de index.html servent aux robots qui n'exécutent pas JavaScript
  // (aperçus WhatsApp, Facebook). Dès que React prend la main, on les retire pour éviter
  // les doublons avec celles de cette page.
  useEffect(() => {
    document.querySelectorAll("[data-static-seo]").forEach((el) => el.remove());
  }, []);

  const pageTitle = title ?? DEFAULT_TITLE;
  const pageDescription = description?.trim() || DEFAULT_DESCRIPTION;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={shareImage} />

      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={shareImage} />

      {(noindex || privatePage || preview) && <meta name="robots" content={privatePage ? "noindex,nofollow" : "noindex,follow"} />}

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
      )}
    </Helmet>
  );
};

export default Seo;
