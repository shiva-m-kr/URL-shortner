import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import StatsPanel from "./components/StatsPanel";
import WhyUsGrid from "./components/WhyUsGrid";
import Footer from "./components/Footer";
import ToastStack from "./components/Toast";
import { useToast } from "./hooks/useToast";

function App() {
  const { toasts, showToast, dismiss } = useToast();

  return (
    <div className="min-h-screen bg-canvas font-body text-ink antialiased">
      <Navbar />
      <main>
        <Hero showToast={showToast} />
        <FeatureCards />
        <StatsPanel showToast={showToast} />
        <WhyUsGrid />
      </main>
      <Footer />
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

export default App;
