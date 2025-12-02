import React from "react"
import Marquee from "react-fast-marquee"

import Sac from '../assets/Miami+Evening+Cruise+1.jpeg'
import Images from '../assets/7746c81c-city-14713-163f5192361.jpg'
import Images1 from '../assets/tigers-nest-punakha-bhutan.jpg'
import Images2 from '../assets/csm_jezael-melgoza-1127048-unsplash_3af6a70a55.jpg'
import Images3 from '../assets/noord-amerika-canada-riksja-travel.jpg'
import Images4 from '../assets/jesus-christ-the-redeemer-statue-of-rio-brazil-top-travel-lists-126389.jpg'
import Images5 from '../assets/India-Taj-Mahal-1.jpg'
import Images6 from '../assets/umrah-cateogy-900x600.jpg'
import Images7 from '../assets/Pyramids-Egypt-552.jpg'
import Images8 from '../assets/Dubai-Travel-Guide-12-Important-Things-to-Know-Burj-Al-Arab-Hotel-1600x1067-1.jpg'

const marqueeImages = [Sac, Images, Images1, Images2, Images3, Images4, Images5, Images6, Images7, Images8]

export default function Marque() {
  return (
    <div>
      {/* Marquee left-to-right */}
      <Marquee pauseOnHover speed={15} gradient gradientColor={[5,32,60]} className="mt-20">
        <div className='flex gap-3'>
          {Array(30).fill(null).map(() =>
            marqueeImages.map((img) => (
              <div key={crypto.randomUUID()} className='w-[150px] h-[150px] rounded-lg overflow-hidden'>
                <img 
                  src={img} 
                  alt="" 
                  className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 ease-in-out' 
                />
              </div>
            ))
          )}
        </div>
      </Marquee>

      {/* Marquee right-to-left */}
      <Marquee pauseOnHover speed={15} direction='right' gradient gradientColor={[5,32,60]} className="mt-5">
        <div className='flex gap-3'>
          {Array(30).fill(null).map(() =>
            marqueeImages.map((img) => (
              <div key={crypto.randomUUID()} className='w-[150px] h-[150px] rounded-lg overflow-hidden'>
                <img 
                  src={img} 
                  alt="" 
                  className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 ease-in-out' 
                />
              </div>
            ))
          )}
        </div>
      </Marquee>
    </div>
  )
}
