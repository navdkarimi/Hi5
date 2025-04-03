import Image from 'next/image';
import Even from './Even';

export default function EventsList() {
 return (
  <ul className='grid grid-cols-4 gap-3 m-2 '>
   {/* <Even del={4000} s={'فوتبال'}></Even>
   <Even del={3000} s={'بسکتبال'}></Even>
   <Even del={2000} s={'پینگ پنگ'}></Even>
   <Even del={4000} s={'بوکس'}></Even>
   <Even del={1000} s={'فیفا'}></Even>
   <Even del={2000} s={'مافیا'}></Even>
   <Even del={4000} s={'بدمینتون'}></Even>
   <Even del={3000} s={'والیبال'}></Even> */}

   <a href='/events?eventType=فوتبال'>
    <Image
     className={`rounded-lg    motion-preset-blur-left-md motion-delay-[100ms]`}
     width={80}
     height={80}
     alt={`فوتبال`}
     src={`/images/events/icon/فوتبال.png`}
    ></Image>
   </a>
   <a href='/events?eventType=بسکتبال'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[150ms]`}
     width={80}
     height={80}
     alt={`بسکتبال`}
     src={`/images/events/icon/بسکتبال.png`}
    ></Image>
   </a>
   <a href='/events?eventType=پینگ-پنگ'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[200ms]`}
     width={80}
     height={80}
     alt={`پینگ پنگ`}
     src={`/images/events/icon/پینگ-پنگ.png`}
    ></Image>
   </a>
   <a href='/events?eventType=فیفا'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[250ms]`}
     width={80}
     height={80}
     alt={`فیفا`}
     src={`/images/events/icon/فیفا.png`}
    ></Image>
   </a>
   <a href='/events?eventType=بدمینتون'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[300ms]`}
     width={80}
     height={80}
     alt={`بدمینتون`}
     src={`/images/events/icon/بدمینتون.png`}
    ></Image>
   </a>
   <a href='/events?eventType=بوکس'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[350ms]`}
     width={80}
     height={80}
     alt={`بوکس`}
     src={`/images/events/icon/بوکس.png`}
    ></Image>
   </a>

   <a href='/events?eventType=مافیا'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[400ms]`}
     width={80}
     height={80}
     alt={`مافیا`}
     src={`/images/events/icon/مافیا.png`}
    ></Image>
   </a>
   <a href='/events?eventType=والیبال'>
    <Image
     className={`rounded-lg motion-preset-blur-left-md motion-delay-[450ms]`}
     width={80}
     height={80}
     alt={`والیبال`}
     src={`/images/events/icon/والیبال.png`}
    ></Image>
   </a>
  </ul>
 );
}
