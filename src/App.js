// App.js
import React from "react";
import { Navbar, Container, Nav, Card, Row, Col } from "react-bootstrap";

const App = () => {
  return (
    <>
      {/* React Fragment */}
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-5 text-center">
          <h1>Welcome to My React-Bootstrap App</h1>
          <p className="text-muted">Here are some cool Bootstrap cards!</p>

          {/* Cards Section */}
          <Row className="mt-4 g-4">
            <Col md={4}>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.squarespace-cdn.com/content/v1/607f89e638219e13eee71b1e/1684821560422-SD5V37BAG28BURTLIXUQ/michael-sum-LEpfefQf4rU-unsplash.jpg"
                />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is a simple card built using React-Bootstrap, it has the picture of a cat.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.squarespace-cdn.com/content/v1/607f89e638219e13eee71b1e/1684821560422-SD5V37BAG28BURTLIXUQ/michael-sum-LEpfefQf4rU-unsplash.jpg"
                />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                   another card with the same picture of the same cat
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.squarespace-cdn.com/content/v1/607f89e638219e13eee71b1e/1684821560422-SD5V37BAG28BURTLIXUQ/michael-sum-LEpfefQf4rU-unsplash.jpg"
                />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    last one i promise 🤪.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default App;
