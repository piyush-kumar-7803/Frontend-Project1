import React from "react";

const Card = () => {
  return (
    <div className="card w-full max-w-sm rounded-xl border border-gray-700 bg-gray-900 p-5 text-white shadow-lg transition hover:shadow-xl">
      <div className="top flex items-center justify-between">
        <div className="logo">
          <img
            className="h-12 w-12 rounded-lg object-cover"
            src="https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&auto=format&fit=crop&q=60"
            alt="Logo"
          />
        </div>

        <div className="button flex items-center gap-2 rounded-full border border-gray-600 px-3 py-2 text-sm text-gray-300">
          Save
          <div className="symbol">
            <img
              className="h-4 w-4 invert"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtecp_z1UuM9OHkeyjr3jlMIB3kJ844UerpdCF8L-vwQ&s=10"
              alt="Bookmark Symbol"
            />
          </div>
        </div>
      </div>

      <div className="middle mt-6">
        <div className="companyName">
          <h4 className="text-lg font-semibold">Volkswagen</h4>
        </div>

        <div className="datePosted">
          <h5 className="text-sm text-gray-400">5 days ago</h5>
        </div>

        <div className="role mt-3">
          <h3 className="text-xl font-bold sm:text-2xl">Frontend Engineer</h3>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <div className="type rounded-full border border-gray-600 bg-gray-800 px-3 py-1">
            <h5 className="text-sm text-gray-300">Full time</h5>
          </div>

          <div className="level rounded-full border border-gray-600 bg-gray-800 px-3 py-1">
            <h5 className="text-sm text-gray-300">Junior Level</h5>
          </div>
        </div>
      </div>

      <hr className="my-5 border-gray-700" />

      <div className="bottom flex items-center justify-between gap-3">
        <div>
          <div className="pay text-lg font-bold sm:text-xl">$65/hrs</div>
          <div className="location text-xs text-gray-400 sm:text-sm">
            Mumbai, Maharashtra
          </div>
        </div>

        <div className="apply">
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-black hover:bg-gray-200 sm:px-5">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
