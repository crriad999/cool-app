import React from 'react'



const ServicesITems = ({title, icon, children}) => {
  return (
     <div class="bg-white px-11 py-20">
                    <div class="pb-5 flex justify-center">
                        {icon}
                    </div>
                    <h3 class="pb-5 text-center text-xs font-medium text-gray-600">{title}</h3>
                    <p class="text-center text-xs font-medium leading-7 text-gray-500">{children}</p>

                </div>
  )
}

export default ServicesITems
 