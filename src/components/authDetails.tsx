import {
  Button,
  Col,
  Container,
  Form,
  FormCheck,
  InputGroup,
  Row,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Arrow from '../assets/images/back-arrow.png';
import VerticalLogo from '../assets/images/vertical-logo.png';

const AuthDetails = () => {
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
            <div className="d-flex flex-column justify-content-center vh-100 right-content">
              <h1>Details</h1>
              <div className="detail">
                <p>Let’s build your gym’s digital HQ! 🏋️‍♂️</p>
                <div className="inner-detail">
                  <p>
                    Enter your name, address & contact so we can tailor
                    everything for your business.
                  </p>

                  <Form>
                    <Form.Group className="mb-4">
                      <Form.Label>Gym Name*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>
                        Gym Owner’s First Name*
                        <span className="d-block">
                          (will have access to all features of the app)
                        </span>
                      </Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Last Name*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Address Line 1*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Address Line 2*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>City*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>State*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Country*</Form.Label>
                      <Form.Control type="text" />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Phone Number</Form.Label>
                      <div className="d-flex gap-4">
                        <InputGroup>
                          <Form.Select style={{ maxWidth: '80px' }}>
                            <option value="+91">+91</option>
                            <option value="+1">+1</option>
                            <option value="+44">+44</option>
                          </Form.Select>
                          <Form.Control
                            type="text"
                            placeholder="Enter phone number"
                          />
                        </InputGroup>
                        <Button variant="success" className="btn-verify">
                          Verify
                        </Button>
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <div className="otp-box">
                        <Row className="g-2">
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

                    <Form.Group className="check-agree">
                      <FormCheck type="checkbox">
                        <FormCheck.Input id="privacyCheck" />
                        <FormCheck.Label htmlFor="privacyCheck">
                          I agree to the <a href="#">Privacy Policy</a>.
                        </FormCheck.Label>
                      </FormCheck>
                    </Form.Group>
                  </Form>
                </div>
              </div>
              <div className="text-center">
                <Link to="/create-account" style={{ textDecoration: 'none' }}>
                  <Button className="btn-green mt-3">Next</Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AuthDetails;
