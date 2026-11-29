import React from 'react';
import ShopCartBanner from './ShopCartBanner';
import ShoppingCartItems from './ShopCartItems';
import OrderSummary from './OrderSummery';

const ShopCart = () => {
    return (
        <div className='w-full'>

            <ShopCartBanner />

            {/* Stacked on mobile/tablet; items + fixed-width sidebar from lg up */}
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_420px] gap-6 lg:gap-8'>

                <div className='min-w-0'>
                    <ShoppingCartItems />
                </div>

                {/* No items-start here: the cell must stretch so OrderSummary's lg:sticky can work */}
                <aside className='min-w-0'>
                    <OrderSummary />
                </aside>

            </div>
        </div>
    );
};

export default ShopCart;