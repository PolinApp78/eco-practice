import styles from './Header.module.scss';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import menu from '../../../images/menu.svg';
import { toggleSkillsMenu } from '@/features/skills-menu/model/uiSlice';

interface HeaderProps {
    logo: string;
}



function Header({ logo }: HeaderProps) {
    const dispatch = useDispatch();

    return (
        <div className={styles.headerContainer}>
            <nav className={styles.wrapper}>
                <div className={styles.container}>
                    <img src={logo} alt="logo" />


                    <div className={`${styles.container} ${styles.navLinks}`}>
                        <Link to="" className={styles.navLink}>Главная</Link>
                        <Link to="/questions" className={styles.navLink}>База вопросов</Link>
                        <Link to="/trainer" className={styles.navLink}>Тренажер</Link>
                        <Link to="" className={styles.navLink}>Материалы</Link>
                        <Link to="" className={styles.navLink}>Навыки (hh)</Link>

                    </div>


                    <details className={styles.dropdown}>
                        <summary className={styles.dropdownTitle}>Подготовка</summary>
                        <ul className={styles.dropdownMenu}>
                            <Link to="" className={styles.navLink}>Главная</Link>
                            <Link to="/questions" className={styles.navLink}>База вопросов</Link>
                            <Link to="/trainer" className={styles.navLink}>Тренажер</Link>
                            <Link to="" className={styles.navLink}>Материалы</Link>
                            <Link to="" className={styles.navLink}>Навыки (hh)</Link>

                        </ul>
                    </details>
                </div>


                <div className={`${styles.container} ${styles.authButtons}`}>
                    <Link to="/login" className={styles.navLink}>
                        <div className={styles.entry}>Вход</div>
                    </Link>
                    <Link to="/registration" className={styles.navLink}>
                        <button className={styles.registrationButton}>Регистрация</button>
                    </Link>
                </div>


                <button
                    className={styles.burgerButton}
                    onClick={() => dispatch(toggleSkillsMenu())}
                    aria-label="Открыть меню"
                >
                    <img src={menu} alt="menu" className={styles.burgerIcon} />
                </button>
            </nav>
        </div>
    );
}

export default Header;

