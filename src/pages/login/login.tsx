import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Apple from '../../assets/images/apple.png';
import Arrow from '../../assets/images/back-arrow.png';
import Google from '../../assets/images/google.png';
import VerticalLogo from '../../assets/images/logo.png';
import OrImg from '../../assets/images/or.png';
import './login.css';

const Login = () => {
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
            <div className="d-flex flex-column justify-content-center align-items-center vh-100 right-content login-div">
              <h1 className="mt-5 pt-5 mb-5">Login</h1>
              <Form className="create-form">
                <Form.Group className="mb-4">
                  <Form.Label>Email Address</Form.Label>
                  <div className="d-flex gap-4">
                    <Form.Control type="mail" />

                    <Link to="/profile" style={{ textDecoration: 'none' }}>
                      <Button variant="success" className="btn-otp">
                        Get OTP
                      </Button>
                    </Link>
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="otp-box">
                    <Form.Label>Passcode</Form.Label>
                    <Row className="g-3">
                      {[...Array(6)].map((_, index) => (
                        <Col key={index}>
                          <Form.Control
                            type="text"
                            maxLength={1}
                            className="text-center"
                          />
                        </Col>
                      ))}
                    </Row>
                  </div>
                </Form.Group>
              </Form>

              <div className="my-5 pt-5">
                <img src={OrImg} alt="Image" />
              </div>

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
              <Link to="/signup" className="link">
                Sign Up
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
