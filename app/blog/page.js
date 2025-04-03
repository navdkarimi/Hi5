import { cookies } from 'next/headers';
import InvertedBorderBoxes from '../_components/InvertedBorderBoxes';
import { redirect } from 'next/navigation';
import { getMyEvents } from '../_lib/actions';
import { Suspense } from 'react';
import Skeleton from '../_components/Skeleton';
import EventsRow from '../_components/EventsRow';
import { getEvents } from '../_lib/get_services';
import EventCard from '../_components/EventCard';

export default async function Page() {
 const cookieStore = cookies();

 const token = await cookieStore.get('jwt');
 //  const { data3, currentUser } = await getEvents(`فوتبال`, 1, 6, token?.value);
 console.log('token :::+++:::', token);
 const loggedIn = (await cookieStore).get('user') ? true : false;
 console.log('loggedIn ', loggedIn);
 const loggedIn2 = (await cookieStore).get('jwt') ? true : false;
 console.log('loggedIn2 ', loggedIn2);

 if (!loggedIn || !loggedIn2) {
  redirect('/login');
 }

 //

 const myEvents = await getMyEvents();
 console.log(myEvents);

 if (!loggedIn && !loggedIn2) {
  redirect('/login');
 }
 return (
  <>
   <div className=''>
    <p className='text-slate-100 bg-slate-800 w-fit h-fit  text-xs  px-2 py-1 rounded-full mt-8 m-3'>
     {' '}
     ساخته‌ام
    </p>
    <Suspense fallback={<Skeleton />}>
     <div className='overflow-x-auto'>
      <div className='inline-flex flex-nowrap '>
       {myEvents.events.eventsCreated.length ? (
        myEvents.events.eventsCreated.map((event) => {
         return <EventCard key={event.id} data={event}></EventCard>;
        })
       ) : (
        <p className='p-3 pt-3 text-slate-400'>رویداد فعالی ندارید</p>
       )}
      </div>
     </div>
    </Suspense>
    <>
     {myEvents.events.eventsIn ? (
      <Suspense fallback={<Skeleton />}>
       <p className='text-slate-100 bg-slate-800 w-fit h-fit  text-xs  px-2 py-1 rounded-full m-3 '>
        {' '}
        عضو شدم{' '}
       </p>
       <div className=' overflow-x-auto'>
        <div className=' inline-flex flex-nowrap space-x-2'>
         {myEvents.events.eventsIn.map((event) => {
          return <EventCard key={event.id} data={event}></EventCard>;
         })}
        </div>
       </div>
      </Suspense>
     ) : (
      <>
       <p className='text-slate-100 bg-slate-800 w-fit h-fit  text-xs  px-2 py-1 rounded-full m-3'>
        {' '}
        عضو شده ام{' '}
       </p>
       <p className='p-3 pt-3 text-slate-400'>
        هنوز به رویداد دیگران عضو نشده اید
       </p>
      </>
     )}
    </>
   </div>

   <p>personal records</p>
   <div className='h-56 mb-5 grid bg-zinc-400 m-4 p-2 justify-center align-middle object-center  grid-cols-5 grid-rows-5 gap-2'>
    <div className=' bg-slate-400 col-span-4 rounded-md '>1</div>
    <div className='bg-zinc-100 col-span-3 rounded-md row-span-3 col-start-2 row-start-2'>
     2
    </div>
    <div className='row-span-4 bg-slate-50 rounded-md col-start-5 row-start-1'>
     3
    </div>
    <div className=' bg-slate-200 col-span-5 rounded-md col-start-1 row-start-5'>
     4
    </div>
    <div className='row-span-3 bg-zinc-800 rounded-md col-start-1 row-start-2'>
     5
    </div>
   </div>
  </>
 );
}
