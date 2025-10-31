import React from "react";
import ProfileCard from "./profilecard";


function ProfileContainer() {
  const profiles = [
    { name: "Alex", age: 25, bio: "A software engineer who loves hiking." },
    { name: "Taylor", age: 30, bio: "A designer passionate about photography." },
  ];

  return (
    <div style={styles.container}>
      <h2>User Profiles</h2>
      <div style={styles.cardContainer}>
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            age={profile.age}
            bio={profile.bio}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
};

export default ProfileContainer;