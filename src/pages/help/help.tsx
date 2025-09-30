import { Accordion } from 'react-bootstrap';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Link } from 'react-router-dom';
import './help.css';

const Help = () => {
  return (
    <div className="help-content">
      <Tabs
        defaultActiveKey="help"
        id="uncontrolled-tab-example"
        className="mb-3"
      >
        <Tab eventKey="notification" title="Notification">
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.{' '}
          </p>
        </Tab>
        <Tab eventKey="messages" title="Messages">
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </Tab>
        <Tab eventKey="help" title="Help">
          <div className="mt-4">
            <h1>Help And Support</h1>

            <div className="faq-content">
              <h3>FAQs</h3>

              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>What is WellVantage?</Accordion.Header>
                  <Accordion.Body>
                    <p>
                      WellVantage is your all-in-one fitness and wellness
                      companion - track workouts,meditate,log meals,and stay on
                      top of your health with smart insights.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>
                    Do I need a gym membership to use the app?
                  </Accordion.Header>
                  <Accordion.Body>
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, when an unknown
                      printer took a galley of type and scrambled it to make a
                      type specimen book.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>
                    How Does meal tracking work?
                  </Accordion.Header>
                  <Accordion.Body>
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, when an unknown
                      printer took a galley of type and scrambled it to make a
                      type specimen book.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>
                    What do I get with Premium?
                  </Accordion.Header>
                  <Accordion.Body>
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, when an unknown
                      printer took a galley of type and scrambled it to make a
                      type specimen book.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="4">
                  <Accordion.Header>Is my data secure?</Accordion.Header>
                  <Accordion.Body>
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, when an unknown
                      printer took a galley of type and scrambled it to make a
                      type specimen book.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              <Link to="#" className="links">
                Terms & Privacy Policy
              </Link>
              <Link to="#" className="links">
                Request Account Disablement/ Date Deletion
              </Link>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default Help;
