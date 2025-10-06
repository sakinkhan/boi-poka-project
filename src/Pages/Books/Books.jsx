import React, { Suspense, useState } from 'react';
import Book from '../Book/Book';

const Books = ({bookData}) => {
    // const [allBooks, setAllBooks] = useState([]);

    // const bookPromise= fetch('/booksData.json').then(res => res.json());

    return (
        <div className='px-5 md:px-[135px] pb-[129px]'>
            <h1 className='playfair-display-font font-bold text-[40px] text-center'>Books</h1>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        bookData.map(singleBook=> <Book key={singleBook.bookId} singleBook={singleBook}></Book> )
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;