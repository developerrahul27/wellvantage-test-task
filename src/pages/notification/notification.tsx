import { Button, Form } from 'react-bootstrap';
import './notification.css';

const Notification = () => {
  return (
    <div className="notification-content">
      <Form className="common-form">
        <Form.Group className="form-group">
          <Form.Control as="textarea" placeholder="Up to 15 words" />
          <span>15 words left</span>
        </Form.Group>

        <div className="text-center pt-5 mt-5">
          {' '}
          <Button className="btn-green">Update</Button>
        </div>
      </Form>
    </div>
  );
};

export default Notification;
