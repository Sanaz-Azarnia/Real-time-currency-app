"use client"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Autoplay } from "swiper/modules"
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/autoplay'
import { useEffect, useState } from "react"
import { Data } from "@/types/currency"


export default function CurrencyList() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const currencies = [
    { code: 'NOK', country: 'Norway', flag: 'https://flagcdn.com/w320/no.png' },
    { code: 'AUD', country: 'Australia', flag: 'https://flagcdn.com/w320/au.png' },
    { code: 'KRW', country: 'South Korea', flag: 'https://flagcdn.com/w320/kr.png' },
    { code: 'CHF', country: 'Switzerland', flag: 'https://flagcdn.com/w320/ch.png' },
    { code: 'EUR', country: 'Belgium', flag: 'https://flagcdn.com/w320/be.png' },
    { code: 'NZD', country: 'New Zealand', flag: 'https://flagcdn.com/w320/nz.png' },
    { code: 'SGD', country: 'Singapore', flag: 'https://flagcdn.com/w320/sg.png' },
    { code: 'JPY', country: 'Japan', flag: 'https://flagcdn.com/w320/jp.png' }
  ]


  useEffect(() => {

    const fetchData = async () => {
      const response = await fetch(
        'http://localhost:3000/api/latest',
        {
          cache: 'no-store',
        }
      )

      const result = await response.json();
      setData(result);
      setLoading(false);


    }

    fetchData();


  }, []);

  if (loading) return <p>Loading...</p>;
  if (!data) return null;


  return (
    <div className="mt-8">
      <Swiper
        effect='coverflow'
        loop={true}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 250,
          modifier: 1,
          slideShadows: true,
        }}
        breakpoints={{
          0 : {
            slidesPerView : 1.5,
          },
          900 : {
            slidesPerView : 3,
          },
        }}
        modules={[EffectCoverflow, Autoplay]}
        className="swiper"
      >
        {
          currencies.map((currency) => (
            <SwiperSlide
              key={currency.code}
              className="swiper-slide !h-[280px] !flex 
              items-center justify-center rounded-2xl shadow-xl" >


              <div className="relative h-full w-full rounded-2xl 
                    p-6 flex flex-col justify-center overflow-hidden shadow-xl"
                style={{
                  backgroundImage: `url(${currency.flag})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}>
                <div className="absolute inset-0 bg-gradient-to-t 
                    from-black/60 to-black/10">
                  <div className="flex flex-col items-center 
                       justify-center h-full relative text-white z-10">
                    <h2 className="text-2xl font-bold">
                      {currency.country}
                    </h2>
                    <p className="mt-4">{currency.code}</p>
                    <p className="mt-4"> {data.rates[currency.code]}$</p>
                    <p className="mt-4 text-sm"> {data.date} </p>

                  </div>


                </div>


              </div>

            </SwiperSlide>
          ))
        }


      </Swiper>

    </div>




  )
}