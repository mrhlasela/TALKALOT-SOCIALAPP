import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const UserInfoCard = ({userId}:{userId:string}) => {
    const today = new Date()
  return (
    <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4'>
    {/* TOP */}
    <div className="flex justify-between items-center font-medium">
      <span className="text-gray-500">User Information</span>
      <Link href='' className="text-blue-500 text-xs">See all</Link>
    </div>
    {/* BOTTOM */}
    <div className="flex flex-col gap-4 text-gray-500">
    <div className="flex items-center gap-2">
        <span className='text-xl text-black '>Denzel Hlasela</span>
        <span className='text-sm'>@denzehlasela</span>
    </div>
        <p>
           Computer Engineering Student at Midlands State University
        </p>
        <div className="flex items-center gap-2">
            <Image 
            src="/map.png"
            alt=""
            width={16}
            height={16}/>
            <span>Living in Harare, Zimbabwe</span>
        </div>
        <div className="flex items-center gap-2">
            <Image 
            src="/school.png"
            alt=""
            width={16}
            height={16}/>
            <span>Went to Midlands University</span>
        </div>
        <div className="flex items-center gap-2">
            <Image 
            src="/work.png"
            alt=""
            width={16}
            height={16}/>
            <span>Works for The WWE</span>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex gap-1 items-center">
                <Image 
                src="/link.png"
                alt=""
                width={16}
                height={16}/>
                <Link href="https://github.com/mrhlasela" className='text-blue-500 font-medium'>
                    github
                </Link>
            </div>
            <div className="flex items-center gap-1">
            <Image 
                src="/date.png"
                alt=""
                width={16}
                height={16}/>
                <span>Joined {today.toLocaleDateString()}</span>
            </div>
        </div>
    <button className="bg-blue-500 text-white text-sm rounded-md p-2">Follow</button>
        <span className="text-red-400 self-end text-xs cursor-pointer">Block User</span>
    </div>
    </div>
  )
}

export default UserInfoCard
