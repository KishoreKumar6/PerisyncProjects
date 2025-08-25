import bootsImg from "../assets/hunting-boots.png";
import hunterModel from "../assets/hunter-model.png";
import jacketModel from "../assets/jacket-model.png";

export default function GearSection() {
  return (
    <section className="px-6 md:px-0 py-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="bg-blue-100 rounded-2xl flex flex-col md:flex-row items-center p-6 md:p-8 relative overflow-hidden">
          {/* Left Text */}
          <div className="flex-1">
            <p className="uppercase text-gray-600 w-70 font-semibold text-sm">
              Hunting Gears
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mt-2">
              HIGH-END APPAREL ONLY DESIGNED FOR HUNTERS
            </h2>
            <span
              className="align-baseline text-orange-500 relative bottom-49 left-50 text-5xl"
              style={{ fontFamily: "'Pacifico', cursive" }}
            >
              Hunters
            </span>

            <a
              href="#"
              className="mt-4 inline-block text-gray-800 font-semibold hover:underline relative right-40"
            >
              SHOP NOW →
            </a>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex flex-row-reverse gap-4  items-center">
            <img
              src={hunterModel}
              alt="Hunter Model"
              className="w-30 md:w-40 object-contain"
            />
            <img
              src={bootsImg}
              alt="Hunting Boots"
              className="w-20 md:w-20 object-contain mt-4 relative top-25 right-15"
            />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-yellow-100 rounded-2xl flex flex-col md:flex-row items-center p-6 md:p-8 relative overflow-hidden">
          {/* Left Text */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mt-2">
              JACKET & VESTS
            </h2>
            <p className="mt-2 text-gray-700">
              The Bushbuck Polar X:{" "}
              <span className="font-semibold text-black">
                a warm, durable puffer jacket
              </span>{" "}
              perfect for adventures.
            </p>

            <a
              href="#"
              className="mt-4 inline-block text-gray-800 font-semibold hover:underline"
            >
              SHOP JACKETS →
            </a>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={jacketModel}
              alt="Jacket Model"
              className="w-48 md:w-56 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
