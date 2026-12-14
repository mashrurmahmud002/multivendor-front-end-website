import React, { useContext, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import { getUserInfo } from '../../../Api';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const ProtectedRouter = ({ children }) => {
    const { user, loading, setUser, setLoading } = useContext(AuthContext);
    const location = useLocation();

    useEffect(() => {
        let ignore = false;

        const handleUser = async () => {
            // ইউজার আগে থেকেই থাকলে অকারণে লোডিং স্পিনার ফ্ল্যাশ করবেন না
            if (!user) {
                setLoading(true);
            }

            try {
                const response = await getUserInfo();
                if (!ignore) {
                    setUser(response?.data?.user || null);
                }
            } catch (error) {
                console.log(error);
                if (!ignore) {
                    setUser(null);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        handleUser();

        return () => {
            ignore = true;
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // শুধু তখনই স্পিনার দেখান যখন লোডিং চলছে এবং এখনো user লোড হয়নি
    if (loading && !user) {
        return <LoadingSpinner />;
    }

    if (!user && !loading) {
        return <Navigate to="/auth/signin" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRouter;