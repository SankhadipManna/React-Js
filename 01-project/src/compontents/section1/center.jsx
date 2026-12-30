import React from 'react'
import Left from './left.jsx'
import Right from './right.jsx'
export const center = () => {
  return (
    <div className='flex justify-between gap-5 p-6'>
      <Left />
      <Right />
    </div>
  )
}
export default center