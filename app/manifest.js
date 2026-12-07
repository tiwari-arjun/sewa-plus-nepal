// Web app manifest (icons are plain resizes of the official logo in public/logo.jpg)
export default function manifest() {
  return {
    name: 'Sewa Plus Nepal',
    short_name: 'Sewa Plus',
    description: 'Housekeeping, baby care, maternity care, elderly care, nursing care, security guard and driver services.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#123934',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
