import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from './components/Home'
import Navbar from './components/Navbar'
import AboutUs from './components/AboutUs'
import Price from './components/Price'
import ContactUs from './components/ContactUs'
import Booking from './components/Booking'

// A Layout component ensures the Navbar doesn't remount on every navigation
const RootLayout = () => (
  <>
    <Navbar />
    <main>
      <Outlet />
    </main>
  </>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "aboutus",
        element: <AboutUs />,
      },
      { path: "price", element: <Price /> },
      { path: "contact", element: <ContactUs /> },
      { path: "booking", element: <Booking /> },
    ],
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App
