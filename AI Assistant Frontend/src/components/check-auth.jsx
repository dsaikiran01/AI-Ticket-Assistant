import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckAuth({ children, isProtectedRoute }) {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');

        if(isProtectedRoute) {
            if(!token) {
                navigate("/login");
            } else {
                setLoading(false);
            }
        } else {
            if(token) {
                navigate("/");
            } else {
                setLoading(false);
            }
        }
    }, [navigate, isProtectedRoute]);

    if(loading) {
        return <div>Loading...</div>
    }

    return children;
}