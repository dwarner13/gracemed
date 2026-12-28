import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, Clock, MapPin, ChevronDown } from 'lucide-react';
import { clinic } from '../data/clinic';

const bookingOptions = [
  { label: 'New Consult (Meet and Greet)', url: 'https://www.avaemr.ca/bookings/b46cf523-9495-4164-8d29-1ebaf0ebc1ba' },
  { label: 'Walk-In', url: 'https://www.avaemr.ca/bookings/5ff9d977-468a-4373-b6a7-45d6fb183e06' },
  { label: 'Follow-Up', url: 'https://www.avaemr.ca/bookings/6b31b29e-97e5-483f-8800-412a236411e9' },
  { label: 'Prescription Refill', url: 'https://www.avaemr.ca/bookings/8cfbbffc-8171-4f7b-8867-e8e237f20ca8' },
  { label: 'Pap Smear / IUD', url: 'https://www.avaemr.ca/bookings/019215f4-5e27-42cd-b02d-5ed66d35b5c1' },
  { label: 'Form', url: 'https://www.avaemr.ca/bookings/c4350395-74a1-4931-9d46-2df92b1926b0' },
  { label: 'Annual Physical', url: 'https://www.avaemr.ca/bookings/da4c8ce0-fee4-4858-9255-7fb9cfd63188' },
  { label: 'WCB/OIS', url: 'https://www.avaemr.ca/bookings/280c9f11-35ad-4ee7-8c9e-ebcf275fe6ce' },
];

const BookingMenu = ({ mobile = false, onSelect }: { mobile?: boolean; onSelect?: () => void }) => {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className={mobile ? 'w-full' : 'relative'}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-blue-600 py-2 font-medium text-white transition duration-300 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${mobile ? 'w-full px-4' : 'px-4 xl:px-6'}`}
      >
        Book Appointment
        <ChevronDown size={18} aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={`mt-2 rounded-md border border-gray-200 bg-white py-1 shadow-lg ${mobile ? 'w-full' : 'absolute right-0 z-50 w-72'}`}
      >
        {bookingOptions.map(({ label, url }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus-visible:bg-blue-50 focus-visible:text-blue-700 focus-visible:outline-none"
              onClick={() => {
                setOpen(false);
                onSelect?.();
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const activeClass = "text-blue-600 font-medium";
  const inactiveClass = "text-gray-700 hover:text-blue-600";

  return (
    <header className="bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <div className="flex items-center">
              <Phone size={16} className="mr-2" />
              <a href={clinic.phoneHref} className="hover:underline">{clinic.phoneDisplay}</a>
            </div>
            <div className="flex items-center">
              <MapPin size={16} className="mr-2" />
              <span>{clinic.addressLine1}, {clinic.city}, {clinic.region}</span>
            </div>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-2" />
            <span>{clinic.hoursSummary}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo-mark.svg"
              alt="Grace Family Medical Clinic logo"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0"
            />
            <span className="whitespace-nowrap text-lg font-bold leading-tight text-blue-600 sm:text-xl xl:text-2xl">Grace Family Medical Clinic</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden space-x-6 lg:flex xl:space-x-8">
            <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              About Us
            </NavLink>
            <NavLink to="/doctors" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              Our Doctors
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              Services
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              Blog
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? activeClass : inactiveClass}>
              Contact
            </NavLink>
          </nav>

          {/* Book Appointment dropdown */}
          <div className="hidden lg:block">
            <BookingMenu />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <NavLink 
                to="/" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink 
                to="/about" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </NavLink>
              <NavLink 
                to="/doctors" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Our Doctors
              </NavLink>
              <NavLink 
                to="/services" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </NavLink>
              <NavLink 
                to="/blog" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => `block px-2 py-1 ${isActive ? activeClass : inactiveClass}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </NavLink>
              <BookingMenu mobile onSelect={() => setIsMenuOpen(false)} />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;