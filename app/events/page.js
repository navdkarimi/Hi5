import { Suspense } from 'react';
import Skeleton from '../_components/Skeleton';
import EventsRow from '../_components/EventsRow';
import { getEvents } from '../_lib/get_services';
import EventsColumn from '../_components/EventsColumn';

export default async function Page({ searchParams }) {
 const params = searchParams?.eventType || '';
 console.log('param is', params);
 console.log(searchParams);
 const data3 = await getEvents(params, 1, 10);

 return (
  <div className='mt-6'>
   <Suspense fallback={<Skeleton />}>
    {/* <EventsRow eventType={`فوتبال`}></EventsRow> */}
    <EventsColumn data3={data3} eventType={params}>
     {' '}
    </EventsColumn>
   </Suspense>
  </div>
 );
}
