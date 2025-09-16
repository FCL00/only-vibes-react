import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";
import { checkAuth } from "@/store/auth/AuthSlice";


export function useAuth(){
    const dispatch = useDispatch<AppDispatch>()

    useEffect(() =>{
        dispatch(checkAuth())
        console.log("check authentication")
    }, [dispatch])
}