import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { Home } from "./pages/Home";
import { GameRoom } from "./pages/GameRoom";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

function Layout() {
  return <Outlet />;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "room/:slug",
        element: <GameRoom />,
      },
    ],
  },
]);

function App() {
  return (
    <ConvexProvider client={convex}>
      <RouterProvider router={router} />
    </ConvexProvider>
  );
}

export default App;
