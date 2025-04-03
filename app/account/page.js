import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';

export const metadata = {
 title: 'account area',
};

export default async function Page() {
 const headersList = headers();
 const host = headersList.get('host'); // Get the host (e.g., localhost:3000 or example.com)
 const protocol = headersList.get('x-forwarded-proto') || 'http'; // Get the protocol (http or https)
 const currentUrl = `${protocol}://${host}`;
 console.log('Current URL:', currentUrl);
 const cookieStore = await cookies();
 const loggedIn = cookieStore.get('user') ? true : false;
 if (!loggedIn) redirect('/login');
 const { value } = cookieStore.get('user');

 console.log('Parsed user:', JSON.parse(value).phoneNumber); // This will now log the actual user object
 console.log('loggedIn:', loggedIn);

 const loggedIn2 = cookieStore.get('jwt') ? true : false;
 console.log('loggedIn2 ', loggedIn2);

 if (!loggedIn || !loggedIn2) {
  redirect('/login');
 }
 return (
  <>
   <div className='bg-slate-950 text-stone-300 h-full'>
    <p className='pt-10 mx-3'>
     این اپ در مرحله ابتدایی خود بوده و با نظرات و پیشنهادات و استقبال شما
     دوستان کامل خواهد شد.از همراهی شما سپاس گذاریم
    </p>
    <p className='pt-10 mx-3'>
     برای پشتیبانی و پیشنهادات و یا حتی همکاری با شماره زیر تماس بگیرید
    </p>

    <a
     href='tel:+989021228020'
     className='block w-64 mx-auto mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg text-center hover:bg-blue-700'
    >
     1- تماس با پشتیبانی
    </a>
    <p className='mt-9 m-1 p-2 rounded-md'>
     لینک اشتراک گذاری مخصوص شما جهت ارسال به دوستان برای کسب امتیاز
    </p>
    <p className='bg-zinc-300  justify-self-center text-slate-700 w-fit mt-6 m-4 text-center p-2 rounded-md'>{`${currentUrl}/signup?referal=${
     JSON.parse(value).phoneNumber
    }`}</p>
    {/* <a
     href='tel:+989021228020'
     className='block w-64 mx-auto mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg text-center hover:bg-blue-700'
    >
     2-تماس با پشتیبانی
    </a> */}
   </div>
  </>
 );
}
