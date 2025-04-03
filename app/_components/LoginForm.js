'use client';

import { redirect } from 'next/navigation';
import { logIn } from '../_lib/actions';
import { useActionState } from 'react';
import toast from 'react-hot-toast';

function LoginForm() {
 const [state, action, isPending] = useActionState(logIn, null);

 if (state?.status === 'success') {
  console.log('sssstatttte', state);
  toast.success('ورود موفقیت آمیز');
 }
 if (state?.status === 'ERROR') toast.error(`${state.message}`);
 return (
  <div className='flex motion-blur-in-sm flex-col rounded-xl h-auto border border-stone-600 pb-4 mb-10 border-dotted'>
   <form action={action} className='p-4 flex flex-col'>
    <p className='pb-2 font-thin text-sm text-stone-300 pr-2'>ایمیل</p>
    <input
     name='email'
     type='email'
     placeholder='navid@gmail.com'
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
    <button
     type='submit'
     disabled={isPending}
     className={`border border-slate-50 rounded-md p-2 m-2 ${
      isPending ? 'opacity-50 cursor-not-allowed' : ''
     }`}
    >
     {isPending ? 'در حال ورود...' : 'ورود به حساب'}
    </button>
   </form>
  </div>
 );
}
export default LoginForm;
