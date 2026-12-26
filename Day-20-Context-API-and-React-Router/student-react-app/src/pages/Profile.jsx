import { useAuth } from "../context/useAuth.js";

function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="profile-page">
      <div className="profile-dashboard">
        <div className="profile-top">
          <div className="profile-avatar">
            {user.name.charAt(0)}
          </div>

          <div>
            <span className="profile-status">
              ACCOUNT ACTIVE
            </span>

            <h2>Welcome, {user.name}!</h2>

            <p>You have successfully logged in.</p>
          </div>
        </div>

        <div className="profile-details">
          <div>
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div>
            <span>Account Role</span>
            <strong>{user.role}</strong>
          </div>

          <div>
            <span>Authentication Status</span>
            <strong className="authenticated">
              Authenticated
            </strong>
          </div>
        </div>

        <button
          className="logout-button"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;