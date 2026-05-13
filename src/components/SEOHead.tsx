import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
}

const BASE_URL = "https://artedepatmentlabel.lovable.app";
const DEFAULT_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/addf0b1c-7b69-45d9-afac-53cb784cf04d/id-preview-bf8903af--95f8ac2a-1133-4b54-a655-e5b0b1e39db7.lovable.app-1772044664663.png";

const SEOHead = ({
  title = "ARTE DEPARTMENT - Creative Label & Design System",
  description = "ARTE DEPARTMENT is a modular creative system focused on electronic music, visual identity, and artistic development.",
  image = DEFAULT_IMAGE,
  path = "",
}: SEOHeadProps) => {
  const url = `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEOHead;
