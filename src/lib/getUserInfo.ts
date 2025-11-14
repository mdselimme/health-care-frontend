"use server"

import { getCookie } from "./tokenHandlers";

export const getUserInfo = async () => {
    try {
        const accessToken = await getCookie("accessToken");
        if (!accessToken) {
            return null;
        }
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/me`, {
            method: "GET",
            headers: {
                Authorization: `${accessToken}`,
            },
            cache: "no-store",
        })
        if (!res.ok) {
            return null;
        }
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Error fetching user info:", error);
        return null;
    }
};

