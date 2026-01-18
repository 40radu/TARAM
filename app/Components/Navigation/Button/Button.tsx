import React from 'react'

type Props = {
  children: React.ReactNode,
  text: string,
  variant: "default" | "transparent"
}

function Button({ children, text, variant }: Props) {
  return (
    <>
      {
        (variant === "default") &&
        <div className='w-full flex px-6 py-3 justify-center items-center  gap-3 rounded-lg tracking-wide text-black bg-linear-to-r from-[#71DDAE] to-[#2A9D7A]
        sm:w-fit
        md:px-8 md:py-4'>
          {children} <p className='text-lg font-extrabold
          sm:text-[20px]
          md:text-2xl'>{text}</p>
        </div>
      }


      {
        (variant === "transparent") &&
        <div className='w-full px-6 py-3 flex justify-center items-center gap-3 rounded-lg text-green border border-green
        sm:w-fit
        md:px-8 md:py-4'>
          <p className='font-extrabold tracking-wide
          sm:text-lg 
          '>{text}</p> {children}
        </div>
      }
    </>
  )
}

export default Button