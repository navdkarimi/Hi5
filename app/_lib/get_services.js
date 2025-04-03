'use server';

// const url = `https://hi55.liara.run/api/v1`;
const url = `http://localhost:3000/api/v1`;
export async function getEvents(event, page = 1, limit = 6, token, city) {
 console.log('get events page and limit', token, page, limit, event, city);
 if (!city) city = 'شیراز';
 let res;
 if (token) {
  if (event) {
   res = await fetch(
    `${url}/events?${
     city ? `city=${city}` : ''
    }&eventType=${event}&page=${+page}&limit=${+limit}`,
    {
     method: 'GET',
     credentials: 'include', // This sends cookies with the request
     headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
     },
    }
   );
  } else {
   res = await fetch(`${url}/events?page=${+page}&limit=${+limit}`, {
    method: 'GET',
    credentials: 'include', // This sends cookies with the request
    headers: {
     'Content-Type': 'application/json',
     Authorization: `Bearer ${token}`,
    },
   });
  }

  console.log('if 1 :::', res);
 } else {
  if (event) {
   res = await fetch(
    `${url}/events?eventType=${event}&page=${+page}&limit=${+limit}`,
    {
     method: 'GET',
     credentials: 'include', // Ensure cookies are sent even without a token
    }
   );
   console.log('if 2 :::', res);
  } else {
   res = await fetch(`${url}/events?page=${+page}&limit=${+limit}`, {
    method: 'GET',
    credentials: 'include', // Ensure cookies are sent even without a token
   });
   console.log('if 3 :::', res);
  }
 }

 const data = await res.json();
 console.log('res is ::: ', data);
 if (data.currentUser) {
  //   (await cookieStore).set('user', data.currentUser);
  //   await cookieStore.set('user', JSON.stringify(data.currentUser), {
  //    httpOnly: true,
  //    path: '/',
  //   });
 }
 //   await new Promise((res) => setTimeout(res, 2000));

 return { data3: data.data.docs, currentUser: data.currentUser };
}

export async function getEvent(id) {
 const res = await fetch(`${url}/events/${id}`);
 const data = await res.json();

 //  await new Promise((res) => setTimeout(res, 2000));
 return data;
}
