import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import BookingMenu from './BookingMenu';

interface CTAProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
  showPhone?: boolean;
}

const CTA = ({
  title = "Ready to Schedule Your Appointment?",
  subtitle = "Our team of healthcare professionals is here to provide you with the best medical care.",
  buttonText = "Book an Appointment",
  buttonLink,
  showPhone = true,
}: CTAProps) => {
  const isExternal = buttonLink ? /^https?:\/\//.test(buttonLink) : false;
  const buttonClass =
    "inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-md font-medium text-lg transition duration-300";

  return (
    <section className="bg-blue-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">{subtitle}</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {!buttonLink ? (
            <BookingMenu className={buttonClass} align="start">{buttonText}</BookingMenu>
          ) : isExternal ? (
            <a
              href={buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              {buttonText}
            </a>
          ) : (
            <Link to={buttonLink} className={buttonClass}>
              {buttonText}
            </Link>
          )}

          {showPhone && (
            <a 
              href={clinic.phoneHref} 
              className="flex items-center text-white border-2 border-white hover:bg-blue-700 px-8 py-3 rounded-md font-medium text-lg transition duration-300"
            >
              <Phone size={20} className="mr-2" />
              Call {clinic.phoneDisplay}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTA;
