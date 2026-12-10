import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Glava from '../components/Glava'
import Noga from '../components/Noga'
import './Layout.css'

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <a href="#vsebina" className="povezava-preskoka">
        Preskoči na vsebino
      </a>
      <Glava />
      <main id="vsebina" className="layout__main">
        <Outlet />
      </main>
      <Noga />
    </div>
  )
}

export default Layout
