import React from 'react';
import { FiLogOut, FiSettings } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfileDropdown = ({ onClose = () => {} }) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  return (
    <div className="sidebar-profile-dropdown">
      <div className="sidebar-profile-info">
        <p className="sidebar-profile-name">{user?.username || 'User'}</p>
        <p className="sidebar-profile-id">Session ID: {user?.id}</p>
      </div>
      <div className="sidebar-dropdown-divider" />
      <button
        type="button"
        className="sidebar-dropdown-item"
        onClick={() => {
          onClose();
          navigate('/settings');
        }}
      >
        <FiSettings size={15} />
        <span>Settings</span>
      </button>
      <button
        type="button"
        className="sidebar-dropdown-item danger"
        onClick={() => {
          onClose();
          logout();
        }}
      >
        <FiLogOut size={15} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default ProfileDropdown;
