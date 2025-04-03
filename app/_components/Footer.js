import Link from 'next/link';

function Footer() {
 return (
  <div>
   <ul className='flex justify-around py-4 align-middle border-t border-stone-950 items-center pt-6'>
    <li>
     <Link href={'/'}>صفحه اصلی</Link>
    </li>
    <li>
     <Link href={'/events'}>رویدادها</Link>
    </li>
    <li>
     <Link href={'/blog'}>پیش رو</Link>
    </li>
    <li>
     <Link href={'/account'}>تنظیمات</Link>
    </li>
   </ul>
  </div>
 );
}

export default Footer;
