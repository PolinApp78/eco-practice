import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/shared/lib/redux/hooks";
import { selectIsAdmin } from "@/features/auth/model/slice";

export function AdminRoute() {
    const isAdmin = useAppSelector(selectIsAdmin);

    if (!isAdmin) {
        return <Navigate to="/specializations" replace />;
    }

    return <Outlet />;
}
