import React from 'react';
import bookImg from '../../assets/Banner-img.png';

const Banner = () => {
    return (
        <div className='flex flex-col-reverse lg:flex-row justify-between items-center bg-[#131313]/5 mx-[50px] md:mx-[135px] p-[80px] md:p-[120px] rounded-[24px] gap-10 my-12'>
            <div className="left space-y-7 flex flex-col items-center lg:items-start ">
                <h1 className='playfair-display-font font-bold text-[25px] md:text-[45px] text-center lg:text-left'>Books to freshen up your bookshelf</h1>
                <button className='btn btn-primary work-sans-font font-bold text-white text-[14px] md:text-[16px] bg-[#23BE0A] border-none p-7 mx-auto lg:mx-0'>View The List</button>
            </div>
            <div className="right">
                <img src={bookImg} alt="banner image" className='w-full max-w-[350px]' />
            </div>
        </div>
    );
};

export default Banner;