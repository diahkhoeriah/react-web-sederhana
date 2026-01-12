import '../assets/css/Navbar.css'

function Navbar() {
  return (
    <nav>
      <div className="wrapper">
        <div className="logo">DK Cooks</div>
        <div className="menu">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

