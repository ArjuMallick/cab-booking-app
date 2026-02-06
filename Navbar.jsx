import { Link } from "react-router-dom";
import { Navbar as BNavbar, Nav, Container, Button } from "react-bootstrap";
import { CarFront } from "lucide-react";

function Navbar() {
  return (
    <BNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Logo */}
        <BNavbar.Brand
          as={Link}
          to="/"
          className="fw-bold d-flex align-items-center"
        >
          <CarFront className="me-2 text-warning" size={22} />
          QuickCab
        </BNavbar.Brand>

        <BNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/">Landing</Nav.Link>
            <Nav.Link as={Link} to="/home">Book Ride</Nav.Link>

            <Nav.Link as={Link} to="/login" className="ms-lg-3">
              <Button variant="outline-light" size="sm">
                Login
              </Button>
            </Nav.Link>

            <Nav.Link as={Link} to="/register">
              <Button variant="warning" size="sm">
                Register
              </Button>
            </Nav.Link>
          </Nav>
        </BNavbar.Collapse>
      </Container>
    </BNavbar>
  );
}

export default Navbar;
