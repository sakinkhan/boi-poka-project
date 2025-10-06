import React from "react";
import { Link } from "react-router";

const ReadListedBook = ({ book }) => {
  const {
    image,
    bookName,
    category,
    rating,
    author,
    publisher,
    totalPages,
    yearOfPublishing,
    tags,
    bookId
  } = book;
  return (
    <div className="card card-side bg-base-100 shadow-sm border border-[#131313]/15 p-6 my-6">
      <figure className="bg-[#131313]/5 px-12 py-7 rounded-2xl">
        <img src={image} alt="book image" className="h-[172px]" />
      </figure>
      <div className="card-body">
        <h2 className="card-title playfair-display-font font-bold text-[24px] text-[#131313]">
          {bookName}
        </h2>
        <p className="work-sans-font font-medium text-[16px] text-[#131313]/80">
          By: {author}
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 mt-2">
            <span className="work-sans-font font-bold text-[16px] text-[#131313]">
              Tag{" "}
            </span>
            {tags.map((tag, index) => (
              <p
                key={index}
                className="work-sans-font font-medium text-[16px] text-[#23BE0A] bg-[#23BE0A]/5 rounded-full py-2 px-4"
              >
                #{tag}
              </p>
            ))}
          </div>
          <p className="work-sans-font text-[16px] text-[#131313]/80">
            <i className="fa-solid fa-location-dot"></i> Year of Publishing:{" "}
            {yearOfPublishing}
          </p>
        </div>
        <div className="flex items-center gap-4 my-3">
            <p className="work-sans-font text-[16px] text-[#131313]/60"><i className="fa-solid fa-users mr-2"></i>Publisher: {publisher}</p>
            <p className="work-sans-font text-[16px] text-[#131313]/60"><i className="fa-regular fa-file-lines mr-1"></i>Page: {totalPages}</p>
        </div>
        <div className="card-actions justify-start border-t border-[#131313]/15 pt-4">
          <button className="btn btn-primary rounded-full bg-[#328EFF]/15 border-none shadow-none text-[#328EFF] cursor-auto">Category: {category}</button>
          <button className="btn btn-primary rounded-full bg-[#FFAC33]/15 border-none shadow-none text-[#FFAC33] cursor-auto">Rating: {rating}</button>
          <Link to={`/bookDetails/${bookId}`}>
            <button className="btn btn-primary rounded-full bg-[#23BE0A] border-none shadow-none text-white hover:bg-[#40704a]">View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReadListedBook;
