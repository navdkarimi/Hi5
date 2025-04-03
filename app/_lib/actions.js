'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// const url = `https://hi55.liara.run/api/v1`;
const url = `http://localhost:3000/api/v1`;
export async function logIn(previousState, formData) {
 try {
  const cookieStore = await cookies();
  if ((await cookieStore).get('user') || (await cookieStore).get('jwt')) {
   redirect('/');
  }
 } catch (er) {
  console.log(er);
 }

 const email = formData.get('email');
 const password = formData.get('password');
 const data = { email, password };
 console.log('data is ', data);

 try {
  const response = await fetch(`${url}/users/login`, {
   method: 'POST',
   credentials: 'include',
   headers: {
    'Content-Type': 'application/json',
   },
   body: JSON.stringify(data),
  });
  console.log('response is', response);

  const d = await response.json();
  console.log('response is 2', data);

  const user = JSON.stringify(d.user);
  console.log('user ss', user);

  console.log('+++++++++++++d is++++++++++', d);
  if (d.status === 'ERROR') {
   return { message: d.message, status: d.status };
  }
  if (d.status === 'success') {
   (await cookieStore).set('jwt', d.token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
   });

   (await cookieStore).set('user', user, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
   });
   return d;
  }
 } catch (error) {
  console.error('Error logging in:', error);
  // Handle the error appropriately, e.g., show an error message to the user
 }
}

export async function signUp(previousState, formData) {
 const cookieStore = cookies();
 try {
  const name = formData.get('name');
  const email = formData.get('email');
  const referal = Number(formData.get('referal'));
  const password = formData.get('password');
  const passwordConfirm = formData.get('passwordConfirm');
  const phoneNumber = formData.get('phoneNumber');
  const province = formData.get('province');
  const city = formData.get('city');
  const data = {
   name,
   email,
   password,
   passwordConfirm,
   phoneNumber,
   province,
   city,
   referal,
  };

  const response = await fetch(`${url}/users/signup`, {
   method: 'POST',
   credentials: 'include',
   headers: {
    'Content-Type': 'application/json',
   },
   body: JSON.stringify(data),
  });
  //  if (!response.ok) {
  //   throw new Error('couldnt sign up');
  //  }
  const d = await response.json();
  //  if (d.message.startWith('E11000')) {
  //   console.log('user already exists');
  //   alert('user already exists');
  //   return;
  //  }
  if (d.status === 'success') {
   const u = d.user;
   console.log(u);

   (await cookieStore).set('jwt', d.token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
   });
   (await cookieStore).set('user', JSON.stringify(d.user), {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
   });

   return d;
  } else {
   console.log('error signing up', d.message);
   console.log('d is', d);
   return { error: { d } };
  }
 } catch (error) {
  console.log(error);
 }
 //  const send = await fetch(POST, '/users/signup');
}

export async function joinEvent(id) {
 const cookieStore = cookies();
 const token = await cookieStore.get('jwt');
 //  console.log('token is ====', token);

 try {
  const response = await fetch(`${url}/events/${id}/join`, {
   method: 'PATCH',
   credentials: 'include',
   headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token?.value}`,
   },
  });

  const data = await response.json();
  console.log(data);
  console.log(data.message);

  return data;
 } catch (error) {
  console.error('Error joining event:', error.message);
 }

 //  console.log(data);
}

export async function getMyEvents() {
 const cookieStore = cookies();
 const token = await cookieStore.get('jwt');

 const data = await fetch(`${url}/events/my-events`, {
  method: 'GET',
  credentials: 'include', // This sends cookies with the request
  headers: {
   'Content-Type': 'application/json',
   Authorization: `Bearer ${token?.value}`,
  },
 });
 const response = await data.json();
 console.log(response);

 return response;
}

export async function createEvent(formData) {
 const cookieStore = await cookies();

 const token = cookieStore.get('jwt');
 const user = cookieStore.get('user').value;
 console.log('user', user);
 //here create the logic for setting the city of event to location of the user

 //

 const eventType = formData.get('eventType');
 const entryPrice = formData.get('entryPrice');
 const numberWeAre = formData.get('numberWeAre');
 const city = formData.get('city');
 const numberNeed = formData.get('numberNeed');
 const location = formData.get('location');
 const start = formData.get('start');
 const end = formData.get('end');
 const data = {
  eventType,
  entryPrice,
  numberWeAre,
  city,
  numberNeed,
  location,
  start,
  end,
 };
 console.log(data);

 try {
  const response = await fetch(`${url}/events`, {
   method: 'POST',
   credentials: 'include',
   headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token?.value}`,
   },
   body: JSON.stringify(data),
  });
  const d = await response.json();
  console.log(d);
  return d;
 } catch (error) {
  console.error('Error creating event:', error.message);
 }
}

export async function verifyOTP(otp) {
 const cookieStore = cookies();
 const user = await cookieStore.get('user');
 try {
  const response = await fetch(`${url}/users/verify-otp`, {
   method: 'POST',
   credentials: 'include',
   headers: {
    'Content-Type': 'application/json',
   },
   body: JSON.stringify({ phoneNumber: otp, user }),
  });

  const d = await response.json();
  console.log('ssssssss', d);
  if (d.status === 'success') {
   console.log('verified');
   return d;
  } else {
   console.log('error verifying otp', d.message);
  }
 } catch (error) {
  console.error('Error verifying OTP:', error);
 }
}
