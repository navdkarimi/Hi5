'use client';

import { DatePicker } from 'zaman';
function Cal() {
 return <DatePicker onChange={(e) => console.log(e.value)} />;
}

export default Cal;
