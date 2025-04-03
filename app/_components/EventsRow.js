import EventCard from './EventCard';
import { getEvents } from '@/app/_lib/get_services';

export const revalidate = 120;

export default async function EventsRow({ eventType, token }) {
 //  console.log('event type', eventType);
 let data1;
 if (eventType) {
  data1 = await getEvents(eventType, 1, 6, token);
 } else {
  data1 = await getEvents(null, 1, 6, token);
 }

 //  console.log('data1', data1);

 return (
  <div className='overflow-x-auto'>
   <div className='inline-flex flex-nowrap space-x-2'>
    {data1.data3.map((event) => {
     return <EventCard key={event.id} data={event}></EventCard>;
    })}
   </div>
  </div>
 );
}
