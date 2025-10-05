import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Sections from "./components/Sections";
import Banner from "./components/Banner";
import HowItWorks from "./pages/HowItWorks";
import Merchants from "./pages/Merchants";
import Marketers from "./pages/Marketers";
import Contact from "./pages/Contact";

function Home(){
	return(
		<>
			<Banner/>
			<Hero/>
			<Sections/>
		</>
		)
}

function App(){
	return(
		<Router>
			<Header/>
			<div className="min-h-screen flex flex-col">
				<main className="flex-grow">
					<Routes>
						<Route path="/" element={<Home/>}/>
						<Route path="/how" element={<HowItWorks/>}/>
						<Route path="/merchants" element={<Merchants/>}/>
						<Route path="/marketers" element={<Marketers/>}/>
						<Route path="/contact" element={<Contact/>}/>
					</Routes>
				</main>
			</div>
			<Footer/>
		</Router>
		)
}

export default App;
