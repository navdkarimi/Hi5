'use client';

import { useEffect, useState } from 'react';
import { getEvents } from '../_lib/get_services';
import { useInView } from 'react-intersection-observer';
import EventCard from './EventCard';

function InfinityScroll({ data, eventType, children }) {
 const [events, setEvents] = useState(data);
 const [hasMore, setHasMore] = useState(true);
 const [page, setPage] = useState(2);
 const [ref, inView] = useInView({ threshold: 0.3, rootMargin: '2000px' });

 async function loadMoreEvents() {
  console.log('page', page);

  const next = page + 1;
  const evs = await getEvents(eventType, page, 10);

  if (evs?.length) {
   setPage((page) => (page += 1));
   setEvents((events) => [...events, ...evs]);
   setEvents((events) =>
    events.filter((value, index, self) => {
     return self.indexOf(value) === index;
    })
   );
   console.log(events);
  }
 }
 useEffect(() => {
  if (inView && events.length > 0 && hasMore) {
   loadMoreEvents();
   if (events.length < 10) {
    setHasMore(false);
   }
  }
 }, [inView]);
 console.log('data ', data);

 return (
  <div className='justify-center flex flex-col'>
   <div className='flex flex-col space-x-2'>
    {events.data3.map((event) => {
     return <EventCard key={event._id} data={event}></EventCard>;
    })}
   </div>
   <p
    ref={ref}
    className='bg-teal-300 w-fit px-2 py-1 place-self-center rounded-xl '
   >
    All Loaded
   </p>
  </div>
 );
}

export default InfinityScroll;
