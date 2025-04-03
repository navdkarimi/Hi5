'use client';

function Error({ error, reset }) {
 return (
  <div>
   {error.message}

   <button onClick={reset}> try again </button>
  </div>
 );
}

export default Error;
