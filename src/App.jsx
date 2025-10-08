
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router'
import Header from './Component/Header'
import Home from './Pages/Home'
import Footer from './Component/Footer'
import About from './Pages/About'
import News from './Pages/News'
import Contact from './Pages/Contact'
function Lauout() {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>

    </>
  )
}

function App() {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Lauout></Lauout>,
      children: [
        { path: "/", element: <Home></Home> },
        { path: "/About", element: <About></About> },
        { path: "/News", element: <News></News> },
        { path: "/Contact", element: <Contact></Contact> }
      ]
    }
  ])
  console.log(router);


  return (
    <>
      <RouterProvider router={router} />
      {/* <Header></Header> */}
    </>
  )
}

export default App
