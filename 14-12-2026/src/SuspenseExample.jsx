import { lazy, Suspense, useState } from "react";

const Profile = lazy(() => import("./Profile"));

function SuspenseExample() {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div>
      <h2>React Suspense Example</h2>

      <button onClick={() => setShowProfile(true)}>
        Show Profile
      </button>

      {showProfile && (
        <Suspense fallback={<h3>Loading Profile...</h3>}>
          <Profile />
        </Suspense>
      )}
    </div>
  );
}

export default SuspenseExample;