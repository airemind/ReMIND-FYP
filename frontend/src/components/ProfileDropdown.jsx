import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfileDropdown = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  return (
    <div className="profile-dropdown">
      <div className="profile-info">
        <p>
          <strong>{user?.username}</strong>
        </p>
        <p>Session ID: {user?.id}</p>
      </div>
      <div className="dropdown-item" onClick={() => navigate('/settings')}>
        Settings
      </div>
      <div className="dropdown-item danger" onClick={logout}>
        Logout
      </div>
    </div>
  );
};
export default ProfileDropdown;
