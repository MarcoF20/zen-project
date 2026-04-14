import { CalendarDaysIcon,MapPinIcon, ClockIcon } from "@heroicons/react/16/solid"

export default function ServiceCard(){
  return(
      <div className="bg-white w-80 p-4 rounded-2xl">
        <div className="h-48 overflow-hidden">
          <img src="https://images.ctfassets.net/8urtyqugdt2l/2Hw3dtpTYvK1w1KHkVR6Or/44bedc45f7a27514a9ac86e7079fe33c/What_is_pilates_mobile.jpg" alt="" 
                className="rounded-lg w-full h-full object-cover"
              />
        </div>
        <div className="p-4">
          <p className="block text-xl">House Painting</p>
          <div className="flex gap-2 flex-wrap mt-2">
            <span className="text-xs bg-amber-100 rounded-md p-1">Design</span>
            <span className="text-xs bg-indigo-100 rounded-md p-1">Maintenance</span>
          </div>
          <div className="space-y-1">
            <p className=" text-sm"> Apr 21, 2025</p>
            <p className=" text-sm"><MapPinIcon className="h-4 inline"/>Tijuana</p>
            <p className=" text-sm"> <CalendarDaysIcon className="h-4 inline"/>Dom-Jue</p>
            <p className=" text-sm"><ClockIcon className="h-4 inline"/>9:30AM - 11PM</p>
            
          </div>
          <div className="flex flex-col justify-center h-full w-full mt-4">
            <a href="#" className="bg-indigo-400 rounded-xl py-2 px-4 text-center">Agenda tu clase ahora</a>
          </div>
        </div>
      </div>
  )
}