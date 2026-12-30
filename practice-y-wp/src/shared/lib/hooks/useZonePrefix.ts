import { useLocation } from "react-router-dom";

export function useZonePrefix() {
    const { pathname } = useLocation();
    return pathname === "/profile" || pathname.startsWith("/profile/")
        ? "/profile"
        : "";
}
