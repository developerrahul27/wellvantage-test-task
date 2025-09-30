import { Button, Col, Form, Row } from 'react-bootstrap';
import './advertise.css';

const Advertise = () => {
  return (
    <div className="advertise-content">
      <h2>Share your location to make it available on our B2C app</h2>

      <Form className="common-form">
        <Form.Group as={Row}>
          <Form.Label column sm="3">
            Google Maps link
          </Form.Label>
          <Col sm="9">
            <Form.Control as="textarea" rows={3} />
          </Col>
        </Form.Group>

        <p className="or-text">Or</p>

        <Form.Group as={Row} className="mb-5">
          <Form.Label column sm="3">
            Latitude
          </Form.Label>
          <Col sm="9">
            <Form.Control type="text" />
          </Col>
        </Form.Group>
        <Form.Group as={Row}>
          <Form.Label column sm="3">
            Longitude
          </Form.Label>
          <Col sm="9">
            <Form.Control type="text" />
          </Col>
        </Form.Group>

        <div className="text-center pt-5 mt-5">
          {' '}
          <Button className="btn-green">Update</Button>
        </div>
      </Form>
    </div>
  );
};

export default Advertise;
