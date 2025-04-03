/* eslint-disable react/no-unescaped-entities */

import EventFooter from '@/app/_components/EventFooter';
import JoinButton from '@/app/_components/JoinButton';
import Joined from '@/app/_components/Joined';
import { joinEvent } from '@/app/_lib/actions';
import { getEvent, getEvents } from '@/app/_lib/get_services';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export async function generateMetadata({ params }) {
 const data = await getEvent(params?.eventId);
 return { title: `${data.eventType} در ${data.city}` };
}

// export async function generateStaticParams() {
//  const data = await getEvents(`فوتبال`);

//  const Ids = data.map((event) => ({ eventId: event._id }));

//  return Ids;
// }

async function Page({ params }) {
 const cookieStore = cookies();
 const loggedIn = (await cookieStore).get('user') ? true : false;
 const loggedIn2 = (await cookieStore).get('jwt') ? true : false;
 console.log('loggedIn ', loggedIn, loggedIn2);

 const data = await getEvent(params?.eventId);

 const redirectTosignUp = () => {
  redirect('/signup');
 };

 //  const event = params;
 return (
  <div className='flex flex-col '>
   <div className='motion-blur-in-md text-white  motion-opacity-in-0  mt-5 m-1   flex flex-col rounded-md h-40 w-auto bg-black'>
    <p className=' border-b-2 text-white pb-1 border-dashed border-emerald-300  tracking-wide w-fit rotate-90   translate-y-[65px] translate-x-[20px] text-2xl font-normal '>
     <span className=' text-rose-600'># </span>
     {'روز   و   تاریخ'}
    </p>
    <p className=' pr-20 tracking-wide'> {data.joined.eventType} </p>
    <p className='pr-20 tracking-wide'>
     {' '}
     {new Date(data.joined.start).toLocaleString('fa-IR', {
      day: 'numeric',
      weekday: 'short',
     })}
     {' - '}
     {'ساعت  '}
     {new Date(data.joined.start).toLocaleString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
     })}
    </p>
    <p className=' pt-2 border-t border-dashed border-cyan-300 mr-20 tracking-wide'>
     {' '}
     {data.joined.address}
    </p>
   </div>
   {/* Button section */}
   <div className='  border border-blue-100 items-center content-center justify-around flex rounded-md  w-auto '>
    {/* {data.joined.numberNeed > 0 && loggedIn && (
     <JoinButton eventId={data.joined._id} />
    )} */}
    {data.joined.numberNeed === 0 && loggedIn && (
     <p className='rounded-md w-fit bg-orange-500 p-3 text-rose-100'>
      ظرفیت تکمیل شده است !
     </p>
    )}

    {!loggedIn && (
     <Link
      href='/signup'
      className='motion-preset-slide-right  border border-slate-900 text-slate-900 w-auto p-3  h-auto rounded-lg text-xl'
     >
      برای عضویت ثبت نام کنید
     </Link>
    )}

    {/* <button className='motion-preset-slide-right  border border-green-500 m-2 w-fit h-fit px-2 py-2 text-green-700 rounded-lg text-xl'>
     {' '}
     share
    </button> */}
   </div>
   <div className='bg-slate-300 mr-4  justify-center align-middle self-center m-4 text-slate-800  rounded-md w-fit h-auto p-2'>
    {data.joined.numberNeed > 0 ? (
     <p>
      {' '}
      ظرفیت باقی مانده :{' '}
      <span className='bg-teal-500 p-1 px-3 rounded-lg'>
       {data.joined.numberNeed}
      </span>{' '}
     </p>
    ) : (
     <p className='text-rose-600'>رویداد دیگری را پیدا کنید</p>
    )}
   </div>
   {/* details sectin */}
   <div className=' p-2 mt-1 text-slate-800 border   content-center  flex flex-col rounded-md h-32 w-auto '>
    <p className=''> جزئیات </p>
    <p className='font-extralight'> {data.joined.summary} </p>
   </div>
   <div className=' mt-5 pb-2 border border-slate-300 items-center content-center justify-around flex flex-col rounded-md h-auto w-auto bg-slate-200'>
    <p className=' text-slate-900 py-2'>کیا میان؟</p>
    <div
     className=' flex justify-evenly
     flex-wrap'
    >
     {data.joined.joined.length ? (
      data.joined.joined.map((user) => <Joined user={user} key={user._id} />)
     ) : (
      <p className='text-orange-500 '>'هنوز کسی عضو نشده' </p>
     )}
    </div>
   </div>

   {data.joined.numberNeed > 0 && loggedIn && <EventFooter data={data} />}
  </div>
 );
}

export default Page;
