import "./App.css";

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Emergency from "./components/Emergency";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SafetyTips from "./pages/SafetyTips";
import EmergencyContacts from "./pages/EmergencyContacts";
import AIAssistant from "./pages/AIAssistant";
 import Weather from "./pages/Weather";
 import Location from "./pages/Location";
 import SOS from "./pages/SOS";
 import Profile from "./pages/Profile";
 import Stats from "./components/Stats";
 import Banner from "./components/Banner";
 import Explore from "./pages/Explore";
 import AuthBanner from "./components/AuthBanner";


function Home() {
  return (
    <>
      <Navbar />
      <AuthBanner />
      <Hero />
      <Stats />
      <Banner />
      <Features />
      <Emergency />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/safety-tips" element={<SafetyTips />} />
      <Route path="/emergency-contacts" element={<EmergencyContacts />} />
      <Route path="/ai-assistant" element={<AIAssistant />} />
      <Route path="/weather" element={<Weather />} />
     <Route path="/location" element={<Location />} />
     <Route path="/sos" element={<SOS />} />
     <Route path="/profile" element={<Profile />} />
     <Route path="/explore" element={<Explore />} />
    </Routes>
  );
}

export default App;