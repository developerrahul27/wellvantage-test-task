import { Button, Card, ListGroup } from 'react-bootstrap';
import LogoDashboard from '../assets/images/logo-dash.png';
import Logout from '../assets/images/logout.png';
import DashboardIcon from '../assets/images/sidebar/1.png';
import WorkoutIcon from '../assets/images/sidebar/10.png';
import LeadIcon from '../assets/images/sidebar/2.png';
import LeadsIcon from '../assets/images/sidebar/3.png';
import MemberIcon from '../assets/images/sidebar/4.png';
import MembershipIcon from '../assets/images/sidebar/5.png';
import AttendanceIcon from '../assets/images/sidebar/6.png';
import EmployeeIcon from '../assets/images/sidebar/7.png';
import RevenueIcon from '../assets/images/sidebar/8.png';
import ExpenseIcon from '../assets/images/sidebar/9.png';
import User from '../assets/images/user.png';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div>
        <div className="text-center mb-4">
          <img src={LogoDashboard} alt="Logo" />
        </div>
        <ListGroup variant="flush" className="menu-items">
          <ListGroup.Item action>
            <img src={DashboardIcon} alt="Image" /> Dashboard
          </ListGroup.Item>
          <ListGroup.Item action>
            <img src={LeadIcon} alt="Image" /> Lead Management
          </ListGroup.Item>
          <ListGroup.Item action>
            {' '}
            <img src={LeadsIcon} alt="Image" /> WellVantage Leads
          </ListGroup.Item>
          <ListGroup.Item action>
            {' '}
            <img src={MemberIcon} alt="Image" /> Member Management
          </ListGroup.Item>
          <ListGroup.Item action>
            <img src={MembershipIcon} alt="Image" /> Membership Management
          </ListGroup.Item>
          <ListGroup.Item action>
            <img src={AttendanceIcon} alt="Image" />
            Attendance Tracking
          </ListGroup.Item>
          <ListGroup.Item action>
            <img src={EmployeeIcon} alt="Image" />
            Employee Management
          </ListGroup.Item>
          <ListGroup.Item action>
            <img src={RevenueIcon} alt="Image" /> Revenue Management
          </ListGroup.Item>
          <ListGroup.Item action>
            {' '}
            <img src={ExpenseIcon} alt="Image" /> Expense Management & Profit
          </ListGroup.Item>
          <ListGroup.Item action>
            {' '}
            <img src={WorkoutIcon} alt="Image" /> Workout Management
          </ListGroup.Item>
        </ListGroup>
        <div className="mt-5">
          <Card>
            <Card.Body className="gap-3">
              <img src={User} alt="Image" />
              <h6>David Smith</h6>
            </Card.Body>
          </Card>
          <Button variant="success" className="logout-btn ms-4">
            <img src={Logout} alt="Image" /> Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
