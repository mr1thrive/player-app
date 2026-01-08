import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:"url('https://d1csarkz8obe9u.cloudfront.net/posterpreviews/modern-simple-football-stadium-arena-design-template-f8813293d5a9cac2b14905c9eb2e03bd_screen.jpg?ts=1731747705')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
      }}
    >
      {/* NAVBAR */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#">Player Hub</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link href="#live">Live Update</Nav.Link>
              <Nav.Link href="#players">Players</Nav.Link>
              <Nav.Link href="#managers">Managers</Nav.Link>
              <Nav.Link href="#tools">Tools</Nav.Link>
              <Nav.Link href="#leagues">Leagues</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* HERO SECTION */}
      <Container className="text-center mt-5 pt-5">
        <h1
          className="display-4"
          style={{ textShadow: "2px 2px 6px black", fontWeight: "bold" }}
        >
          Welcome to the Player Hub
        </h1>
        <p className="lead" style={{ textShadow: "2px 2px 4px black" }}>
          Explore players, managers, leagues, tools & live match updates.
        </p>

        {/* MENU BUTTONS */}
        <div className="mt-4 d-flex justify-content-center flex-wrap">
          <Button variant="light" className="m-2 px-4" href="#live">
            Live Update
          </Button>
          <Button variant="light" className="m-2 px-4" href="#players">
            Players
          </Button>
          <Button variant="light" className="m-2 px-4" href="#managers">
            Managers
          </Button>
          <Button variant="light" className="m-2 px-4" href="#tools">
            Tools
          </Button>
          <Button variant="light" className="m-2 px-4" href="#leagues">
            Leagues
          </Button>
        </div>
      </Container>

      {/* PLAYER LIST SECTION */}
      <Container id="players">
        <PlayersList />
      </Container>

      {/* FOOTER */}
      <footer className="bg-dark text-center py-3 mt-5">
        <div className="mb-2">
          <FaFacebook size={24} className="mx-2" />
          <FaTwitter size={24} className="mx-2" />
          <FaInstagram size={24} className="mx-2" />
          <FaLinkedin size={24} className="mx-2" />
        </div>
        <small>&copy; 2026 Player Hub</small>
      </footer>
    </div>
  );
}

export default App;
