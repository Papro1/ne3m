import Banner from "../components/Banner";
import Hero from "../components/Hero";
import Sections from "../components/Sections";
import HowItWorks from "../pages/HowItWorks";
import Merchants from "../pages/Merchants";
import Marketers from "../pages/Marketers";
import Contact from "../pages/Contact";

export default function Home(){
	return(
		<>
			<Banner/>
			<Hero/>
			<Sections/>
			<HowItWorks/>
			<Merchants/>
			<Marketers/>
			<Contact/>
		</>
		)
}