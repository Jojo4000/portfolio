import { Outlet } from 'react-router'

import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'
import useScrollToHash from '../../hooks/useScrollToHash'

function MainLayout() {
  useScrollToHash()

  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />
    </>
  )
}

export default MainLayout