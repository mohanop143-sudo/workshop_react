import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import Categories from '../components/Categories';
import Stats from '../components/Stats';
import Workshops from '../components/Workshops';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import RegisterModal from '../components/RegisterModal';

export default function Home() {
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [selectedWorkshop, setSelectedWorkshop] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const hash = location.hash;
        if (hash) {
            if (hash === '#register') {
                setIsRegisterModalOpen(true);
                // Clear the hash after opening the modal
                navigate('/', { replace: true });
            } else {
                const targetId = hash.substring(1);
                // Delay to ensure the DOM is fully rendered
                const timer = setTimeout(() => {
                    const element = document.getElementById(targetId);
                    if (element) {
                        const headerOffset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.scrollY - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }, 150);
                return () => clearTimeout(timer);
            }
        }
    }, [location.hash, navigate]);

    const handleSelectWorkshop = (workshopName) => {
        setSelectedWorkshop(workshopName);
        setIsRegisterModalOpen(true);
    };

    const handleOpenRegisterModal = () => {
        setSelectedWorkshop('');
        setIsRegisterModalOpen(true);
    };

    const handleCloseRegisterModal = () => {
        setIsRegisterModalOpen(false);
        setSelectedWorkshop('');
    };

    return (
        <div>
            {/* Navigation */}
            <Navbar onOpenRegisterModal={handleOpenRegisterModal} />

            {/* Floating Background Shapes */}
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>

            {/* Main Content Sections */}
            <div className="app-container">
                <Hero onOpenRegisterModal={handleOpenRegisterModal} />
                <About onOpenRegisterModal={handleOpenRegisterModal} />
                <WhyChooseUs />
                <Categories />
                <Stats />
                <Workshops onSelectWorkshop={handleSelectWorkshop} />
                <CTA onOpenRegisterModal={handleOpenRegisterModal} />
                <FAQ />
                <Contact />
                <Footer onOpenRegisterModal={handleOpenRegisterModal} />
            </div>

            {/* Registration Modal */}
            <RegisterModal 
                isOpen={isRegisterModalOpen} 
                onClose={handleCloseRegisterModal} 
                selectedWorkshop={selectedWorkshop}
            />
        </div>
    );
}
