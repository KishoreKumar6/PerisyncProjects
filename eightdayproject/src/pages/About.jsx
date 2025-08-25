import React from "react";

const About = () => {
  return (
    <div className="px-6">
      <div>
        <img
          src="https://beautywaymag.com/wp-content/uploads/2021/02/clay-mask-on-pink-bakground-skincare-product-1024x682.jpg"
          className="h-130 w-full object-cover relative"
        ></img>
        <span className="absolute bottom-80 left-20 text-white text-6xl font-semibold">
          About Us
        </span>
      </div>

      <div className="flex justify-between">
        <p className="w-[40%] mt-10 text-2xl flex items-center">
          Skincare products are essential for maintaining healthy skin, and they
          come in various forms, including cleansers, moisturizers, serums, and
          sunscreens, each serving specific purposes.
        </p>
        <p className="w-[40%] mt-10 text-2xl bg-violet-200 p-20">
          Cleansers: These products help remove dirt, oil, and impurities from
          the skin. They are crucial for maintaining a clean complexion and
          preparing the skin for other products. Options include foaming
          cleansers, gel cleansers, and cream cleansers.
        </p>
      </div>

      <div className="relative">
        <img
          src="https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/best-skincare-products-1656081764.jpg"
          className="h-screen w-full object-cover mt-7 "
        ></img>
        <p className="text-6xl absolute bottom-2 left-2">About Our Product</p>
      </div>

      <div className="flex mt-10 gap-4 justify-between">
        <img src="https://www.pngkit.com/png/full/340-3400436_smiling-business-woman-png-corporate-woman-smiling-png.png" className="bg-pink-300  h-150 w-[50%] object-contain"></img>
        <div className="text-right bg-violet-100 p-20">
          <p className="text-gray-600">ABOUT ME</p>
          <h1 className="text-4xl font-semibold">Hi, I'm Diana!</h1>
          <h3 className="text-2xl">I'm a 32 years old women entrepreneur living in miami, florida</h3>
          <p className="text-gray-500">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam, commodi molestias necessitatibus quibusdam eligendi, dolorem quisquam consequatur reiciendis illo nisi ipsam consequuntur unde suscipit libero ab labore impedit repudiandae quasi voluptas soluta. Quam mollitia nesciunt eaque repudiandae neque id autem asperiores minus ratione unde? Ipsam, omnis id. Exercitationem, quia ad.</p>
          <p className="text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas, fugiat molestiae. Odit, vitae totam?</p>
        </div>
      </div>
    </div>
  );
};

export default About;
