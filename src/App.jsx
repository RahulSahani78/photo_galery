import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="text-center py-6 bg-white shadow">
        <h1 className="text-3xl font-bold text-gray-800">
          Photo Gallery
        </h1>
      </header>

      <Gallery />

    </div>
  );
}

export default App;