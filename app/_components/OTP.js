'use client';

import { useState } from 'react';

import {
 InputOTP,
 InputOTPGroup,
 InputOTPSlot,
} from '@/components/ui/input-otp';
import { verifyOTP } from '../_lib/actions';
import { redirect } from 'next/dist/server/api-utils';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export function InputOTPControlled() {
 const router = useRouter();
 const [value, setValue] = useState('');
 const handleSubmit = async function () {
  if (value.length != 4) return;
  const data = await verifyOTP(value);
  console.log('data', data);
  if (data?.status === 'success') {
   toast.success('تایید شد');
   router.push('/');
   router;
  } else {
   toast.error('تایید شد');
   alert('failed');
  }
 };
 return (
  <div
   dir='ltr'
   className=' scale-150 text-white flex flex-col justify-center items-center space-y-2'
  >
   <div className='flex flex-col justify-center items-center'>
    <h1 className='text-lg'>کد تایید</h1>
    <InputOTP maxLength={4} value={value} onChange={(value) => setValue(value)}>
     <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
      <InputOTPSlot index={2} />
      <InputOTPSlot index={3} />
     </InputOTPGroup>
    </InputOTP>
   </div>

   <button
    onClick={handleSubmit}
    className='  w-auto h-auto px-2 bg-teal-900 py-2 bg-primary rounded-md text-white'
   >
    {' '}
    verify{' '}
   </button>
  </div>
 );
}
