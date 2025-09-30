import { Button, Col, Form, Row } from 'react-bootstrap';
import TrashIcon from '../../assets/images/delete.png';
import './attendance.css';

const Attendance = () => {
  return (
    <div className="attendance-content">
      <h2 className="mb-5">Set Attendance Goal and Rewards</h2>
      <Form className="common-form">
        <div className="me-5">
          <Form.Group as={Row} className="mb-5">
            <Form.Label column sm="2">
              Monthly
            </Form.Label>
            <Col sm="9">
              <Form.Control type="text" placeholder="20 Days" />
            </Col>
          </Form.Group>

          <Form.Group as={Row}>
            <Form.Label column sm="2">
              Reward
            </Form.Label>
            <Col sm="9">
              <Form.Control
                as="textarea"
                placeholder="20% off on protien supplements!"
              />
            </Col>
          </Form.Group>
          <span className="delete-div">
            <img src={TrashIcon} alt="Image" />
          </span>
        </div>

        <div className="mt-5 me-5">
          <Form.Group as={Row} className="mb-5">
            <Form.Label column sm="2">
              Yearly
            </Form.Label>
            <Col sm="9">
              <Form.Control type="text" placeholder="150 Days" />
            </Col>
          </Form.Group>
          <Form.Group as={Row}>
            <Form.Label column sm="2">
              Reward
            </Form.Label>
            <Col sm="9">
              <Form.Control
                as="textarea"
                placeholder="20% off on next year’s membership!"
              />
            </Col>
          </Form.Group>
          <span className="delete-div1">
            <img src={TrashIcon} alt="Image" />
          </span>
        </div>

        <div className="button-goal">
          <Button className="btn-green">Update</Button>
        </div>
      </Form>
    </div>
  );
};

export default Attendance;
