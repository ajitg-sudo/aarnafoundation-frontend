import LeftoverFoodSection from './components/LeftoverFoodSection';

function App() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="container-custom flex items-center justify-between py-4">
          <p className="font-display text-lg font-semibold text-primary-800">Aarna Foundation</p>
          <p className="text-sm text-neutral-500">Leftover Food Initiative</p>
        </div>
      </header>

      <LeftoverFoodSection />

      <section id="contribute" className="section bg-neutral-50">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="mb-4 text-neutral-900">Every contribution makes a difference</h2>
          <p className="text-base leading-relaxed text-neutral-700 sm:text-lg">
            Share surplus meals from your household, restaurant, hotel, or event. Together we can
            turn leftover food into smiles for families who need it most.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
