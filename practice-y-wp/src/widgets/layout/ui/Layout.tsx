import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../../header/ui/Header";
import logo from "../../../images/logo.svg";
import styles from './Layout.module.scss'


const Layout: React.FC = () => {
    return (
        <div className={styles.content}>
            <div className={styles.headerContainerGlobal}>
            <Header logo={logo} />
            </div>
            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;

