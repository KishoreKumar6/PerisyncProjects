<section>
  {(() => {
    const [visibleCount, setVisibleCount] = React.useState(6); // show first 6 items
    const handleSeeMore = () => {
      setVisibleCount((prev) => prev + 6); // load 6 more each click
    };

    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-15 gap-7">
          {work.slice(0, visibleCount).map((item, index) => (
            <div key={index} className="flex justify-center">
              <div className="group w-full h-58 shadow-lg border-gray-300 border rounded-2xl hover:bg-orange-600 hover:cursor-pointer py-4 px-6">
                <p className="font-semibold text-orange-500 group-hover:text-white text-sm mb-2">
                  {item.role}
                </p>
                <p className="font-semibold text-black group-hover:text-white">
                  {item.subRole}
                  <div className="flex justify-between mt-3">
                    <p className="group-hover:text-white flex gap-3 font-semibold text-gray-500">
                      <BriefcaseBusiness />
                      {item.experience}
                    </p>
                    <p className="text-gray-500 group-hover:text-white flex gap-3 font-semibold ml-15">
                      <label>
                        <Clock size={20} />
                      </label>
                      {item.hire}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 group-hover:text-white font-medium mt-4">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex gap-3 text-gray-600 group-hover:text-white font-medium mt-4">
                    <MapPin className="text-gray-600 group-hover:text-white" size={20} />
                    <label className="font-semibold text-gray-500 group-hover:text-white">
                      {item.location}
                    </label>
                  </div>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Show button only if there are more items to load */}
        {visibleCount < work.length && (
          <div className="flex justify-center items-center">
            <button
              onClick={handleSeeMore}
              className="bg-orange-600 hover:bg-orange-700 cursor-pointer px-5 py-3 rounded-full mt-15 text-white hover:underline"
            >
              See More
            </button>
          </div>
        )}
      </>
    );
  })()}
</section>
