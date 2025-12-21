import { Link, useParams } from "react-router-dom"
import { useState } from "react"
import { ProducktsData } from "../../public/json/json"

export default function In() {
  const { id } = useParams()
  const Filterproduckt = ProducktsData.find((item) => item.id === parseInt(id))

  const [mainImg, setMainImg] = useState(Filterproduckt?.img)

  return (
    <div className="mb-[230px] w-full h-[700px] text-white pt-15">
      <div className="m-auto w-[1700px] pt-[80px] flex gap-8">
        <div>
          <div className="overflow-hidden">
            <img
              className="w-[925px] h-[700px] rounded-2xl"
              src={mainImg}
              alt=""
            />
          </div>

          <div className="flex gap-[5px] mt-4">
            {Filterproduckt?.galerey.map((imgSrc, index) => (
              <img
                key={index}
                src={imgSrc}
                alt={`galerey-${index}`}
                className="w-32 h-32 object-cover rounded-lg cursor-pointer"
                onClick={() => setMainImg(imgSrc)}
              />
            ))}
          </div>
        </div>

        <div className="flex w-[650px] flex-col justify-start">
          <h1 className=" mb-10 text-5xl font-bold">{Filterproduckt.title}</h1>
          <div className="h-[250px] overflow-scroll">

            <p>
              {Filterproduckt.description}
            </p>
          </div>
          <div>
            <h1 className=" text-4xl mb-5 mt-7">This country's tourism rating</h1>
            <div className=" w-full mb-5 mt-7 flex ">
              <h1 className=" px-[25px] rounded-3xl h-[55px] flex items-center text-center text-3xl bg-[#112977]">{Filterproduckt.rating.rate}</h1>
            </div>
          </div>
          <div>
            <h1 className=" text-4xl  mb-5 ">This country's tourism count</h1>
            <div className=" w-full mb-12 flex ">
              <h1 className=" px-[25px] rounded-3xl h-[55px] flex items-center text-center text-3xl bg-[#112977]">{Filterproduckt.rating.count}</h1>
            </div>
          </div>
          <Link to={"/salom"}>

            <button className=" w-full h-[45px] bg-green-500 rounded">about this travel destination...</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
