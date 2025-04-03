'use client';
import { useState } from 'react';

function ProvinceInput() {
 const [province, setProvince] = useState('');
 const [city, setCity] = useState('');

 const provinces = {
  فارس: ['شیراز', 'مرودشت', 'جهرم', 'فسا', 'لار'],
  طهران: [
   'طهران',
   'ورامین',
   'ری',
   'اسلامشهر',
   'پاکدشت',
   'بهارستان',
   'قدس',
   'شهریار',
  ],
  // Add more provinces and their respective cities here
 };

 const handleProvinceChange = (event) => {
  setProvince(event.target.value);
  setCity(''); // Reset city when province changes
 };

 const handleCityChange = (event) => {
  setCity(event.target.value);
 };
 return (
  <div>
   <select
    name='province'
    id='province'
    className='transition-all  w-fit duration-300  focus:translate-x-2 mb-3 p-2 placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
    value={province}
    onChange={handleProvinceChange}
   >
    <option value=''>استان</option>
    {Object.keys(provinces).map((prov) => (
     <option key={prov} value={prov}>
      {prov}
     </option>
    ))}
   </select>

   {province && (
    <select
     name='city'
     id='city'
     className='transition-all p-2 mr-6 w-fit duration-300  focus:translate-x-2 mb-3  placeholder:text-xs placeholder:text-stone-600 text-xs bg-opacity-5 bg-stone-200 rounded-md'
     value={city}
     onChange={handleCityChange}
    >
     <option value=''>شهر</option>
     {provinces[province].map((cty) => (
      <option key={cty} value={cty}>
       {cty}
      </option>
     ))}
    </select>
   )}
  </div>
 );
}

export default ProvinceInput;
