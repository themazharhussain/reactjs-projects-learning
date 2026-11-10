import React from 'react'

function Logo({ width = '100px' }) {
  return (
    <div style={{ width }} className='font-extrabold tracking-tight text-xl leading-none whitespace-nowrap'>
      Mega<span className='text-blue-600'>Blog</span>
    </div>
  )
}

export default Logo
