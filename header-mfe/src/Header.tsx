import React from "react";

export const Header: React.FC<{ title?: string }> = ({ title = "My App" }) => {
  return (
    <header
      style={{
        background: "#282c34",
        color: "#fff",
        padding: "10px 20px",
        fontSize: "1.5rem",
      }}
    >
      {title}
    </header>
  );
};
