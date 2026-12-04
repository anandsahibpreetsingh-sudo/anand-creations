import "./globals.css";
import site from "./site.config";

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Kashmiri chain-stitch rugs & hand-knotted carpets, manufacturer and exporter`,
  description:
    "Award-winning manufacturer and exporter of hand chain-stitched Kashmiri rugs, runners and cushion covers, and hand-knotted carpets in silk, wool and cotton-silk, founded by Gurpreet Singh Anand in 1998. Custom designs, private label and samples for importers and retailers.",
  openGraph: {
    title: `${site.name}: Kashmiri chain-stitch since 1998`,
    description:
      "Hand chain-stitched rugs, runners and cushion covers for importers, brands and retailers.",
    images: ["/images/hero.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Work+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__rv)document.documentElement.classList.add('rv-off')},3500);",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
