import { NavLink, Outlet } from 'react-router'

function SiteLayout() {
  return (
    <div className="site-layout">
      <header className="site-header">
        <a className="brand" href="/">
          WANDILE-LAB
        </a>

        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/cv">CV</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>
    </div>
  )
}

export default SiteLayout
