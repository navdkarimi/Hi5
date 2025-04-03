import Image from 'next/image';

// import { s } from "../../public/images/events/";
function Even({ s, del }) {
 console.log('s --------------------is', s);
 console.log('/../public/images/events/icon/football.png');

 return (
  //   <li className='h-14 w-full rounded-md bg-slate-500'>
  <Image
   className={`rounded-lg motion-preset-fade motion-delay-[${del}ms]`}
   width={80}
   height={80}
   alt={`${s}`}
   src={`/images/events/icon/${s}.png`}
  ></Image>
  //   {/* </li> */}
 );
}

export default Even;
