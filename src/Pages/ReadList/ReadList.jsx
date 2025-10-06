import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../Utilities/addToDB";
import ReadListedBook from "../ReadListedBook/ReadListedBook";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";


const ReadList = () => {
    const [readlist, setReadList] = useState([]);
    const [sort, setSort] = useState("");
    const data = useLoaderData();    
    
    useEffect(()=> {
        const storedBookData = getStoredBook();
        const covertedStoredBooks = storedBookData.map(id => parseInt(id))
        const myReadList = data.filter(book => covertedStoredBooks.includes(book.bookId));
        setReadList(myReadList);
    }, [] )

    const handleSort = (sortType) => {
        setSort(sortType);
        if (sortType === "Rating"){
            const sortedByRating = [...readlist].sort((a,b)=> b.rating - a.rating);
            setReadList(sortedByRating);
        }
        if (sortType === "Number of pages"){
            const sortedByRating = [...readlist].sort((a,b)=> b.totalPages - a.totalPages);
            setReadList(sortedByRating);
        }
        if (sortType === "Publisher year"){
            const sortedByRating = [...readlist].sort((a,b)=> b.yearOfPublishing - a.yearOfPublishing);
            setReadList(sortedByRating);
        }
    }

  return (
    <div className="px-[135px]">
        <h1 className="work-sans-font font-bold text-[28px] text-[#131313] text-center bg-[#131313]/5 py-[33px] rounded-2xl my-8">Books</h1>
        <div className="flex justify-center my-6">
            <div className="dropdown dropdown-bottom dropdown-center">
                <div tabIndex={0} role="button" className="btn m-1 bg-[#23BE0A] text-white work-sans-font font-semibold text-[18px]">
                    {sort? `Sort By: ${sort}` : `Sort By`} {!sort && <FontAwesomeIcon icon={faChevronDown} />}
                </div>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=> handleSort("")}>Reset</a></li>
                    <li><a onClick={()=> handleSort("Rating")}>Rating</a></li>
                    <li><a onClick={()=> handleSort("Number of pages")}>Number of pages</a></li>
                    <li><a onClick={()=> handleSort("Publisher year")}>Publisher year</a></li>
                </ul>
            </div>
        </div>
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          {
            readlist.map(book=> <ReadListedBook key={book.bookId} book={book}></ReadListedBook>)
          }
        </TabPanel>
        <TabPanel>
          <h2>Wishlist Books will be listed here</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
