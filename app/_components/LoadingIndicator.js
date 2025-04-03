const LoadingIndicator = () => (
 <div className='flex justify-start mb-4'>
  <div className='bg-gray-200 p-3 rounded-lg'>
   <div className='flex space-x-2'>
    <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce'></div>
    <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100'></div>
    <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200'></div>
   </div>
  </div>
 </div>
);
