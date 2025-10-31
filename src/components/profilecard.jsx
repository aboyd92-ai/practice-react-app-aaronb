import React from "react";

function ProfileCard({ name, age, bio }) {
  return (
    <div style={styles.card}>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Bio: {bio}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "10px",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    width: "250px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};

export default ProfileCard