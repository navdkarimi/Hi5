import React from 'react';

const InvertedBorderBoxes = () => {
 return (
  <div className='p-10'>
   <div title='base' className='bg-slate-300 w-44 h-24 rounded-md'>
    <div
     title='emptySpace'
     className='bg-slate-200 transpare rounded-bl-md  w-12 h-8'
    >
     <div className='bg-slate-300 w-4 h-8 translate-x-[-3.0rem]  shadow-[0px_-10px_0px_0px_#e5e7eb]  rounded-tr-md '></div>
     <div className='bg-slate-300 w-4 h-8 translate-y-[0.0rem]  shadow-[0px_-10px_0px_0px_#e5e7eb]  rounded-tr-md '></div>
    </div>
   </div>
  </div>
 );
};

export default InvertedBorderBoxes;
