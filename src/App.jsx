import AppLayout from "./layouts/AppLayout";
import SearchPanel from "./components/SearchPanel";
function App() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto px-8 py-12">

        <div className="text-center mt-16">

          <p className="text-blue-700 font-semibold text-sm mb-4">
            TRUST-AWARE AI RESEARCH
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            Ask questions.
            <br />
            <span className="text-blue-700">
              Get evidence-backed answers.
            </span>
          </h1>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto">
            EVIDEX helps you find reliable information,
            evaluate supporting evidence, and identify
            unsupported claims.
          </p>

        </div>
        <SearchPanel />
      </div>
    </AppLayout>
  );
}

export default App;
