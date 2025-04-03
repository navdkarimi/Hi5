import Image from 'next/image';
import Link from 'next/link';
import img from '@/public/images/events/فوتبال.png';
export default function EventCard({ data }) {
 const date = new Date(data.start).toLocaleString('fa-IR', {
  day: 'numeric',
  weekday: 'short',
 });

 const hour = new Date(data.start).toLocaleString('fa-IR', {
  hour: '2-digit',
  minute: '2-digit',
 });
 return (
  <div className='scale-95 p-1 '>
   <Link
    href={`/event/${data._id}`}
    className='text-xs border bg-gray-100  border-stone-300 flex justify-center  rounded-2xl space-y-10 w-80 my-3 h-30 '
   >
    <div className='flex flex-col justify-center'>
     <Image
      className='m-4 border border-black object-cover rounded-xl  w-20'
      alt={'j'}
      width={80}
      height={80}
      src={`/images/events/icon2/${data.eventType}.png`}
     ></Image>
     <p className='text-emerald-600 text-xs  absolute place-self-center translate-y-11 bg-slate-100 px-1 rounded-full'>
      {' '}
      دوستانه
     </p>
    </div>
    {/* <p>{data.eventType}</p> */}

    <div className='grow font-extralight'>
     <div className='flex text-stone-950 font-medium  space-y-1 pt-2 translate-y-[-25px] flex-col flex-wrap'>
      <p className='uppercase bg-stone-700  rounded-3xl pt-2 px-3 py-1 w-fit text-stone-100'>
       {data.eventType}
      </p>
      <p className=' m-1 px-1 pt-2'>
       {data.numberNeed ? 'افراد مورد نیاز' : ''}
       <span
        className={`  text-teal-100 px-1  pt-1 m-1   rounded-md ${
         data.numberNeed ? 'bg-teal-500' : 'bg-rose-500'
        }`}
       >
        {data.numberNeed ? data.numberNeed : 'تکمیل'}
       </span>
      </p>
      <p className=''> شهر : {data.city}</p>
      <p className=''>تاریخ : {date}</p>
      <p className=''> شروع : {hour} </p>
     </div>
    </div>
    <div className='mx-3 self-center w-20 translate-y-[-15px]'>
     <p className='text-stone-700 font-normal border border-stone-200 px-4 py-2 pt-3 shadow-inner bg-white rounded-xl  text-base  btns btnOverView btn--green btn--small'>
      جزئیات{' '}
     </p>
    </div>
   </Link>
  </div>
 );
}

// li(class='text-xs border bg-gray-50  border-stone-200 flex justify-center  rounded-2xl space-y-10 w-full my-3 h-40')
//                         img(class=' m-4 border border-black object-cover rounded-xl  w-20 ' src=`/img/events/icon/${event.eventType}.png`, alt=`${event.eventType} در ${event.city}`)
//                         //- img(class=' m-4 border border-black object-cover rounded-xl  w-20 ' src=`/img/events/${event.eventType}-${Math.floor(Math.random()*3)+1}.png`, alt=`${event.eventType} در ${event.city}`)
//                         div(class='grow font-extralight')
//                             div(class='flex text-stone-950 font-medium  space-y-1 pt-2 translate-y-[-25px] flex-col flex-wrap')
//                                 p(class=' uppercase bg-stone-700  rounded-3xl pt-2 px-3 py-1 w-fit text-stone-100')=event.eventType

//                                     if event.numberNeed===0
//                                         h4(class='text-red-500 w-fit rounded-md bg-red-100 px-1 py-1')=`تکمیل `
//                                     else
//                                         h4(class='')=`افراد مورد نیاز: `
//                                             span(class='text-teal-100 px-2 pt-1 m-1 rounded-md bg-teal-500')=`${event.numberNeed}`
//                                 p(class='')=`شهر  ${event.city}`

//                                 p(class=' text-xs ')
//                                 //- p(class=' text-xs ')=`${(event.joined.length)+event.numberWeAre} نفریم و ${event.numberNeed} نفر دیگر میخواهیم`
//                                 p(class=' text-xs ')=event.start.toLocaleString('fa-IR',{day:'numeric',weekday:'short'})
//                                 p(class='')=`ساعت : ${event.start.toLocaleString('fa-IR',{hour:'2-digit',minute:'2-digit'})}`
//                                 //- span(class='text-teal-600 text-base')=` : ${event.start.toLocaleString('fa-IR',{hour:'2-digit',minute:'2-digit'})}`
//                         div(class='self-center w-24 translate-y-[-10px] ')
//                             a( class=' text-stone-700 font-normal border border-stone-200 px-5 py-2 pt-3 shadow-inner bg-white rounded-xl  text-base  btns btnOverView btn--green btn--small' href=`events/${event.id}`)='جزئیات'
