import { NavBarLinks } from "@/Data/NavBarData";
import NavBar from "@/components/NavBar";
import HeroSection from './HeroSection';
import MockTransaction from "@/components/MockTransaction";

function MainSection() {
    return (
        <div className="w-full">
            <NavBar links={NavBarLinks} />
            <HeroSection />
            <MockTransaction/>
        </div>
    );
}

export default MainSection;