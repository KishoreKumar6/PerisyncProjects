import { FaStar } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";

export default function Makeup() {
  const products = [
    {
      id: 1,
      name: "Product Name 1",
      oldPrice: 75,
      newPrice: 59,
      img: "https://pngimg.com/uploads/lipstick/lipstick_PNG25.png",
      star: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />],
    },
    {
      id: 2,
      name: "Product Name 10",
      oldPrice: 75,
      newPrice: 59,
      img: "https://pngimg.com/uploads/lipstick/lipstick_PNG18.png",
      star: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />],
    },
    {
      id: 3,
      name: "Product Name 11",
      oldPrice: 75,
      newPrice: 59,
      img: "https://pngimg.com/uploads/lipstick/lipstick_PNG23964.png",
      star: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />],
    },
    {
      id: 4,
      name: "Product Name 12",
      oldPrice: 75,
      newPrice: 59,
      img: "https://purepng.com/public/uploads/large/purepng.com-lipstickclothinglipstickfashion-objects-girl-makeup-stick-sexy-beauty-accessory-lipstick-lip-lips-cosmetics-631522935839vcyto.png",
      star: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />],
    },
  ];

  const bgMap = {
    1: "bg-pink-100",
    2: "bg-blue-100",
    3: "bg-yellow-100",
    4: "bg-green-100",
    5: "bg-purple-100",
    6: "bg-orange-100",
    7: "bg-teal-100",
    8: "bg-red-100",
  };

  return (
    <div className="px-10 py-6 mt-10">
      <h1 className="text-md  text-gray-500 mb-4">Home / Makeup</h1>
      <div className="flex justify-between">
        <h1 className="text-6xl mb-4 playfairDisplay">Makeup</h1>
        <button className="fixed left-301 border px-3 w-40 border-blue-600 bg-blue-600 text-white font-bol py-3 cursor-pointer hover:bg-blue-500">
          <div className="flex  gap-3">
            <span className="flex items-center font-semibold">
              <FiShoppingCart className="font-semibold" />
            </span>
            <span className="font-semibold">Buy Now</span>
          </div>
        </button>
        <button className="fixed left-301 top-62 shadow-md bg-white px-3 w-40  font-bold py-3 cursor-pointer hover:bg-gray-50">
          <div className="flex  gap-3 ">
            <span className="flex items-center font-semibold">
              <FiShoppingCart className="font-semibold" />
            </span>
            <span className="font-semibold">Cusomize</span>
          </div>
        </button>
      </div>
      <p className="mb-6 mt-12">Showing all 4 results</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="flex flex-col items-center cursor-pointer">
            <div
              className={`w-full p-4 hover:shadow-lg transition ${bgMap[p.id]}`}
            >
              <span className="text-xs bg-white px-4 py-2 rounded-full shadow-md">
                Sale!
              </span>
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-60 object-contain my-4"
              />
            </div>
            <div className="mr-42 mt-3">
              <p className="flex text-gray-400">{p.star}</p>
              <h3 className="text-md font-medium mb-2 mt-1">{p.name}</h3>
              <div className="flex">
                <p className="line-through text-gray-400">${p.oldPrice}.00</p>
                <span className="ml-2 text-gray-900 font-semibold ">
                  ${p.newPrice}.00
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-15 space-x-3 cursor-pointer">
        <span className="border p-2 px-4 text-white border-black bg-black">
          1
        </span>
        <span className="border p-2 px-4 text-black border-black bg-white">
          2
        </span>
        <span className="border p-2 px-4 text-black border-black bg-white">
          3
        </span>
        <span className="border p-2 px-3 text-black border-black bg-white">
          →
        </span>
      </div>
    </div>
  );
}
