import { getEvents } from '../_lib/get_services';
import EventCard from './EventCard';
import InfinityScroll from './InfinityScroll';
// import { useEffect, useRef, useState } from 'react';
// import { useInView } from 'react-intersection-observer';
// import InfinityScroll from './InfinityScroll';

async function EventsColumn({ data3, eventType = '' }) {
 //this is the working code
 //  console.log('event type', eventType);
 //  let data1;
 //  if (eventType) {
 //   data1 = await getEvents(eventType, 3, 4);
 //  }
 //  console.log('data1', data1);
 //  return (
 //   <div className='overflow-x-auto'>
 //    <div className='flex flex-col space-x-2'>
 //     {data1.map((event) => {
 //      return <EventCard key={event._id} data={event}></EventCard>;
 //     })}
 //    </div>
 //   </div>
 //  );

 return (
  <div>
   <InfinityScroll data={data3} eventType={eventType} />
  </div>
 );
}

export default EventsColumn;
