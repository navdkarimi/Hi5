import { getEvent } from '../_lib/get_services';

export async function generateMetadate({ params }) {
 const { eventType, city } = await getEvent(params);
 return { title: `${eventType} in ${city}` };
}
function page() {
 return <div className='m-10 p-10'>event</div>;
}

export default page;
