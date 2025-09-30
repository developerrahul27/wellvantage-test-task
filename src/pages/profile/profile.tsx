import { Button, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProfileIcon from '../../assets/images/profile.png';
import SwitchIcon from '../../assets/images/profile/1.png';
import WellIcon from '../../assets/images/profile/10.png';
import UnitIcon from '../../assets/images/profile/11.png';
import LogoutIcon from '../../assets/images/profile/12.png';
import EditIcon from '../../assets/images/profile/2.png';
import AddIcon from '../../assets/images/profile/3.png';
import AdvertiseIcon from '../../assets/images/profile/4.png';
import InboxIcon from '../../assets/images/profile/5.png';
import YogaIcon from '../../assets/images/profile/6.png';
import GoalIcon from '../../assets/images/profile/7.png';
import DeviceIcon from '../../assets/images/profile/8.png';
import BioIcon from '../../assets/images/profile/9.png';

const linksGroup = [
  { text: 'Switch Gym', img: SwitchIcon, link: '/help' },
  { text: 'Edit Profile', img: EditIcon, link: '/edit-profile' },
  { text: 'Add Gym', img: AddIcon, link: '/upgrade' },
  {
    text: 'Advertise Your Gym',
    img: AdvertiseIcon,
    link: '/advertise',
  },
  { text: 'Message Inbox', img: InboxIcon, link: '/message-inbox' },
  {
    text: 'Yoga and Zumba Session',
    img: YogaIcon,
    link: '/yoga-zumba',
  },
  {
    text: 'Set Attendance Goals and Rewards',
    img: GoalIcon,
    link: '/attendance-goals',
  },
  {
    text: 'Biometric Devices',
    img: DeviceIcon,
  },
  {
    text: 'Biometric Attendance',
    img: BioIcon,
  },
  {
    text: 'WellVantage Subscription',
    img: WellIcon,
    link: '/subscription',
  },
  {
    text: 'Unit Preferences',
    img: UnitIcon,
  },
  { text: 'Logout', img: LogoutIcon },
];

const Profile = () => {
  return (
    <div>
      <div className="header">
        <h1>Profile</h1>
        <div className="profile-img">
          <img src={ProfileIcon} alt="Image" />
        </div>
      </div>
      <div className="px-4 mt-3 list-button">
        <Stack gap={3}>
          {linksGroup.map((item, index) => (
            <Link
              to={item.link || '#'}
              style={{ textDecoration: 'none', color: 'black' }}
              key={index}
            >
              <Button
                variant="light"
                className="d-flex align-items-center gap-3"
              >
                <img src={item.img} alt="" width={20} height={20} />
                {item.text}
              </Button>
            </Link>
          ))}
        </Stack>
      </div>
    </div>
  );
};

export default Profile;
