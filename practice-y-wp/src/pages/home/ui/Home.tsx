import { Link } from "react-router-dom";

import styles from "./Home.module.scss";

function Home() {
    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Сообщество IT специалистов</h1>

            <p className={styles.subtitle}>
                YeaHub — это не просто платформа, это место, где профессионалы
                IT-индустрии общаются, обмениваются опытом и вдохновляют друг
                друга на новые достижения.
            </p>

            <Link to="/registration" className={styles.joinBtn}>
                Присоединиться
            </Link>
        </div>
    );
}

export default Home;
