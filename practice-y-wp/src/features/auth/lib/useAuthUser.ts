import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/shared/lib/redux/hooks";
import { useProfileQuery } from "../api/authApi";
import { setUser, selectUser, selectIsAdmin } from "../model/slice";

export function useAuthUser() {
    const dispatch = useAppDispatch();
    const { data: profile, isSuccess } = useProfileQuery();
    const user = useAppSelector(selectUser);
    const isAdmin = useAppSelector(selectIsAdmin);

    useEffect(() => {
        if (isSuccess && profile) {
            dispatch(setUser(profile));
        }
    }, [isSuccess, profile, dispatch]);

    return { user, isAdmin };
}
