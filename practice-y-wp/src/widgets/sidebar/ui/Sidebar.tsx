import styles from './Sidebar.module.scss';
import { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from "@/shared/lib/redux/hooks";
import { useLogoutMutation } from "@/features/auth/api/authApi";

import logo from '../../../images/logo.svg';
import miniLogo from '../../../images/miniLogo.svg';

import profile from '../../../images/profile.svg';
import qIcon from '../../../images/qIcon.svg';
import trainer from '../../../images/trainer.svg';
import specialities from '../../../images/specialities.svg';
import arrowIconClose from '../../../images/arrowIconClose.svg';
import arrowIconOpen from '../../../images/arrowIconOpen.svg';

import { resetQuiz } from "@/features/quiz";

const NAV_ITEMS = [
    { to: "/profile", label: "Профиль", icon: profile },
    { to: "/profile/questions", label: "База вопросов", icon: qIcon },
    { to: "/profile/trainer", label: "Тренажер", icon: trainer },
    { to: "/profile/specializations", label: "Специализации", icon: specialities },
];


const COLLAPSE_QUERY = "(max-width: 960px)";

function Sidebar() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [collapsed, setCollapsed] = useState(
        () => window.matchMedia(COLLAPSE_QUERY).matches,
    );

    useEffect(() => {
        const mq = window.matchMedia(COLLAPSE_QUERY);
        const onChange = (e: MediaQueryListEvent) => setCollapsed(e.matches);

        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

    const handleLogout = async () => {
        try {
            await logout().unwrap();
        } catch (err) {
            console.warn("Logout request failed", err);
        } finally {
            localStorage.removeItem("token");
            dispatch(resetQuiz());
            navigate("/login");
        }
    };

    return (
        <nav className={`${styles.container} ${collapsed ? styles.collapsed : ""}`}>
            <img
                src={collapsed ? miniLogo : logo}
                alt="logo"
                className={styles.logo}
            />

            <div className={styles.navLinks}>
                {NAV_ITEMS.map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className={styles.navLink}
                        title={collapsed ? item.label : undefined}
                    >
                        <img src={item.icon} alt="" className={styles.navIcon} />
                        <span className={styles.navLabel}>{item.label}</span>
                    </Link>
                ))}


            </div>

            <div className={styles.footer}>
                <button
                    className={styles.collapseBtn}
                    onClick={() => setCollapsed((v) => !v)}
                    aria-label={collapsed ? "Развернуть меню" : "Свернуть меню"}
                    title={collapsed ? "Развернуть" : "Свернуть"}
                >
                    <img
                        src={collapsed ? arrowIconOpen : arrowIconClose}
                        alt=""
                        className={styles.arrow}
                    />
                </button>

                <button
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                >
                    Выйти
                </button>
            </div>
        </nav>
    );
}

export default Sidebar;
