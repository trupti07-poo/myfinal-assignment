import React from "react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919353231012"
      target="_blank"
      rel="noopener noreferrer"
      style={styles.button}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
        style={styles.icon}
      />
    </a>
  );
};

const styles = {
  button: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    backgroundColor: "#25D366",
    borderRadius: "50%",
    padding: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    cursor: "pointer",
    zIndex: 1000,
    transition: "all 0.3s ease", // updated
  },
  icon: {
    width: "30px",
    height: "30px",
  },
};

export default WhatsAppButton;