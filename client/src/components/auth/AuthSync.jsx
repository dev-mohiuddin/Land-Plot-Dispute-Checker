"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, setToken } from "@/redux/features/authSlice";

export function AuthSync() {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      dispatch(setUser(session.user));
      dispatch(setToken(session.accessToken));
    } else if (status === "unauthenticated") {
      dispatch(setUser(null));
      dispatch(setToken(null));
    }
  }, [session, status, dispatch]);

  return null;
}
