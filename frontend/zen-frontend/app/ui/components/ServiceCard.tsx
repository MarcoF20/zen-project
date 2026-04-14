import { CalendarDaysIcon,MapPinIcon, ClockIcon } from "@heroicons/react/16/solid"

export default function ServiceCard(){
  return(
    <>
      <div className="bg-white w-95 p-2 rounded-2xl inline-block">
        <div className=" object-contain">
          <img src="https://images.ctfassets.net/8urtyqugdt2l/2Hw3dtpTYvK1w1KHkVR6Or/44bedc45f7a27514a9ac86e7079fe33c/What_is_pilates_mobile.jpg" alt="" 
                className="rounded-lg"
              />
        </div>
        <div className="min-h-60  p-2">
          <p className="block text-xl">House Painting</p>
          <div className="flex gap-2 flex-wrap mt-2">
            <span className="text-xs bg-amber-100 rounded-md p-1">Design</span>
            <span className="text-xs bg-indigo-100 rounded-md p-1">Maintenance</span>
          </div>
          <div className="mt-2">
            <p className=" text-sm"> Apr 21, 2025</p>
            <p className=" text-sm"><MapPinIcon className="h-4 inline"/>Tijuana</p>
            <p className=" text-sm"> <CalendarDaysIcon className="h-4 inline"/>Dom-Jue</p>
            <p className=" text-sm"><ClockIcon className="h-4 inline"/>9:30AM - 11PM</p>
            
          </div>
          <div className="flex justify-center h-full w-full">
            <a href="#" className="bg-amber-200 rounded-xl py-2 px-4 mt-5">Agenda tu clase ahora</a>
          </div>
        </div>
      </div>

    </>
  )
}