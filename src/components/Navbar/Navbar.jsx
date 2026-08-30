import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LoginModal from "../LoginModal/LoginModal";
import './Navbar.css';
import logo from "../../assets/logo.png";
import CategoryMenu from "../CategoryMenu/CategoryMenu";
import { MODAL_MODES, ROUTES } from "../../constants";
import { searchIcon, hamburgerIcon, cartIcon } from "../../assets/icons";

const NAVBAR_SCROLL = {
    SHOW_THRESHOLD: 0,
    HOME_HIDE_THRESHOLD: 20,
    TOPBAR_HIDE_THRESHOLD: 550,
};

export default function Navbar({ isHomePage = false }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState(MODAL_MODES.LOGIN);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHomeScrolled, setIsHomeScrolled] = useState(true);

    const ticking = useRef(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            if (ticking.current) return;

            ticking.current = true;

            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                if (scrollY >= NAVBAR_SCROLL.TOPBAR_HIDE_THRESHOLD) {
                    setIsScrolled(true);
                }

                if (scrollY >= NAVBAR_SCROLL.HOME_HIDE_THRESHOLD) {
                    setIsHomeScrolled(true);
                }
                
                if (scrollY <= NAVBAR_SCROLL.SHOW_THRESHOLD) {
                    setIsScrolled(false);
                    setIsHomeScrolled(false);
                }

                lastScrollY.current = scrollY;
                ticking.current = false;
                
                if (!isHomePage) {
                    setIsHomeScrolled(true);
                }
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isHomePage]);

    const openLogin = (e, mode = MODAL_MODES.LOGIN) => {
        e.preventDefault();
        setModalMode(mode);
        setIsLoginModalOpen(true);
    };

    const handleLoginClick = (e) => openLogin(e, MODAL_MODES.LOGIN);
    const handleRegisterClick = (e) => openLogin(e, MODAL_MODES.REGISTER);
    const handleSearchSubmit = (e) => e.preventDefault();
    const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
    const handleModalClose = () => setIsLoginModalOpen(false);

    useEffect(() => {
        if (isLoginModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isLoginModalOpen]);

    return (
        <>
            <header className="dz-header sticky-top">
                <div className={`dz-topbar ${isScrolled ? "dz-topbar--hidden" : ""}`}>
                    <div className="container-fluid g-0 px-6">
                        <ul className="dz-topbar__links d-flex justify-content-end align-items-center list-unstyled mb-0 gap-lg-0 gap-md-4 gap-3 g-0">
                            <li className="d-lg-block d-none">
                                <a href="#save-more">SAVE MORE ON APP</a>
                            </li>
                            <li className="d-lg-block d-none">
                                <a href="#sell">SELL ON DARAZ</a>
                            </li>
                            <li className="d-lg-block d-none">
                                <a href="#help">HELP &amp; SUPPORT</a>
                            </li>
                            <li className="d-lg-block d-none">
                                <a href="#login" onClick={handleLoginClick}>LOGIN</a>
                            </li>
                            <li className="d-lg-block d-none">
                                <a href="#signup" onClick={handleRegisterClick}>SIGN UP</a>
                            </li>
                            <li className="d-lg-block d-none">
                                <a href="#lang">زبان تبدیل کریں</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <nav className={`dz-navbar ${isScrolled ? "pt-15px" : "pt-11px"}`}>
                    <div className="container-fluid g-0">
                        <div className="dz-navbar__inner d-flex align-items-center gap-2 gap-lg-0 g-0 px-6">
                            <div className="logo_wrapper">
                                <Link to={ROUTES.HOME} className="dz-navbar__logo d-flex align-items-center gap-2 flex-shrink-0">
                                    <img src={logo} alt="Logo" height="40" />
                                </Link>
                            </div>

                            <div className="form_wrapper">
                                <form
                                    className="dz-navbar__search d-flex align-items-stretch bg-white overflow-hidden flex-grow-1"
                                    role="search"
                                    onSubmit={handleSearchSubmit}
                                >
                                    <input
                                        type="text"
                                        placeholder="Search in Daraz"
                                        aria-label="Search in Daraz"
                                        className="border-0 flex-grow-1 px-2 px-md-3 py-1 py-lg-2"
                                        id="Search"
                                    />
                                    <div className="search_wrapper">
                                        <button
                                            type="submit"
                                            aria-label="Search"
                                            className="dz-navbar_searchBtn "
                                        >
                                            <img src={searchIcon} alt="Search" width="22" height="22" />
                                        </button>
                                    </div>
                                </form>
                                {!isHomePage && (
                                    <div className="hotBorder--3N6k">
                                        <a className="hotItem--10sm" href="#watch">watch for boys</a>
                                        <a className="hotItem--10sm" href="#makeup">makeup</a>
                                        <a className="hotItem--10sm" href="#bangles">kashmiri bangles</a>
                                        <a className="hotItem--10sm" href="#bags">bags for girls</a>
                                        <a className="hotItem--10sm" href="#airpods">airpods</a>
                                    </div>
                                )}
                            </div>
                            <div className="dz-navbar_actions">
                                <button
                                    className="dz-navbar__hamburger d-flex d-lg-none border-0 bg-transparent p-1"
                                    aria-label="Toggle menu"
                                    onClick={toggleMobileMenu}
                                >
                                    <img src={hamburgerIcon} alt="Menu" width="22" height="22" />
                                </button>

                                <Link to={ROUTES.HOME} className="dz-navbar_cart d-flex align-items-center d-none d-lg-block" aria-label="Cart">
                                    <img src={cartIcon} alt="Cart" width="30" height="30" />
                                </Link>
                            </div>
                        </div>

                        {mobileMenuOpen && (
                            <ul className="dz-navbar_mobileLinks text-decoration-none d-lg-none list-unstyled d-flex flex-column gap-2 pt-2 pb-3 mb-0 border-top border-white border-opacity-25">
                                <li>
                                    <a href="#save-more">Save More on App</a>
                                </li>
                                <li>
                                    <a href="#cart">Cart</a>
                                </li>
                                <li>
                                    <a href="#sell">Sell on Daraz</a>
                                </li>
                                <li>
                                    <a href="#help">Help &amp; Support</a>
                                </li>
                                <li>
                                    <a href="#login" onClick={handleLoginClick}>Login</a>
                                </li>
                                <li>
                                    <a href="#signup" onClick={handleRegisterClick}>Sign Up</a>
                                </li>
                                <li>
                                    <a href="#lang">زبان تبدیل کریں</a>
                                </li>
                            </ul>
                        )}
                    </div>
                </nav>
                <div id="homePageOnlyHeight" className={`homepage-only-height ${isHomeScrolled ? "dz-topbar--hidden" : ""}`} ></div>
                {!isHomePage && (
                    <div className="cat-menu-dropdown px-6 sticky">
                        <CategoryMenu />
                    </div>
                )}
            </header>

            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={handleModalClose}
                initialMode={modalMode}
            />
        </>
    );
}
