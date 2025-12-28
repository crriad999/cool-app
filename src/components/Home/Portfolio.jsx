import React from 'react'
import PortItems from './PortItems'

const Portfolio = () => {
  return (
    <section class="container m-auto py-20">
        <div class="text-xl font-medium text-gray-500 ">
            <ul class="flex gap-7 py-14">
                <li>
                    <a href="#">ALL</a>
                </li>
                <li>
                    <a href="#">GRAPHIC</a>
                </li>
                <li>
                    <a href="#">WEB DESIGN</a>
                </li>
                <li>
                    <a href="#">BRANDING</a>
                </li>
            </ul>
        </div>
        <div class=" bg-no-repeat bg-cover gap-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/car.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>

           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>

           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           <PortItems  url="/watch.png" title="TITLE GOES HERE" des="Development"/>
           
             
        </div>
        <button class="block m-auto mt-10 font-['lato'] font-bold text-sm cursor-pointer">
            VIEW MORE
        </button>
    </section> 
  )
}

export default Portfolio
