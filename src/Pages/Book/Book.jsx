import React, { use } from "react";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const { bookId, bookName, image, author, category, rating, tags } = singleBook;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 shadow-xl border border-[#131313]/15 p-6">
        <figure className="bg-[#F3F3F3] rounded-xl w-11/12 mx-auto p-7">
          <img src={image} alt="Books" className="h-[166px] shadow-xl" />
        </figure>
        <div className="">
          <div className="border-b border-[#131313]/15 border-dashed p-3">
            <div className="flex items-center gap-3">
              {tags.map((tag,index) => (
                <p key={index} className="work-sans-font font-medium text-[16px] text-[#23BE0A] bg-[#23BE0A]/5 rounded-full py-2 px-4">
                  {tag}
                </p>
              ))}
            </div>
            <h2 className="card-title playfair-display-font font-bold text-[24px] text-left">
              {bookName}
            </h2>
            <p className="work-sans-font font-medium text-[16px] text-[#131313]/80 mt-4">
              By: {author}
            </p>
          </div>
          <div className="flex items-center justify-between p-4">
            <p className="work-sans-font font-medium text-[16px] text-[#131313]/80">
              {category}
            </p>
            <p className="work-sans-font font-medium text-[16px] text-[#131313]/80">
              {rating} <i className="fa-regular fa-star"></i>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
