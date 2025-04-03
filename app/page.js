import 'jalaali-react-date-picker/lib/styles/index.css';
import Image from 'next/image';
import EventsList from './_components/EventList';
import EventsRow from './_components/EventsRow';
import { Suspense, use } from 'react';
import Skeleton from './_components/Skeleton';
import { getEvents } from './_lib/get_services';
import { cookies } from 'next/headers';

export default async function Home() {
 const cookieStore = await cookies();
 const token = cookieStore.get('jwt');
 const userCookie = cookieStore.get('user');

 if (userCookie) {
  const { city } = JSON.parse(userCookie.value);
  console.log('city', city);
 }
 if (!userCookie) {
  var city = 'شیراز';
 }
 //  if (!user) user.city = 'شیراز';
 //  console.log('token :::+++:::', user);

 const { data3, currentUser } = await getEvents(
  `فوتبال`,
  1,
  6,
  token?.value,
  city
 );

 //  (await cookieStore).set('user', currentUser);
 console.log('whole data', data3);

 console.log('token is ====', token?.value);

 return (
  <div className=' text-slate-900 relative  '>
   <Suspense fallback={<Skeleton />}>
    <div>
     <EventsList></EventsList>
    </div>
   </Suspense>
   <div className='m-3 relative'>
    <Image
     className=' p-2 pt-6 '
     src='/images/banner.png'
     alt='Picture of the author'
     width={400}
     height={200}
     layout='responsive'
    />
   </div>
   {/* <>
    <h1 className='text-blue-950'>آخرین رویدادها {``}</h1>
    <EventsRow
     token={token?.value}
     // eventType={`آخرین رویدادها`}
     data={data3}
    ></EventsRow>
   </> */}
   <Suspense fallback={<Skeleton />}>
    {/* <EventsRow eventType={`فوتبال`}></EventsRow> */}
   </Suspense>
   <p className='mr-4 mt-8'>رویداد‌های موجود</p>
   <Suspense fallback={<Skeleton />}>
    <EventsRow token={token?.value}></EventsRow>
   </Suspense>
  </div>
 );
}
