import Footer from '@/components/footer';
import Header from '@/components/header';
import site from '@/site.config';

const year = new Date().getFullYear();

export const metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
<html lang="en">
<head>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600&family=Marcellus&family=Newsreader:ital,opsz,wght@1,6..72,300;1,6..72,400&display=swap" rel="stylesheet" />

<link rel="stylesheet" href="/assets/css/styles.css" />
<script src="/assets/js/main.js" defer></script>
</head>
<body>
<Header />
{children}
<Footer site={site} year={year} />
</body>
</html>
  );
}
