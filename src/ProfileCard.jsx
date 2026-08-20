import React from 'react';
import './ProfileCard.css'; 

function ProfileCard({ name, age, bio, image }) {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-bio">{bio}</p>
    </div>
  );
}


export default ProfileCard;