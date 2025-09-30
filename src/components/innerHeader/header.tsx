import { Button } from 'react-bootstrap';
import BackIcon from '../../assets/images/back-arrow.png';
import RefreshIcon from '../../assets/images/refresh.png';
import './header.css';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pageTitles = {
    '/profile': 'Profile',
    '/edit-profile': 'Edit Profile',
    '/yoga-zumba': 'Yoga & Zumba',
    '/attendance-goals': 'Attendance Goals',
    '/subscription': 'Subscription',
    '/help': 'Help Center',
    '/message-inbox': 'Notifications',
    '/advertise': 'Advertise Your Gym',
    '/upgrade': 'Upgrade Plan',
  };

  const getHeaderTitle = () => {
    return (
      pageTitles[location.pathname as keyof typeof pageTitles] || 'Welcome'
    );
  };

  return (
    <div className="d-flex justify-content-between align-items-center header">
      <h1 className="mb-0">{getHeaderTitle()}</h1>
      <div>
        <img src={RefreshIcon} alt="refresh" />
        <Button
          onClick={() => navigate(-1)}
          style={{
            marginLeft: '15px',
            backgroundColor: 'transparent',
            border: 'none',
          }}
        >
          <img src={BackIcon} alt="back" />
        </Button>
      </div>
    </div>
  );
};

export default Header;
