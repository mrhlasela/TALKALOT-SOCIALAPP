import Image from 'next/image'
import React from 'react'
import Comments from './Comments'

const Post = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* USER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Image src="https://c4.wallpaperflare.com/wallpaper/846/662/475/nature-forest-trees-fall-wallpaper-preview.jpg" alt="" className="w-10 h-10 rounded-full" width={140} height={140}/>
            <span className="font-medium">Jack Bright</span>
        </div>
            <Image src="/more.png" alt="" className="" width={16} height={16}/>
      </div>
      {/* DESC */}
      <div className="flex flex-col gap-4 ">
        <div className="w-full min-h-96 relative">
            <Image src="https://c1.wallpaperflare.com/preview/960/628/905/grass-cloud-sky-dark.jpg" 
            alt="" 
            fill
            className='object-cover rounded-md'/>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum nulla doloremque modi molestiae dolores voluptates vitae quo! Nobis magnam quod necessitatibus eveniet quaerat libero consequuntur.
           Perspiciatis omnis aspernatur cupiditate sint.
           </p>
      </div>
      {/* INTERACTION */}
      <div className="flex items center justify-between text-sm">
        <div className="flex gap-8">
          <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-xl">
            <Image src="/like.png" alt="" className='cursor-pointer' width={20} height={20}/>
            <span className="text-gray-300">|</span>
            <span className="text-gray-300">123 </span><span className='hidden md:inline'>Likes</span>
          </div>
          <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-xl">
            <Image src="/comment.png" alt="" className='cursor-pointer' width={16} height={16}/>
            <span className="text-gray-300">|</span>
            <span className="text-gray-300">123 </span><span className='hidden md:inline'>Comments</span>
          </div>
        </div>

        <div className="">
          <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-xl">
            <Image src="/share.png" alt="" className='cursor-pointer' width={16} height={16}/>
            <span className="text-gray-300">|</span>
            <span className="text-gray-300">123 </span><span className='hidden md:inline'>Shares</span>
          </div>
        </div>
      </div>
      <Comments />
    </div>
  )
}

export default Post
