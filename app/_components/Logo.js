import Image from 'next/image';
import logo from '@/public/images/hand.png';

function Logo() {
 return (
  <Image alt='logo hi5' src={logo} height={30} quality={20} width={30}></Image>
 );
}

export default Logo;
