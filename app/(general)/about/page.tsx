import { Metadata } from 'next';
import React from 'react'


export const metadata: Metadata = {
 title: 'SEO Title',
 description: 'SEO Description',
};

export default function Aboutpage() {
  return (
      <span className='text-7xl'>This is the about page.</span>
  )
}
