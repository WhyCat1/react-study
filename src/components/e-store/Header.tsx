function Header() {
  const openHour = 9;
  const closeHour = 21;
  const currentlyHour = new Date().getHours();
  const isOpen = currentlyHour >= openHour && currentlyHour < closeHour;

  return (
    <header className="header">
      <h1>Electronik Store</h1>
      <nav className="nav">
        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Catalog</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
      <div className="working-hours">
        {isOpen ? (
          <p>
            We are open until {closeHour}:00. Come visit us or order online.
          </p>
        ) : (
          <p>We are closed. We will open at {openHour}:00.</p>
        )}
      </div>
    </header>
  );
}

export default Header;
