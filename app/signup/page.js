import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import SignupForm from '../_components/SignupForm';

async function SignUp({ searchParams }) {
 const url = await searchParams;
 console.log(url.referal);

 //  if (cookieStore.get('user')) {
 //   redirect('/');
 //  }

 return (
  <div className='bg-stone-900 text-stone-300  items-center pt-10 pb-10 flex flex-col  w-full   h-full'>
   <p className='pb-2 text-cyan-300 motion-blur-in-md '>ثبت نام</p>
   <Link
    href={'/login'}
    className='underline underline-offset-3 pb-2 font-thin text-xs text-cyan-200 motion-blur-in-md '
   >
    اکانت داری از قبل؟ بیا اینجا
   </Link>
   <SignupForm referal={url.referal} />
  </div>
 );
}

export default SignUp;
