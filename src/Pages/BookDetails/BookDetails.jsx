import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoreDB } from "../../Utilities/addToDB";
import { ToastContainer, toast } from 'react-toastify';

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  const {
    image,
    bookName,
    author,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = singleBook || {};

  const handleMarkAsRead = (id) => {
    // store with id
    // where to store: local storage
    // keep data as an array or collection
    // if book already exist then show an alert
    // if book does not exist then push in the collection
    addToStoreDB(id);
    toast.success("The book has been added to the Read List");

  };

  return (
    <div className="hero min-h-screen px-[135px] pt-10 pb-20">
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        <div className="bg-[#131313]/5 rounded-[16px] flex-shrink-0 flex justify-center items-center w-full lg:w-1/2">
          <img src={image} className="h-full max-h-[564px] p-[73px]" />
        </div>
        <div className="w-full lg:w-1/2">
          <div className="border-b border-[#131313]/15">
            <h1 className="playfair-display-font font-bold text-[40px]">
              {bookName}
            </h1>
            <p className="work-sans-font font-medium text-[16px] text-[#131313]/80 mb-4">
              By: {author}
            </p>
          </div>
          <p className="work-sans-font font-medium text-[20px] text-[#131313]/80 my-4 border-b border-[#131313]/15 pb-4">
            {category}
          </p>
          <div className="border-b border-[#131313]/15">
            <p className="py-6 work-sans-font text-[16px] text-[#131313]/70">
              <span className="work-sans-font font-bold text-[16px] text-[#131313]">
                Review:{" "}
              </span>{" "}
              {review}
            </p>
            <p className="pb-6 flex items-center gap-4">
              <span className="work-sans-font font-bold text-[16px] text-[#131313]">
                Tag{" "}
              </span>{" "}
              <div className="flex gap-3 items-center">
                {tags.map((tag) => (
                  <p className="work-sans-font text-[16px] text-[#23BE0A] bg-[#23BE0A]/5 rounded-full py-2 px-4">
                    #{tag}
                  </p>
                ))}
              </div>
            </p>
          </div>
          <div className="mb-8 mt-6">
            <div className="flex gap-[59px] justify-start">
              <p className="work-sans-font text-[16px] text-[#131313]/70">
                Number of Pages:
              </p>
              <p className="work-sans-font font-semibold text-[16px] text-[#131313] ml-8">
                {totalPages}
              </p>
            </div>
            <div className="flex gap-[59px] justify-start">
              <p className="work-sans-font text-[16px] text-[#131313]/70">
                Publisher:
              </p>
              <p className="work-sans-font font-semibold text-[16px] text-[#131313] ml-23">
                {publisher}
              </p>
            </div>
            <div className="flex gap-[59px] justify-start">
              <p className="work-sans-font text-[16px] text-[#131313]/70">
                Year of Publishing:
              </p>
              <p className="work-sans-font font-semibold text-[16px] text-[#131313] ml-6.5">
                {yearOfPublishing}
              </p>
            </div>
            <div className="flex gap-[59px] justify-start">
              <p className="work-sans-font text-[16px] text-[#131313]/70">
                Rating:
              </p>
              <p className="work-sans-font font-semibold text-[16px] text-[#131313] ml-29">
                {rating}
              </p>
            </div>
          </div>
          <div className="space-x-4">
            <button
              onClick={() => handleMarkAsRead(id)}
              className="btn work-sans-font bg-white font-semibold text-[18px] text-[#131313] px-7 py-6 border-[#131313]/30"
            >
              Mark as Read
            </button>
            <button className="btn btn-primary bg-[#50B1C9] border-none px-7 py-6 work-sans-font font-semibold text-[18px] text-white shadow-none">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
      <ToastContainer 
        position="bottom-center"
        theme="colored"
      />
    </div>
  );
};

export default BookDetails;
