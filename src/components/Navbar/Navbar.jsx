import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LoginModal from "../LoginModal/LoginModal";
import './Navbar.css';
import logo from "../../assets/logo.png";
import CategoryMenu from "../CategoryMenu/CategoryMenu";
import NavList from "./NavList";
import { MODAL_MODES, HOME_ROUTE } from "../../constants";
import { searchIcon, hamburgerIcon, cartIcon, arrowDownIcon } from "../../assets/icons";
import { useAuth } from "../../context";

const NAVBAR_SCROLL = {
    SHOW_THRESHOLD: 0,
    HOME_HIDE_THRESHOLD: 20,
    TOPBAR_HIDE_THRESHOLD: 550,
};

export default function Navbar({ isHomePage = false }) {
    const { user, isAuthenticated, logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [modalMode, setModalMode] = useState(MODAL_MODES.LOGIN);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHomeScrolled, setIsHomeScrolled] = useState(true);

    const ticking = useRef(false);
    const lastScrollY = useRef(0);
    const userDropdownRef = useRef(null);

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
                
                // Home hieght disable for other pages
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



    // Global listener for opening auth modal from other components
    useEffect(() => {
        const handleOpenAuth = (e) => {
            const mode = e.detail?.mode || MODAL_MODES.LOGIN;
            setModalMode(mode);
            setIsLoginModalOpen(true);
        };

        window.addEventListener('openAuth', handleOpenAuth);
        return () => {
            window.removeEventListener('openAuth', handleOpenAuth);
        };
    }, []);

    const openLogin = (e, mode = MODAL_MODES.LOGIN) => {
        if (e) e.preventDefault();
        setModalMode(mode);
        setIsLoginModalOpen(true);
    };

    const handleLoginClick = (e) => openLogin(e, MODAL_MODES.LOGIN);
    const handleRegisterClick = (e) => openLogin(e, MODAL_MODES.REGISTER);
    const handleSearchSubmit = (e) => e.preventDefault();
    const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
    const toggleUserDropdown = () => setUserDropdownOpen((prev) => !prev);
    const handleModalClose = () => setIsLoginModalOpen(false);

    const handleLogout = (e) => {
        if (e) e.preventDefault();
        setUserDropdownOpen(false);
        setMobileMenuOpen(false);
        logout();
    };




    const dropdownItems = [
        { label: 'Manage My Account', href: '#account', icon: 'bi bi-emoji-smile', linkClassName: 'dz-user-dropdown__item d-flex align-items-center' },
        { label: 'My Orders', href: '#orders', icon: 'bi bi-box-seam', linkClassName: 'dz-user-dropdown__item d-flex align-items-center' },
        { label: 'My Wishlist & Followed Stores', href: '#wishlist', icon: 'bi bi-heart', linkClassName: 'dz-user-dropdown__item d-flex align-items-center' },
        { label: 'My Reviews', href: '#reviews', icon: 'bi bi-star', linkClassName: 'dz-user-dropdown__item d-flex align-items-center' },
        { label: 'My Returns & Cancellations', href: '#returns', icon: 'bi bi-x-circle', linkClassName: 'dz-user-dropdown__item d-flex align-items-center' },
        { label: 'Logout', isButton: true, onClick: handleLogout, icon: 'bi bi-box-arrow-right', linkClassName: 'dz-user-dropdown__item dz-user-dropdown__logout d-flex align-items-center border-0 bg-transparent w-100 text-start' },
    ];

    const topbarItems = [
        { label: 'SAVE MORE ON APP', href: '#save-more', liClassName: 'd-lg-block d-none' },
        { label: 'SELL ON DARAZ', href: '#sell', liClassName: 'd-lg-block d-none' },
        { label: 'HELP & SUPPORT', href: '#help', liClassName: 'd-lg-block d-none' },
        isAuthenticated ? {
            customNode: (
                <li className="d-lg-block d-none position-relative dz-user-dropdown" ref={userDropdownRef}>
                    <button
                        type="button"
                        className="dz-topbar__user-btn d-flex align-items-center bg-transparent border-0 p-0"
                        onClick={toggleUserDropdown}
                        aria-expanded={userDropdownOpen}
                    >
                        <span className="dz-topbar__user-name">
                            {user?.name ? `${user.name}'S ACCOUNT` : `${user?.username?.toUpperCase() || 'USER'}'S ACCOUNT`}
                        </span>
                    </button>

                    {userDropdownOpen && (
                        <>
                            <div 
                                className="dz-user-dropdown__overlay" 
                                style={{position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, zIndex: 9998}} 
                                onClick={() => setUserDropdownOpen(false)}
                            />
                            <div className="dz-user-dropdown__menu shadow">
                                <NavList items={dropdownItems} ulClassName="list-unstyled mb-0" />
                            </div>
                        </>
                    )}
                </li>
            )
        } : null,
        !isAuthenticated ? { label: 'LOGIN', href: '#login', onClick: handleLoginClick, liClassName: 'd-lg-block d-none' } : null,
        !isAuthenticated ? { label: 'SIGN UP', href: '#signup', onClick: handleRegisterClick, liClassName: 'd-lg-block d-none' } : null,
        { label: 'زبان تبدیل کریں', href: '#lang', liClassName: 'd-lg-block d-none' }
    ].filter(Boolean);

    const mobileItems = [
        { label: 'Save More on App', href: '#save-more' },
        { label: 'Cart', href: '#cart' },
        { label: 'Sell on Daraz', href: '#sell' },
        { label: 'Help & Support', href: '#help' },
        ...(isAuthenticated ? [
            { label: user?.name ? `${user.name}'s Account` : `${user?.username}'s Account`, href: '#account', linkClassName: 'fw-bold' },
            { label: 'My Orders', href: '#orders', onClick: () => setMobileMenuOpen(false) },
            { label: 'My Wishlist & Followed Stores', href: '#wishlist', onClick: () => setMobileMenuOpen(false) },
            { label: 'Logout', isButton: true, onClick: handleLogout, linkClassName: 'bg-transparent border-0 p-0 text-white text-start w-100 fw-medium' },
        ] : [
            { label: 'Login', href: '#login', onClick: handleLoginClick },
            { label: 'Sign Up', href: '#signup', onClick: handleRegisterClick },
        ]),
        { label: 'زبان تبدیل کریں', href: '#lang' },
    ];

    return (
        <>
            {isLoginModalOpen && <style>{`body { overflow: hidden !important; }`}</style>}
            <header className="dz-header sticky-top">
                <div className={`dz-topbar ${isScrolled ? "dz-topbar--hidden" : ""}`}>
                    <div className="container-fluid g-0 px-6">
                        <NavList items={topbarItems} ulClassName="dz-topbar__links d-flex justify-content-end align-items-center list-unstyled mb-0 gap-lg-0 gap-md-4 gap-3 g-0" />
                    </div>
                </div>

                <nav className={`dz-navbar ${isScrolled ? "pt-15px" : "pt-11px"}`}>
                    <div className="container-fluid g-0">
                        <div className="dz-navbar__inner d-flex align-items-center gap-2 gap-lg-0 g-0 px-6">
                            <div className="logo_wrapper">
                                <Link to={HOME_ROUTE} className="dz-navbar__logo d-flex align-items-center gap-2 flex-shrink-0">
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

                                <Link to={HOME_ROUTE} className="dz-navbar_cart d-flex align-items-center d-none d-lg-block" aria-label="Cart">
                                    <img src={cartIcon} alt="Cart" width="30" height="30" />
                                </Link>
                            </div>
                        </div>

                        {mobileMenuOpen && (
                            <NavList items={mobileItems} ulClassName="dz-navbar_mobileLinks text-decoration-none d-lg-none list-unstyled d-flex flex-column gap-2 pt-2 pb-3 mb-0 border-top border-white border-opacity-25" />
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
                isLoginModalOpen={isLoginModalOpen}
                onClose={handleModalClose}
                initialMode={modalMode}
            />
        </>
    );
}
