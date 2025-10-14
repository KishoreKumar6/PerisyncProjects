import React from "react";
import { Crown, MoveRight } from "lucide-react";

const Sheild = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 border rounded-md  border-gray-300">
      <div className="py-5">
        <div className="flex gap-3">
          <span>
            <Crown size={18} className="text-yellow-500" />
          </span>
          <span className="text-blue-700 font-semibold">Premium Feature</span>
        </div>

        <div className="lg:flex">
          {/* left */}
          <div className="lg:w-1/2 w-full">
            <h1 className=" text-4xl font-semibold mt-5">
              Shield Feature Unavailable{" "}
            </h1>
            <p className="max-w-3xl font-semibold mx-auto text-gray-500 text-md mt-4">
              Shield includes two types of spam protection: automated rules and
              manual configurations.
            </p>
            <p className="mt-3 font-semibold text-gray-500">
              Upgrade Now Upgrade now to unlock advanced Shield settings and
              additional protection features.
            </p>
            <div className="mt-5 md:flex gap-5">
              <a
                href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4"
                className="border flex justify-center cursor-pointer w-full rounded-md px-3 py-1 mb-3 lg:mb-0 bg-blue-500 text-white font-bold hover:bg-blue-600"
              >
                <button className="cursor-pointer">Upgrade Now</button>
              </a>
              <a
                href="https://zunoy.com/formAPI/pricing"
                className="flex gap-5 justify-center w-full cursor-pointer rounded-md px-3  py-1 hover:bg-blue-100 text-blue-500 font-bold"
              >
                <button className="flex gap-4 items-center cursor-pointer">
                  Learn More <MoveRight />
                </button>
              </a>
            </div>
            <p className="mt-3 text-gray-500">
              If you're part of a Shared workspace, please contact your
              workspace admin to manage upgrade options.
            </p>
          </div>

          {/* {right} */}
          <div className="lg:w-1/2 w-full mx-auto">
            <img
              src="https://dev-formapi.zunoy.com/images/sheild.png"
              className="mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sheild;
