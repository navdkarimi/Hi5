'use client';
import Link from 'next/link';
import JoinButton from './JoinButton';
import {
 TelegramIcon,
 TelegramShareButton,
 WhatsappIcon,
 WhatsappShareButton,
} from 'next-share';

function EventFooter({ data }) {
 return (
  <div className='sticky text-slate-800 bottom-0 flex flex-row justify-around items-center bg-slate-100 z-10  h-24 w-full '>
   <div className=' rounded-md  text-center'>
    {/* <p className='text-white translate-y-4 align-middle text-center self-center item- '>
     عضویت
    </p> */}
    <JoinButton eventId={data.joined._id} />
   </div>
   <Link href={'/'}> خانه </Link>
   <div>
    <WhatsappShareButton
     separator=' ❤️ ⚽ 🏀 '
     title={`لینک رویداد `}
     url={window.location.href}
    >
     <WhatsappIcon size={32} borderRadius='20'></WhatsappIcon>
    </WhatsappShareButton>
   </div>
  </div>
 );
}

export default EventFooter;
