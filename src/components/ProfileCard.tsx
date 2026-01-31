import Image from 'next/image'
import React from 'react'

const ProfileCard = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-6">
      <div className="h-20 relative">
        <Image src="https://png.pngtree.com/background/20230616/original/pngtree-faceted-abstract-background-in-3d-with-shimmering-iridescent-metallic-texture-of-picture-image_3653595.jpg"
         alt="" fill className="rounded-md" />
        <Image src="https://c4.wallpaperflare.com/wallpaper/872/505/291/bmw-bmw-m4-car-cyan-wallpaper-preview.jpg" alt="" width={120} height={120} className="rounded-full w-12 h-12 absolute left-0 right-0 m-auto -bottom-6 ring-1 ring-white z-10 object-cover" />
      </div>
      <div className="h-20 flex flex-col gap-2 items-center">
        <span className='font-semibold'>Denzel Hlasela</span>
        <div className="flex items-center gap-4">
          <div className="flex">
            <Image 
            src="https://c4.wallpaperflare.com/wallpaper/786/670/384/night-artwork-futuristic-city-science-fiction-wallpaper-preview.jpg"
            alt=""
            width={12}
            height={12}
            className='rounded-full object-cover w-3 h-3 absolute left-0 right-0 m-auto -bottom-6 right-1 ring-white z-10' />
            <Image 
            src="https://c4.wallpaperflare.com/wallpaper/786/670/384/night-artwork-futuristic-city-science-fiction-wallpaper-preview.jpg"
            alt=""
            width={12}
            height={12}
            className='rounded-full object-cover w-3 h-3 absolute left-0 right-0 m-auto -bottom-6 right-1 ring-white z-10' />
            <Image 
            src="https://c4.wallpaperflare.com/wallpaper/786/670/384/night-artwork-futuristic-city-science-fiction-wallpaper-preview.jpg"
            alt=""
            width={12}
            height={12}
            className='rounded-full object-cover w-3 h-3 absolute left-0 right-0 m-auto -bottom-6 right-1 ring-white z-10' />
            <Image 
            src="https://c4.wallpaperflare.com/wallpaper/786/670/384/night-artwork-futuristic-city-science-fiction-wallpaper-preview.jpg"
            alt=""
            width={12}
            height={12}
            className='rounded-full object-cover w-3 h-3 absolute left-0 right-0 m-auto -bottom-6 right-1 ring-white z-10' />
          </div>
          <span className="text-xs text-gray-500">500 Followers</span>
        </div>
        <button className='bg-blue-500 text-white text-xs p-2 rounded-md'>My Profile</button>
      </div>
    </div>
  )
}

export default ProfileCard
