import React from 'react'
import ServicesITems from './ServicesITems'
import { FaLaptop } from 'react-icons/fa'
import { GiPencil } from 'react-icons/gi'
const Services = () => {
  return (
    <section class="py-30 bg-[#DEE2E6]">
        <div class="container m-auto">
            <div class="flex items-center flex-col">
                <h2 class="text-3xl font-medium">Our Service</h2>
                <p class=" text-sm font-normal w-xl text-center pb-20 leading-7">Uaerat litora, taciti quaerat dolor
                    ligula laoreet omnis aut scelerisque ex fuga platea eveniet pulvinar praesent
                    molestiae maiores, quidem cumque!</p>
 

            </div>
            <div class="grid grid-cols-3 gap-7">
                <ServicesITems title="WEB DESIGN" icon={<FaLaptop/>}>
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
                <ServicesITems title="DEVELOPMENT" icon={<GiPencil />}>
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
                <ServicesITems title="PHOTOGRAPHY">
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
                <ServicesITems title="BRANDING">
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
                <ServicesITems title="SUPPORT">
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
                <ServicesITems title="MARKETING">
                    Uaerat litora, taciti quaerat
                        dolor ligula
                        laoreet omnis aut scelerisque ex fuga platea
                        eveniet pulvinar praesent
                </ServicesITems>
               
            </div>
        </div>
    </section>
  )
}

export default Services
