import { lazy, Suspense, useState } from "react";

const Reports = lazy(() => import("./Reports"));

function LazyLoading() {
  const [showReports, setShowReports] = useState(false);

  return (
    <div>
      <h2>React Lazy Loading</h2>

      <button onClick={() => setShowReports(true)}>
        Load Reports
      </button>

      {showReports && (
        <Suspense fallback={<p>Loading Reports...</p>}>
          <Reports />
        </Suspense>
      )}
    </div>
  );
}

export default LazyLoading;