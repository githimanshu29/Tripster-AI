"use client"

import React, { useContext, useEffect, useState } from 'react';
import Header from './_components/Header';
import { UserDetailContext } from './context/UserdetailContext';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';

function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { user } = useUser();
    const CreateUser = useMutation(api.user.CreateNewUser);
    const [userDetail, setUserDetail] = useState<any>();

    useEffect(() => {
        user && CreateNewUser();
    }, [user]);

    const CreateNewUser = async () => {
        if (user) {
            const result = await CreateUser({
                email: user?.primaryEmailAddress?.emailAddress || '',
                imageUrl: user?.imageUrl,
                name: user?.fullName || ''
            });
            setUserDetail(result);// the result is the user data returned by the backend mutation
        }
    };

    return (
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <div>
                <Header />
                {children}
            </div>
        </UserDetailContext.Provider>
    );
}

export default Provider;

export const useUserDetail = () => {
    return useContext(UserDetailContext);
};