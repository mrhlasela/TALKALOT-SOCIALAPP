import Image from 'next/image'
import profileImage1 from '../../public/wallpaper13.png'
import profileImage2 from '../../public/wallpaper14.jpg'


const Comments = () => {
  return (
      <div className="">
        {/* WRITE */}
        <div className="flex items-center gap-4">
            <Image src={profileImage1} alt="" className="w-8 h-8 rounded-full " width={32} height={32}/>
        <div className="flex-1 flex items-center justify-between bg-slate-100 rounded-xl text-sm px-6 py-2 w-full">
            <input type="text" placeholder="write a comment..." className='bg-transparent outline-none flex-1'/>
            <Image src="/emoji.png" className="cursor-pointer"width={32} height={32} alt=""/>
        </div>
        </div>
        {/* COMMENTS */}
        <div className="">
            {/* COMMENT */}
            <div className="flex gap-4 justify-between mt-6 ">
                {/* AVATAR */}
                <Image src={profileImage2}
                alt=""
                width={40}
                height={40}
                className='cursor-pointer w-10 h-10 rounded-full'/>
            {/* DESC */}
                <div className="flex flex-col gap-2">
                    <span className='font-medium'>Aubrey Graham</span>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus itaque voluptas vel saepe eius ea dolorem dolores unde odit.</p>
                    <div className="flex items-center gap-8 text-xs text-gray-500 mt-2">
                        <div className="flex items-center gap-4">
                            <Image src="/like.png" alt="" width={12} height={12} className='cursor-pointer w-4 h-4'/>
                            <span className='text-gray-300'>|</span>
                            <span className='text-gray-500'>123 Likes</span>
                        </div>
                        <div className="">Reply</div>
                    </div>
                </div>
                {/* ICON */}
                <Image 
                src="/more.png"
                alt=""
                width={16}
                height={16}
                className="cursor-pointer w-4 h-4" />
                </div>
            </div>
        </div>
      
  )
}

export default Comments
