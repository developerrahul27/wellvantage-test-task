import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './innerHeader/header';

const Layout = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <div>
          <Header />
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
