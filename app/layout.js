import './globals.css';
export const metadata = { title: 'Kavi Priya | Portfolio World' };
export default function RootLayout({ children }) {
  return (<html lang="en"><head>
    <link href="https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Outfit:wght@500;700&display=swap" rel="stylesheet" />
  </head><body>{children}</body></html>);
}
