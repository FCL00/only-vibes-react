import React from "react";
import { Navigate } from "react-router"
import { useAuth } from "@/hooks/useAuth";
import { selectAuthUser } from "@/store/auth/AuthSlice";
import { useSelector } from "react-redux";

interface ProtectedRouteProps {
    children: React.ReactNode;
    redirectTo?: string;
}

export default function ProctectedRoute({children, redirectTo = "/sign-in"}: ProtectedRouteProps) {
    useAuth()

    const user = useSelector(selectAuthUser)

    if(!user){
        return <Navigate to={redirectTo} replace/>
    }
    return ( children )
}
