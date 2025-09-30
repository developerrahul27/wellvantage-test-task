import { Button, Col, ListGroup, Row } from 'react-bootstrap';
import './upgrade.css';

const Upgrade = () => {
  return (
    <div className="subscription-main">
      <h2 className="text-center">Upgrade Your Gym’s Growth Engine</h2>

      <div className="gym-growth">
        <div className="gym-info">
          <p>
            🚀 Remove all limits — leads, members, and staff, without
            restrictions.
          </p>
          <p>
            💰 Boost client retention with wellness tools and automated
            reminders.
          </p>
          <p>
            📊 Save time and grow smarter with scheduling, communication, and
            deep insights.
          </p>
        </div>

        <Row>
          <Col md={{ span: 8, offset: 2 }}>
            <div className="gym-plan">
              <p className="gym-plan-number">1 Gym Plan</p>
              <ListGroup as="ul">
                <ListGroup.Item as="li">
                  <span style={{ borderColor: '#28A745' }}></span>3 Months -
                  ₹2,999
                </ListGroup.Item>
                <ListGroup.Item as="li">
                  <span></span>6 Months -₹4,999(17% off) ⭐ Most Popular
                </ListGroup.Item>
                <ListGroup.Item as="li">
                  <span></span>12 Months -₹8,999(25% off) 🥇Best Value
                </ListGroup.Item>
              </ListGroup>
              <div className="text-center">
                <Button className="btn-green">Pay ₹8,999 Now</Button>
              </div>

              <p className="renew">Auto-renews. Cancel anytime.</p>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Upgrade;
