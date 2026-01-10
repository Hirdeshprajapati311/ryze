import { Linkedin } from "lucide-react"
import Frame from "./ScreenFrame/Frame"
import Screen1 from "./ScreenFrame/Screen1"
import Screen2 from "./ScreenFrame/Screen2"
import Screen3 from "./ScreenFrame/Screen3"


const IntroSection = () => {
  return (
    <div className="h-full flex flex-col gap-12 justify-center items-center">
      {/* Intro Section */}
      <div className="font-falling-sky w-full mt-16 max-w-md sm:max-w-md md:max-w-xl lg:max-w-3xl xl:max-w-4xl font-bold text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-center">
        <div className="flex flex-wrap justify-center gap-x-2">
          LET
          <span className="text-orange-600">AI MANAGE</span>
          YOUR
          <span className="text-orange-600">ADS</span>
        </div>
      </div>


      <div className="relative mx-2 flex w-full max-w-[280px] sm:max-w-sm md:max-w-md md:mx-auto hover:scale-105 transition-transform duration-200">
        <input
          type="text"
          className="w-full border cursor-pointer placeholder:md:text-base placeholder:text-sm hover:shadow-md border-black rounded-l-md rounded-r-md py-2 px-4 placeholder:text-black pr-10 sm:pr-16 md:pr-24 lg:pr-32"
          placeholder="Enter your Email"
        />
        <div className="absolute  inset-y-0 right-0 flex items-center">
          <button className="h-full cursor-pointer bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors">
            Get started &nbsp; →
          </button>
        </div>
      </div>


      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 place-items-center gap-4 md:gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex justify-center">
            <Linkedin className="bg-gray-500 text-white rounded aspect-square h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16" />
          </div>
        ))}
      </div>


      <div className=" w-full
    grid grid-cols-1 gap-2 justify-center items-center
    sm:grid-cols-2 md:grid-cols-3
    lg:flex lg:items-end lg:justify-center
    lg:gap-x-[clamp(8px,2vw,20px)]">
        <div className="lg:-translate-y-[clamp(40px,8vw,120px)] lg:scale-[0.92]">
          <Frame title="Keyword Optimization" screen={<Screen1 />} />
        </div>

        <div className="lg:translate-y-[clamp(10px,2vw,30px)] lg:scale-[0.96]">
          <Frame title="Creative Generation" screen={<Screen2 />} />
        </div>

        <div className="lg:z-10 lg:scale-100">
          <Frame title="Creative Analysis" screen={<Screen3 />} />
        </div>

        <div className="lg:translate-y-[clamp(5px,1vw,15px)] lg:scale-[0.96]">
          <Frame title="Account Audit" screen={<Screen1 />} />
        </div>

        <div className="lg:-translate-y-[clamp(40px,8vw,110px)] lg:scale-[0.92]">
          <Frame title="Budget Reallocation" screen={<Screen2 />} />
        </div>
      </div>


      <Partners />


    </div>
  )
}

export default IntroSection


const Partners = () => {
  return (
    <div className="relative w-full h-[25vh] mt-10 border-t flex justify-center items-center border-gray-200 overflow-hidden">

      <div
        className="
          flex items-center gap-[clamp(60px,8vw,160px)]
          animate-partners
          w-max
        "
      >
        {[...Array(2)].flatMap((_, repeatIndex) =>
          [...Array(10)].map((_, i) => (
            <div key={`${repeatIndex}-${i}`} className="flex-shrink-0">
              <Linkedin className="bg-gray-500 text-white rounded aspect-square h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16" />
            </div>
          ))
        )}
      </div>

    </div>
  );
};

