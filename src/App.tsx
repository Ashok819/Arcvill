import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Home from "@/pages/Home";

function App() {
  return (
    <div className="bg-base min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Future routes ready to be added here, e.g.: */}
          {/* <Route path="/projects/:id" element={<ProjectDetail />} /> */}
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
