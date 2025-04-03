'use client';

export default function LoadingSpinner({
 size = 'md',
 text = 'در حال بارگذاری...',
}) {
 const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
 };

 return (
  <div className='flex flex-col items-center justify-center space-y-2'>
   <div
    className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]`}
    role='status'
   >
    <span className='!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]'>
     در حال بارگذاری...
    </span>
   </div>
   {text && <p className='text-sm text-stone-400'>{text}</p>}
  </div>
 );
}
