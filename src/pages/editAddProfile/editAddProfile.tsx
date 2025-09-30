import { Button, Col, Form, InputGroup, Row } from 'react-bootstrap';
import './editAddProfile.css';

const EditOrAddProfile = () => {
  return (
    <div className="edit-profile">
      <Form>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-4">
              <Form.Label style={{ marginTop: '30px' }}>Gym Name*</Form.Label>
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
              <Form.Label>City*</Form.Label>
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
                  <Form.Control type="text" placeholder="Enter phone number" />
                </InputGroup>
                <Button variant="success" className="btn-verify">
                  Verify
                </Button>
              </div>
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
              <div className="text-center">
                <Button className="btn-green mt-4">Update</Button>
              </div>
            </Form.Group>
          </Col>

          <Col md={6}>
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
              <Form.Label>Address Line 2*</Form.Label>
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
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <div className="text-center mt-5">
              <Button className="btn-green mt-4">Add Gym</Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default EditOrAddProfile;
