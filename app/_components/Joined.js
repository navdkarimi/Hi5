import Image from 'next/image';

function Joined({ user }) {
 return (
  <div className='flex flex-col text-slate-800 mb-7 items-center border border-slate-800 gap-1 p-1 m-1 rounded-md '>
   <div className='flex h-20 w-20 m-1 relative rounded-full flex-col'>
    <Image
     fill
     className='rounded-full   p-[2px] border-opacity-75  border border-stone-600'
     src={`/images/users-profile/${
      user.phoneNumber ? 'default' : 'default.jpg'
     }.jpg`}
     alt={user.phoneNumber}
    ></Image>
   </div>
   <p>{user.phoneNumber}</p>
   <p>{user.name}</p>
  </div>
 );
}

export default Joined;
