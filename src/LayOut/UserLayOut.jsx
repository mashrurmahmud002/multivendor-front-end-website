import React from 'react';
import Header from '../Components/Header/Header';
import AccountSidebar from '../Components/User_Account/Account_sidebar';
import PageHeader from '../Components/User_Account/PageHeader';
import { Outlet, useLocation } from 'react-router-dom';
import AccountHeader from '../Components/User_Account/Account_Header';

const UserLayOut = () => {
    const location = useLocation();
    return (
        <div className="min-h-screen  bg-gray-100 font-sans">
            <Header />

            <main>
                {/* Centered container: sidebar on the left, content on the right */}
                <section className="mx-auto flex gap-2 min-h-[calc(100vh-48px)] w-full border-x border-black">
                    {/* Sidebar */}
                    <div className="w-[200px] shrink-0 bg-black">
                        <AccountSidebar />
                    </div>

                    {/* Main content */}
                    <div className="flex-1 bg-white ">
                       
                       {  location.pathname.startsWith('/user-dashboard/account') && <AccountHeader/>}
                        {  location.pathname.startsWith('/user-dashboard/user') && <PageHeader/>}
                       

                        {/* Child route pages render here */}
                        <div className="p-7">
                            <Outlet />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default UserLayOut;