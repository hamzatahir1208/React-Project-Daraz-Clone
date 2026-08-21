import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LoginModal from "../LoginModal/LoginModal";
import "../../assets/css/navbar.css";
import logo from "../../assets/logo.png";
import Dropdown from "../Dropdown/Dropdown";

export default function Navbar({ isHomePage = false }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("login");
    const ticking = useRef(false);

    useEffect(() => {
        const handleScroll = () => {
            if (!ticking.current) {
                window.requestAnimationFrame(() => {
                    const jfyElement = document.getElementById("flash-sale");
                    const threshold = jfyElement ? (jfyElement.offsetTop - 120) : 750;
                    setIsScrolled(window.scrollY >= threshold);
                    ticking.current = false;
                });
                ticking.current = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const [isHomeScrolled, setIsHomeScrolled] = useState(false);
    const homeTicking = useRef(false);

    useEffect(() => {
        if (!isHomePage) {
            setIsHomeScrolled(true);
            return;
        }

        const threshold = 50;

        const handleHomeScroll = () => {
            if (!homeTicking.current) {
                window.requestAnimationFrame(() => {
                    setIsHomeScrolled(window.scrollY >= threshold);
                    homeTicking.current = false;
                });
                homeTicking.current = true;
            }
        };

        window.addEventListener("scroll", handleHomeScroll, { passive: true });
        handleHomeScroll();
        return () => window.removeEventListener("scroll", handleHomeScroll);
    }, [isHomePage]);


    const openLogin = (e, mode = "login") => {
        e.preventDefault();
        setModalMode(mode);
        setIsLoginModalOpen(true);
    };

    return (
        <>
            <header className="dz-header sticky-top">
                {/* Topbar */}
                <div className={`dz-topbar ${isScrolled ? "dz-topbar--hidden" : ""}`}>
                    <div className="container-fluid g-0 px-6">
                        <ul className="dz-topbar__links d-flex justify-content-end align-items-center list-unstyled mb-0 gap-lg-0 gap-md-4 gap-3 g-0">
                            <li className="d-none d-md-block">
                                <a href="#save-more">SAVE MORE ON APP</a>
                            </li>
                            <li>
                                <a href="#sell">SELL ON DARAZ</a>
                            </li>
                            <li className="d-none d-sm-block">
                                <a href="#help">HELP &amp; SUPPORT</a>
                            </li>
                            <li>
                                <a href="#login" onClick={(e) => openLogin(e, "login")}>LOGIN</a>
                            </li>
                            <li>
                                <a href="#signup" onClick={(e) => openLogin(e, "register")}>SIGN UP</a>
                            </li>
                            <li className="d-none d-lg-block">
                                <a href="#lang">زبان تبدیل کریں</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* navbar */}
                <nav className={`dz-navbar ${isScrolled ? "pt-15px" : "pt-11px"}`}>
                    <div className="container-fluid g-0">
                        <div className="dz-navbar__inner d-flex align-items-center gap-2 gap-lg-0 g-0 px-6">
                            <div className="logo_wrapper">
                                <Link to="/" className="dz-navbar__logo d-flex align-items-center gap-2 flex-shrink-0">
                                    <img src={logo} alt="Logo" height="40" />
                                </Link>
                            </div>

                            <div className="form_wrapper">
                                <form
                                    className="dz-navbar__search d-flex align-items-stretch bg-white overflow-hidden flex-grow-1"
                                    role="search"
                                    onSubmit={(e) => e.preventDefault()}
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
                                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="feather feather-search"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                        </button>
                                    </div>
                                </form>
                                {!isHomePage && (
                                    <div className="hotBorder--3N6k">
                                        <a className="hotItem--10sm" href="#">watch for boys</a>
                                        <a className="hotItem--10sm" href="#">makeup</a>
                                        <a className="hotItem--10sm" href="#">kashmiri bangles</a>
                                        <a className="hotItem--10sm" href="#">bags for girls</a>
                                        <a className="hotItem--10sm" href="">airpods</a>
                                    </div>
                                )}
                            </div>
                            {/* Cart + mobile toggle */}
                            <div className="dz-navbar_actions">
                                <button
                                    className="dz-navbar__hamburger d-flex d-lg-none border-0 bg-transparent p-1"
                                    aria-label="Toggle menu"
                                    onClick={() => setMobileMenuOpen((o) => !o)}
                                >
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M3 6h18M3 12h18M3 18h18"
                                            stroke="#fff"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </button>

                                <Link to="/" className="dz-navbar_cart d-flex align-items-center d-none d-lg-block" aria-label="Cart">
                                    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M4.51345 5H1.33325V3H6.15306L7.21972 8.33333H30.5315L27.5012 25H8.51345L4.51345 5ZM7.61972 10.3333L10.1531 23H25.832L28.135 10.3333H7.61972Z" fill="white"></path>
                                        <path d="M11.9999 28C11.9999 28.7364 11.403 29.3333 10.6666 29.3333C9.93021 29.3333 9.33325 28.7364 9.33325 28C9.33325 27.2636 9.93021 26.6667 10.6666 26.6667C11.403 26.6667 11.9999 27.2636 11.9999 28Z" fill="white"></path>
                                        <path d="M25.3333 29.3333C26.0696 29.3333 26.6666 28.7364 26.6666 28C26.6666 27.2636 26.0696 26.6667 25.3333 26.6667C24.5969 26.6667 23.9999 27.2636 23.9999 28C23.9999 28.7364 24.5969 29.3333 25.3333 29.3333Z" fill="white"></path>
                                    </svg>
                                </Link>
                            </div>
                        </div>


                        {mobileMenuOpen && (
                            <ul className="dz-navbar_mobileLinks text-decoration-none d-lg-none list-unstyled d-flex flex-column gap-2 pt-2 pb-3 mb-0 border-top border-white border-opacity-25">
                                <li>
                                    <a href="#save-more">Save More on App</a>
                                </li>
                                <li>
                                    <a href="#sell">Sell on Daraz</a>
                                </li>
                                <li>
                                    <a href="#help">Help &amp; Support</a>
                                </li>
                                <li>
                                    <a href="#login" onClick={(e) => openLogin(e, "login")}>Login</a>
                                </li>
                                <li>
                                    <a href="#signup" onClick={(e) => openLogin(e, "register")}>Sign Up</a>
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
                        <Dropdown />
                    </div>
                )}
            </header>


            {/* Login Modal */}
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
                initialMode={modalMode}
            />
        </>
    );
}
