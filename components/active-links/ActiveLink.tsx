'use client';

import Link from "next/link";

import style from './ActiveLink.module.css';
import { usePathname } from "next/navigation";

interface props {
  text: string;
  path: string;
}


export const ActiveLink = ({ text, path }: props) => {
  
  const pathName = usePathname();

    return (
    <Link 
    href={path} className={`${style.link} ${ (pathName === path) ? style['active-link'] : '' }`}>
      {text}
    </Link>
  )
}
