import { cookies } from 'next/headers';
import Logo from './Logo';
import Link from 'next/link';

async function Header() {
 const cookiesStore = cookies();
 const loggedIn = (await cookiesStore).get('user')?.value ? true : false;
 let user;
 if (loggedIn) {
  const userData = (await cookiesStore)?.get('user');
  console.log('user----------------', JSON.parse(userData?.value));
  user = JSON.parse(userData.value);
  console.log('lllll', user);
 }

 return (
  <div className='flex justify-between  items-center align-middle'>
   <div className='w-full flex items-center align-middle'>
    <Logo></Logo>
    <p className='px-2'> تیمتو جمع کن </p>
   </div>
   <div className='w-20'>
    {loggedIn && <p className='text-xs'> {`سلام  ${user?.name}`} </p>}
    {!loggedIn && (
     <Link className='border border-white px-2 py-1 rounded-md' href='/login'>
      ورود
     </Link>
    )}
   </div>
  </div>
 );
}

export default Header;
