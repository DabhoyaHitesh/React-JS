import { ArrowUpRight } from "lucide-react";

const Card1 = ({data}) => {
    console.log(data)
    return (
        <>
            <div className="card bg-white/95 w-full h-auto max-w-[20rem]  rounded-4xl p-2 shadow-2xl" >
                <img src={data.image} alt="user" className="w-84 h-auto object-contain rounded-4xl" />

                <div className="content px-4 py-2">
                    <h2 className="text-l font-bold my-2"> {data.title}</h2>
                    <p className="text-md mb-2">{data.tagline}</p>
                    <p className="text-md mb-2">{data.description}</p>
                </div>

                <div className="numbers py-2 px-4 flex justify-between items-center">
                    <p className="font-bold flex items-center gap-2 border border-none rounded-full px-2 bg-black/8 ">${data.price}</p>
                    <button className="rounded-full px-2 py-1 bg-black/95 text-white flex items-center gap-1">Buy Now<ArrowUpRight className="inline-block font-bold" /></button>
                </div>
            </div>
        </>
    )
}

export default Card1;