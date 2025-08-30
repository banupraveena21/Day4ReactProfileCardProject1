import React from 'react';

// Default props values
const Profile = ({ name = "John Doe", age = 30, city = "New York" }) => {
  return (
    <div className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Profile</h2>
      <div className="text-lg">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Age:</strong> {age}</p>
        <p><strong>City:</strong> {city}</p>
      </div>
    </div>
  );
};

export default Profile;
