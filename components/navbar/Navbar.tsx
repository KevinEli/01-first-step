import { HomeIcon } from '@primer/octicons-react'
import Link from 'next/link'
import React from 'react'
import { ActiveLink } from '@/components';

const navItems = [
  { text: 'About', path: '/about' },
  { text: 'Pricing', path: '/pricing' },
  { text: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  return (
    <nav className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded' >
      <Link href={'/'}>
      <HomeIcon size={20} className='inline mr-1' />
        <span>Home</span>
      </Link>
      <div className="flex flex-1"></div>
      
        {navItems.map((item) => (
            <ActiveLink key={item.path} {...item } />
        ))}
    </nav>
  )
}
