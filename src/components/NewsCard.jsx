
import {
  FaBookmark,
  FaShareAlt,
  FaStar,
  FaEye,
} from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    image_url,
    details,
    rating,
    total_view,
    tags,
  } = news;


  const formattedDate = new Date(news.author.published_date).toLocaleDateString();

  return (
    <div className="card bg-base-100 shadow-md border">
      {/* Header */}
      <div className="flex justify-between items-center bg-base-200 p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-12 h-12 rounded-full"
          />

          <div>
            <h3 className="font-semibold">{author.name}</h3>
            <p className="text-sm text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex gap-4 text-gray-500">
          <FaBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h2 className="text-2xl font-bold mb-4">
          {title}
        </h2>

        <img
          src={image_url}
          alt={title}
          className="w-full h-72 object-cover rounded-lg"
        />

        <div className="mt-4 text-gray-600">
          <p>
            {details.slice(0, 250)}...
            <span className="text-orange-500 font-semibold cursor-pointer ml-1">
              Read More
            </span>
          </p>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <div key={index} className="badge badge-outline">
              #{tag}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {[...Array(rating.number)].map((_, index) => (
            <FaStar key={index} className="text-orange-400" />
          ))}

          <span className="ml-2 font-medium">
            {rating.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;