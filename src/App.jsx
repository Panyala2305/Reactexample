import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Hero />

      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-center mb-8">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Card
            title="Web Development"
            description="We build responsive websites using React."
          />

          <Card
            title="UI Design"
            description="Clean and simple user interfaces."
          />

          <Card
            title="Support"
            description="We provide continuous maintenance."
          />
        </div>
      </section>
    </div>
  );
}

export default App;
