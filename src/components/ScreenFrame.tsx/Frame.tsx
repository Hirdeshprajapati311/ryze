import type React from "react";


type FrameProps = {
  title: string;
  screen: React.ReactNode
}

const Frame = ({ title, screen }: FrameProps) => {
  return (
    <div className='h-[85vh] max-w-xs w-full shadow-[0_0_2px_rgba(0,0,0,0.25)]   relative rounded-[2.5rem]'>

      <div className='absolute top-0 right-0 left-0 h-[8%] bg-linear-to-b via-black/90 from-black to-transparent rounded-t-4xl'>

        <div className='flex justify-center items-center font-horseland text-white p-2'>
          {title}
        </div>
      </div>

      <div className='h-full pt-[8%] pb-2'>{screen}</div>


      <div className='bottom-0 left-7 right-7 absolute h-[2px] bg-orange-600'></div>

    </div>
  );
}

export default Frame;
