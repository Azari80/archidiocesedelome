import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE = "https://archidiocesedelome.tg";
const DEFAULT_TITLE = "Archidiocèse de Lomé – Église catholique au Togo";
const DEFAULT_DESCRIPTION =
  "Portail officiel de l'Archidiocèse de Lomé : actualités, messes, paroisses et vie de l'Église catholique au Togo.";

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

type SeoProps = {
  title?: string;
  description?: string;
  type?: "website" | "article";
  image?: string;
  jsonLd?: JsonLd;
  noindex?: boolean;
};

const Seo = ({
  title,
  description,
  type = "website",
  image,
  jsonLd,
  noindex,
}: SeoProps) => {
  const { pathname } = useLocation();
  const url = `${SITE}${pathname}`;
  const pageTitle = title ?? DEFAULT_TITLE;
  const pageDescription = description ?? DEFAULT_DESCRIPTION;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}

      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />

      {noindex && <meta name="robots" content="noindex" />}

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
