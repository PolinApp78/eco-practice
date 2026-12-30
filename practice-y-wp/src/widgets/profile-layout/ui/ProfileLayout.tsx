import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../../sidebar/ui/Sidebar";

import styles from "./ProfileLayout.module.scss";

const ProfileLayout: React.FC = () => {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    );
};

export default ProfileLayout;
