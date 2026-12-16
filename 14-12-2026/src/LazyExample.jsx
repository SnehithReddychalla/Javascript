import { lazy, Suspense, useState } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function LazyExample() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>React.lazy() Example</h2>

      <button onClick={() => setShow(true)}>
        Open Dashboard
      </button>

      {show && (
        <Suspense fallback={<h3>Loading Dashboard...</h3>}>
          <Dashboard />
        </Suspense>
      )}
    </div>
  );
}

export default LazyExample;