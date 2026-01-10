import type React from "react";


type FrameProps = {
  title: string;
  screen: React.ReactNode
}

const Frame = ({ title, screen }: FrameProps) => {
  return (
    <div className='aspect-[9/18.5] z-100 object-contain max-w-[clamp(160px,22vw,280px)] w-full shadow-[0_0_2px_rgba(0,0,0,0.25)]   relative rounded-[clamp(24px,6vw,40px)] overflow-hidden
'>

      <div className='absolute top-0 right-0 left-0 h-[8%] bg-linear-to-b via-black/90 from-black to-transparent rounded-t-4xl'>

        <div className='flex justify-center text-[clamp(10px,1.2vw,12px)] items-center font-horseland text-white p-2'>
          {title}
        </div>
      </div>

      <div className='h-full pt-[8%]'>{screen}</div>


      <div className='bottom-0 left-8 right-8 absolute h-[2px] bg-orange-600'></div>

    </div>
  );
}

export default Frame;
