import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AuthDetails from './components/authDetails';
import CreateAccount from './components/createAccount';
import Advertise from './pages/advertise/advertise';
import Attendance from './pages/attendance/attendance';
import Dashboard from './pages/dashboard/dashboard';
import EditOrAddProfile from './pages/editAddProfile/editAddProfile';
import Help from './pages/help/help';
import Login from './pages/login/login';
import Notification from './pages/notification/notification';
import Signup from './pages/signup/signup';
import Subscription from './pages/subscription/subscription';
import Upgrade from './pages/upgrade/upgrade';
import Welcome from './pages/welcome-pages/welcome';
import Yoga from './pages/yoga/yoga';
import Layout from './components/layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/details" element={<AuthDetails />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/edit-profile" element={<EditOrAddProfile />} />
          <Route path="/yoga-zumba" element={<Yoga />} />
          <Route path="/attendance-goals" element={<Attendance />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/help" element={<Help />} />
          <Route path="/message-inbox" element={<Notification />} />
          <Route path="/advertise" element={<Advertise />} />
          <Route path="/upgrade" element={<Upgrade />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
