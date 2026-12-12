import React from 'react';
import StatsBox from './Statsbox';
import CartPanel from './CartPannel';
import WishlistPanel from './WishPannelCart';

const User_dashboard = () => {
    return (
        <div className='w-full'>
            <StatsBox/>

            <section className='w-full flex gap-2 my-2'>
                <div className='w-[50%]'>
                    <CartPanel/>
                    
                </div>
                <div className='w-[50%]'>
                    <WishlistPanel/>
                </div>
            </section>
            
        </div>
    );
};

export default User_dashboard;