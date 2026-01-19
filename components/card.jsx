import { FcLike } from "react-icons/fc";
import { useState } from "react";
import toast from "react-hot-toast";

function Card({ course }) {

  const [liked, setLiked] = useState(true);

  function ClickHandler() {
    if (liked) {
      toast.error("Unliked Successfully");
      setLiked(false);
    } else {
      toast.success("Liked Successfully");
      setLiked(true);
    }
  }

  return (
    <div className="bg-bgDark bg-opacity-80 w-[300px] rounded-xl overflow-hidden shadow-lg border border-gray-700">

      {/* IMAGE */}
      <div className="relative">
        <img
          className="w-full h-[180px] object-cover"
          src={course.image.url}
          alt="Course"
        />

        {/* LIKE BUTTON */}
        <button
          onClick={ClickHandler}
          className={`absolute right-3 -bottom-4 bg-white cursor-pointer shadow-md w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
            liked ? "opacity-100" : "opacity-40"
          }`}
        >
          <FcLike size={26} />
        </button>
      </div>

      {/* TEXT CONTENT */}
      <div className="p-5 mt-4">
        <p className="text-white font-bold text-lg mb-2">{course.title}</p>
        <p className="text-gray-300 text-sm leading-5">{course.description}</p>
      </div>

    </div>
  );
}

export default Card;
