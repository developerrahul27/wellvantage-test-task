import { Button, Col, Row } from 'react-bootstrap';
import './subscription.css';

const Subscription = () => {
  return (
    <div className="subscription-content">
      <div className="subscription-header">
        <h2>Subscription Settings</h2>
        <p>Manage your WellVantage Membership</p>
      </div>

      <div className="current-plan">
        <h3>Current Plan </h3>
        <div className="px-4">
          <div className="current-plan-detail">
            <Row>
              <Col md={9}>
                <h4>Plan Name:</h4>
              </Col>
              <Col md={3}>
                <p>12 Months</p>
              </Col>
            </Row>

            <Row>
              <Col md={9}>
                <h4>Renewal Date:</h4>
              </Col>
              <Col md={3}>
                <p>12 July 2026</p>
              </Col>
            </Row>

            <Row>
              <Col md={9}>
                <h4>Billing Method:</h4>
              </Col>
              <Col md={3}>
                <p>Card</p>
              </Col>
            </Row>

            <Row>
              <Col md={9}>
                <h4>Manage Subscription:</h4>
              </Col>
              <Col md={3}></Col>
            </Row>
          </div>
        </div>
      </div>

      <div className="plan-info">
        <p>
          🚀 Remove all limits — leads, members, and staff, without
          restrictions.
          <br /> Save time and effort on member communication and scheduling
        </p>
        <p>
          💰 Boost client retention with wellness tools and automated reminders.
        </p>
        <p>
          📊 Save time and grow smarter with scheduling, communication, and deep
          insights.
        </p>
      </div>

      <div className="text-center my-5">
        <Button className="btn-green">Upgrade to Premium</Button>
      </div>
    </div>
  );
};

export default Subscription;
