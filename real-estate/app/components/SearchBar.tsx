import React from "react";

const SearchBar = () => {
  return (
    <div>
      <form
        action=""
        className="flex items-center gap-3 w-full max-w-xl bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20"
      >
        <input
          type="text"
          placeholder="Search by city, state, or address..."
          className="flex-1 bg-transparent outline-none py-2 rounded-lg placeholder-black/60 border border-black/90 pl-4"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:bg-white/80 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
