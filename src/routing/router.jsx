import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layouts/Layout.jsx";
import Home from "../pages/homepage/Home.jsx";
import GameCatalog from "../components/GameCatalog.jsx";
import GamesDetailsPage from "../components/GamesDetailsPage.jsx";
import GenreDetailsPage from "../components/GenreDetailsPage.jsx";
import SearchPage from "../pages/searchpage/index.jsx";
import Register from "../pages/register/index.jsx";
import Login from "../pages/login/index.jsx";
import ProtectedWrapper from "../components/ProtectedWrapper.jsx";
import UserPage from "../pages/Account/index.jsx";
import NotFoundPage from "../components/NotFoundPage.jsx";
import FavoritesPage from "../pages/favorites/index.jsx";
import GenreList from "../components/GenreList.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "",
        element: <ProtectedWrapper />,
        children: [
          { index: true, element: <Home /> },
          { path: "GameCatalog", element: <GameCatalog /> },
          { path: "games/:slug/:id", element: <GamesDetailsPage /> },
          { path: "demo/:slug", element: <GenreDetailsPage /> },
          { path: "genres", element: <GenreList /> },
          { path: "search", element: <SearchPage /> },
          { path: "user-page", element: <UserPage /> },
          { path: "preferiti", element: <FavoritesPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default router;
