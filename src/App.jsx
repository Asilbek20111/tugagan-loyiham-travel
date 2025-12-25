import { createBrowserRouter, RouterProvider, Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import Nav from './NavBar/Nav'
import Footer from './footer/Footer'
import Home from './home/home'
import Explore from './Explore/Explore'
import Book from './Book/Book'
import Travel from './Travel/Travel'
import Pg_notfound from './pg_notfound/Notfound'
import Sign_in from './sing/sign-in'
import Sign_up from './sing/Name'
import In from './inPg/In'
import Search from './in_in/ticket'
import Payments from './payments/Payments'
import Map from './map/Map'
import Set from './Set/Set'
import Our from './bizHaqimizda/Bizhaqimizda'
import Profil from './Profil/Profil'


function Loader() {
  return <div className="loaders"></div>
}


function Layout() {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      {loading && <Loader />}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "Explore", element: <Explore /> },
        { path: "Explore/:id", element: <In /> },
        { path: "ichiga", element: <Set /> },
        { path: "our", element: <Our /> },
        { path: "profil", element: <Profil /> },
        { path: "node", element: <Search /> },
        { path: "Payments", element: <Payments /> },
        { path: "Payments/:id", element: <Set /> },
        { path: "/map", element: <Map/>}, 
        { path: "Book", element: <Book /> },
        { path: "Travel", element: <Travel /> },
        { path: "sign-in", element: <Sign_in /> },
        { path: "sign-up", element: <Sign_up /> },
        { path: "*", element: <Pg_notfound /> },
      ]
    }
  ])

  return <RouterProvider router={routes} />
}

export default App
