import './globals.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { getSiteUrl } from './_seo/site';

export const metadata={
  metadataBase:new URL(getSiteUrl()),
  title:'Sewa Plus Nepal | सेवामा समर्पित, भरोसामा अडिग',
  description:'Trusted housekeeping, baby care, maternity care, elderly care, nursing and caregiver services in Nepal.',
  alternates:{canonical:'/'},
  openGraph:{
    type:'website',
    siteName:'Sewa Plus Nepal',
    title:'Sewa Plus Nepal | सेवामा समर्पित, भरोसामा अडिग',
    description:'Trusted housekeeping, baby care, maternity care, elderly care, nursing and caregiver services in Nepal.',
    url:'/',
    images:[{url:'/logo.jpg',alt:'Sewa Plus Nepal logo'}],
  },
};
export default function Layout({children}){return <html lang="en"><body>{children}</body></html>}
