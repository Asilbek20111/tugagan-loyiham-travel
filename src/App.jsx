import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import './App.css'
import Nav from './NavBar/Nav'
import Home from './home/home'
import Explore from './Explore/Explore'
import Book from './Book/Book'
import Travel from './Travel/Travel'
import Community from './Comminty/Comminty'
import Pg_notfound from './pg_notfound/Notfound'
import Footer from './footer/Footer'
import Sign_in from './sing/sign-in'
import In from './inPg/In'
import Search from './in_in/ticket'
import Payments from './payments/Payments'
import Sign_up from './sing/Name'
import Map from "./map/Map"
import Set from "./Set/Set"
import Our from "./bizHaqimizda/Bizhaqimizda"
import Profil from './Profil/Profil'



function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Nav />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "Explore",
          element: <Explore />,
        },
        {
          path: "/ichiga",
          element: <Set />,
        },
        {
          path: "/Explore/:id",
          element: <In />,
        },
        {
          path: "/our",
          element: <Our />
        },
        {
          path: "/profil",
          element: <Profil />
        },
        {
          path: "/node",
          element: <Search />
        },
        {
          path: "/Payments",
          element: <Payments />
        },
        {
          path: "/Book",
          element: <Book />
        },
        {
          path: "/Travel",
          element: <Travel />
        },
        {
          path: "/Community",
          element: <Community />
        },
        {
          path: "/sign-in",
          element: <Sign_in />
        },
        {
          path: "/sign-up",
          element: <Sign_up />
        },
        {
          path: "*",
          element: <Pg_notfound />
        },


      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={routes} />
      <Footer />
    </>
  )
}

export default App
