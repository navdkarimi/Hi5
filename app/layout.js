import Footer from './_components/Footer';
import Header from './_components/Header';
import '@/app/_styles/globals.css';
import localFont from 'next/font/local';
import Userx from './_components/Userx';
import { Toaster } from 'react-hot-toast';

const myFont = localFont({
 src: [
  {
   path: '../public/fonts/YekanBakh-Medium.woff2',
   weight: '400',
   style: 'normal',
  },
  {
   path: '../public/fonts/YekanBakh-Bold.woff2',
   weight: '500',
   style: 'normal',
  },
  {
   path: '../public/fonts/YekanBakh-Hairline.woff2',
   weight: '100',
   style: 'normal',
  },
  {
   path: '../public/fonts/YekanBakh-Thin.woff2',
   weight: '200',
   style: 'normal',
  },
  {
   path: '../public/fonts/YekanBakh-Regular.woff2',
   weight: '300',
   style: 'normal',
  },
  {
   path: '../public/fonts/YekanBakh-Fat.woff2',
   weight: '600',
   style: 'normal',
  },
 ],
 display: 'swap',
});

export const metadata = {
 title: {
  template: '%s / hi 5 app',
  default: 'welcome / hi 5 app',
 },
 description: 'شبکه اجتماعی تعاملی برای پیدا کردن تیم و رغیب های ورزشی',
 image: '/images/hi5.png',
};

export default async function RootLayout({ children }) {
 return (
  <html lang='fa' dir='rtl'>
   <Userx>
    <body>
     {/* <CheckUser /> */}
     <div className={`${myFont.className} flex flex-col h-screen`}>
      {/* <header className='bg-zinc-800 hidden p-4 fixed top-0 w-full z-10'>
       <Header />
      </header> */}
      <main className='flex-grow overflow-y-auto h-full  pb-11 bg-gray-200 '>
       {children}
      </main>
      <footer className='bg-gray-100 text-black fixed bottom-0 w-full z-1'>
       <Footer />
      </footer>
      <Toaster />
     </div>
    </body>
   </Userx>
  </html>
 );
}
