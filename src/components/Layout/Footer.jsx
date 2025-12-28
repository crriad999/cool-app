import React from 'react'

const Footer = () => {
  return (
     <footer class="py-24 px-80 pb-30 bg-[#FFFFFF]">
        <div class="container m-auto grid ]">
            <div class="flex justify-center items-center gap-96">
                <div class="">
                   <a href=""><i class="fa-solid fa-location-crosshairs"></i></a>
                    <p class=" pt-7 text-sm font-medium text-gray-500 whitespace-nowrap">Your address goes here.</p>
                </div>
                <div class="">
                    <a href=""><i class="fa-solid fa-mobile"></i></a>
                    <p class="pt-7 text-sm font-medium text-gray-500 whitespace-nowrap">+1 234 567 89 00</p>
                </div>
                <div class="">
                    <a href=""><i class="fa-solid fa-inbox"></i></a>
                    <p class="pt-7 text-sm font-medium text-gray-500">demo@example.com</p>
                </div>
            </div>
        </div>
        <p class="my-20 text-center text-sm font-normal text-gray-500">© 2023
            HasThemes
            , All Rights Reserved.</p>
    </footer>
  )
}

export default Footer
