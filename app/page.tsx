import { Suspense } from "react";
import dynamic from "next/dynamic";

// Dynamically import the main page component to maintain compatibility
const HomePage = dynamic(() => import("../pages/index"), {
  ssr: true,
  loading: () => <div>Loading...</div>,
});

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePage />
    </Suspense>
  );
}
