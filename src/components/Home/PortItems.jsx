import React from 'react'

const PortItems = ({url, title, des}) => {
  return (
    <div class="ga">
                <img class="w-full" src="{url}" alt="watch" />
                <div class="p-5 bg-[#FFFFFF] drop-shadow-sm">
                    <h4>{title}</h4>
                    <p>{des}</p>
                </div>
            </div>
  )
}

export default PortItems
