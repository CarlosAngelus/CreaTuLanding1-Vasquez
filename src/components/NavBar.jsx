import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem",
      background: "#f5f5f5"
    }}>
      <h2>MiTienda</h2>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
      </ul>
      <CartWidget />
    </nav>
  );
}

export default NavBar;