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

function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Nav />, // Nav doim yuqorida
      children: [
        { index: true, element: <Home /> },
        { path: "Explore", element: <Explore /> },
        { path: "Book", element: <Book /> },
        { path: "Travel", element: <Travel /> },
        { path: "Community", element: <Community /> },
        { path: "*", element: <Pg_notfound /> },
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={routes} />
      <Footer /> {/* Footer har doim chiqadi */}
    </>
  )
}

export default App
