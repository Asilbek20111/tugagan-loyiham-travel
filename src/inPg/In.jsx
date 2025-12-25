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
<div className="h-[250px] overflow-y-scroll custom-scroll">
  <p>
    {Filterproduckt.description}
  </p>
</div>
          <div>
            <h1 className=" text-4xl mb-5 mt-7">This country's tourism rating and count</h1>
            <div className=" flex gap-3 justify-start mt-5 items-center">
              <div className=" flex mb-6 justify-center items-center text-3xl w-[125px] h-[55px] rounded-md bg-blue-500">
                <h1>{Filterproduckt.rating.rate}</h1>
              </div>
              <div className="mb-6 flex justify-center items-center text-3xl w-[125px] h-[55px] rounded-md bg-blue-500">
                <h1>{Filterproduckt.rating.count}</h1>
              </div>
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
