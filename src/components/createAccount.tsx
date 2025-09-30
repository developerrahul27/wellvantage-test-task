import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Arrow from '../assets/images/back-arrow.png';
import VerticalLogo from '../assets/images/vertical-logo.png';
import './createAccount.css';

const CreateAccount = () => {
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
            <div className="d-flex flex-column my-5 right-content">
              <h1 className="mt-5 pt-5 mb-5">Create Account</h1>
              <Form className="create-form">
                <Form.Group className="mb-4">
                  <Form.Label>Email Address</Form.Label>
                  <div className="d-flex gap-4">
                    <Form.Control type="mail" />
                    <Link to="/profile" style={{ textDecoration: 'none' }}>
                      <Button variant="success" className="btn-verify">
                        Verify
                      </Button>
                    </Link>
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="otp-box">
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
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CreateAccount;
