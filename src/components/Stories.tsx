import Image from 'next/image'
import React from 'react'
import wallpaper1 from '../../public/wallpaper1.jpg'
import wallpaper2 from '../../public/wallpaper2.jpeg'
import wallpaper3 from '../../public/wallpaper3.jpg'
import wallpaper4 from '../../public/wallpaper4.jpg'
import wallpaper5 from '../../public/wallpaper5.jpg'
import wallpaper6 from '../../public/wallpaper6.jpg'

const Stories = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md overflow-scroll text-xs scrollbar-hide">
      <div className="flex gap-8 w-max">
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src="https://c4.wallpaperflare.com/wallpaper/435/554/322/lamborghini-urus-wallpaper-preview.jpg"
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Ricky</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper1}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Joe</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper2}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Patrick</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper3}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Steve</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper4}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Susan</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper5}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Lucas</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src={wallpaper6}
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Peter Parker</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src="https://c4.wallpaperflare.com/wallpaper/435/554/322/lamborghini-urus-wallpaper-preview.jpg"
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Ricky</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
            <Image src="https://c4.wallpaperflare.com/wallpaper/435/554/322/lamborghini-urus-wallpaper-preview.jpg"
             alt="" width={180} height={120} className="w-20 h-20 rounded-full ring-2 ring-blue-500 " />
            <span className="font-medium">Ricky</span>
        </div>
      </div>
    </div>
  )
}

export default Stories
