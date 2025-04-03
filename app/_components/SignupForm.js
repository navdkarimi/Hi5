'use client';

import { useActionState } from 'react';
import { signUp } from '../_lib/actions';
import ProvinceInput from './ProvinceInput';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

function SignupForm({ referal }) {
 const [error, action, isPending] = useActionState(signUp, null);
 console.log('error', error);
 if (error?.status === 'success') {
  toast('اطلاعات ثبت شد');
  toast('شماره ارسال شده را وارد کنید');
  redirect('/otp');
 }
 return (
  <div className='flex motion-blur-in-sm flex-col rounded-xl h-auto border border-stone-600 pb-4 mb-10 border-dotted'>
   <form action={action} className='p-4 flex flex-col'>
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>نام / نشان</p>
    <input
     name='name'
     placeholder='نوید'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     required
    />
    <ProvinceInput />
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>
     شماره همراه
     <span className='text-xs'> (اعداد انگلیسی )</span>
    </p>
    <input
     name='phoneNumber'
     placeholder='09021228020'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     required
    />
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>رمز عبور</p>
    <input
     name='password'
     type='password'
     placeholder='********'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     required
    />
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>تکرار رمز عبور</p>
    <input
     name='passwordConfirm'
     type='password'
     placeholder='********'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     required
    />
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>ایمیل</p>
    <input
     name='email'
     type='email'
     placeholder='navid@gmail.com'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     required
    />
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>
     شماره تلفن دعوت کننده
    </p>
    <input
     name='referal'
     type='phone'
     defaultValue={referal || ''}
     placeholder='هرکدام از شما 20 امیتیاز میگیرد'
     className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
    />
    <button
     type='submit'
     disabled={isPending}
     className={`border border-slate-50 rounded-md p-2 m-2 ${
      isPending ? 'opacity-50 cursor-not-allowed' : ''
     }`}
    >
     {isPending ? 'در حال ثبت نام...' : 'Create Account'}
    </button>
   </form>
  </div>
 );
}

export default SignupForm;
