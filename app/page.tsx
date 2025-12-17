import React from 'react'
import Link from "next/link"

const page = () => {
  return (
    <div className='text-center pt-9 mt-9'>
      <button className='bg-black text-white px-4 py-2 rounded'>
        <Link href="/registration">Let's Go For Registration</Link>
      </button>
      <h1 className='text-3xl font-bold mt-5 mb-5'>Registration Form Page</h1>
    </div>
  )
}

export default page
