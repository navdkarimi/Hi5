import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LoginForm from '../_components/LoginForm';

export default async function LoginPage() {
 try {
  const cookieStore = await cookies();
  if (cookieStore.get('user')) {
   redirect('/');
  }
 } catch (er) {
  console.log(er);
 }

 return (
  <div className='bg-stone-900 text-stone-300 items-center pt-10 flex flex-col w-full h-full'>
   <p className='pb-2 text-cyan-300 motion-blur-in-md'>ورود به حساب</p>
   <Link
    href={'/signup'}
    className='underline underline-offset-3 pb-2 font-thin text-xs text-cyan-200 motion-blur-in-md'
   >
    اکانت نداری؟ بیا بساز
   </Link>
   <LoginForm />
  </div>
 );
}
