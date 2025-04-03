'use client';

import { joinEvent } from '@/app/_lib/actions';
import { redirect } from 'next/navigation';
import { useActionState } from 'react';
import toast from 'react-hot-toast';

const JoinButton = ({ eventId }) => {
 const submitHandler = async () => {
  const data = await joinEvent(eventId);
  console.log(data);
  if (data.status === 'success') {
   toast.success('با موفقیت عضو شدید');
   redirect('/blog');
  }
  if (data.message === 'you can not join the event you have already joined') {
   toast.error('شما قبلا به این رویداد پیوسته اید', {
    position: 'top-center',
   });
  } else {
   toast(data.message);
  }
 };
 const [error, action, isPending] = useActionState(submitHandler);
 if (isPending) toast.loading('در حال بررسی', { duration: 1500 });

 return (
  <form action={action}>
   <button
    className={`items-center align-middle text-white text-center w-32 rounded-md ${
     isPending ? 'bg-zinc-600' : 'bg-teal-600'
    }   h-14`}
    disabled={isPending}
   >
    {`عضویت `}
   </button>
  </form>
 );
};

export default JoinButton;
