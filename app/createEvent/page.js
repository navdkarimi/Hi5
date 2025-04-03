'use client';

import { useState } from 'react';
import { createEvent } from '../_lib/actions';
import { DatePicker } from 'zaman';

const CreateEventPage = function () {
 //  const cookieStore = cookies();
 //  const token = await cookieStore.get('jwt');
 const [date, setDate] = useState('');

 return (
  <div className='bg-stone-900 items-center pt-10 flex flex-col w-full center h-full'>
   <div className='flex motion-blur-in-sm flex-col rounded-xl h-full border w-3/4  border-stone-600 border-dotted'>
    <form action={createEvent} className='p-4 h-full flex flex-col'>
     <label className='pb-2 font-thin text-sm text-stone-300 pr-2'>
      نوع رویداد
     </label>
     <select
      id='eventType'
      name='eventType'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
     >
      <option value='فیفا'>فیفا</option>
      <option value='فوتبال'>فوتبال</option>
      <option value='بسکتبال'>بسکتبال</option>
      <option value='مافیا'>مافیا</option>
      <option value='PES' disabled={false}>
       PES
      </option>
      <option value='والیبال' disabled={true}>
       والیبال
      </option>
     </select>
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='numberWeAre'
     >
      چند نفر هستید
     </label>
     <input
      id='numberWeAre'
      name='numberWeAre'
      type='number'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
      placeholder='10'
      required
     />
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='numberNeed'
     >
      چند نفر میخواید
     </label>
     <input
      id='numberNeed'
      name='numberNeed'
      type='number'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
      placeholder='5'
      required
     />
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='location'
     >
      شهر و آدرس
     </label>
     <input
      id='location'
      name='location'
      type='text'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
      placeholder='شیراز-پا....'
      required
     />
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='summary'
     >
      توضیحات مورد نیاز
     </label>
     <textarea
      id='summary'
      name='summary'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md h-36'
      placeholder='الزامات ، قوانین ، مبلغ دنگ و ....'
      required
     ></textarea>
     <div className='text-slate-800 flex flex-col w-full'>
      <label
       className='pb-2 font-thin text-sm text-stone-300 pr-2'
       htmlFor='start'
      >
       تاریخ
      </label>

      <DatePicker onChange={(e) => setDate(e.value)} />
      {date ? (
       <input
        name='date'
        hidden='true'
        value={new Date(date).toLocaleDateString('fa-IR')}
       ></input>
      ) : (
       ''
      )}
     </div>
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='end'
     >
      ساعت شروع
     </label>
     <input
      id='ُstart'
      name='start'
      type='time'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
      required
     />
     <label
      className='pb-2 font-thin text-sm text-stone-300 pr-2'
      htmlFor='end'
     >
      ساعت پایان
     </label>
     <input
      id='end'
      name='end'
      type='time'
      className='transition-all duration-300 focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-800 text-stone-300 rounded-md'
      required
      step={900}
     />
     <button
      type='submit'
      className='border border-slate-50 rounded-md p-2 m-2'
     >
      ساخت رویداد
     </button>
    </form>
   </div>
  </div>
 );
};

export default CreateEventPage;
