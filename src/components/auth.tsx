import { Button, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Apple from '../assets/images/apple.png';
import Arrow from '../assets/images/back-arrow.png';
import Google from '../assets/images/google.png';
import VerticalLogo from '../assets/images/vertical-logo.png';

const Auth = () => {
  return (
    <div>
      <Container fluid className="p-0 overflow-hidden">
        <Row>
          <Col xs={12} md={6} className="full-height-col">
            <div className="left-content">
              <Link to="/" className="arrow-link">
                <img src={Arrow} alt="Arrow" />
              </Link>
              <img src={VerticalLogo} alt="Logo" />
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div className="d-flex flex-column justify-content-center align-items-center vh-100 right-content">
              <h1>Sign Up</h1>
              <p className="my-4">
                Welcome! Manage, Track and Grow your Gym <br /> with
                Wellvantage.
              </p>
              <div className="my-4 d-flex flex-column">
                <Button
                  variant="outline-secondary"
                  className="outline-btn mt-4"
                >
                  <img src={Google} alt="Google" className="me-3" />
                  Continue with Google
                </Button>
                <Button
                  variant="outline-secondary"
                  className="outline-btn mt-4"
                >
                  <img src={Apple} alt="Apple" className="me-3" />
                  Continue with Apple
                </Button>
              </div>
              <span className="d-block my-4 or-content">OR</span>
              <Link to="/details" style={{ textDecoration: 'none' }}>
                <Button
                  className="btn-black mt-3"
                >
                  Continue
                </Button>
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Auth;
