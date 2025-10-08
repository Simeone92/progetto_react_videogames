import { createBrowserRouter } from "react-router";
import Layout from "../components/Layouts/Layout";
import Home from "../pages/homepage/Home";
import GameCatalog from "../components/GameCatalog";
import GamesDetailsPage from "../components/GamesDetailsPage";
import GenreDetailsPage from "../components/GenreDetailsPaige";
import SearchPage from "../pages/searchpage/index.jsx";
import RegisterPage from "../pages/register/index.jsx";
import LoginPage from "../pages/login/index.jsx";  

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "GameCatalog",
        Component: GameCatalog
      },
      {
        path: "games/:slug/:id",
        Component: GamesDetailsPage
      },
      
      {
        path: "demo/:slug",
        Component: GenreDetailsPage
      },
      {
        path: "search",
        Component: SearchPage
      },
      // Rotta di Registrazione
      {
        path: "register",
        Component: RegisterPage
      },
      // Rotta di Login
      {
        path: "login",
        Component: LoginPage
      }



    ],
  },

]);

export default router;