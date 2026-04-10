import React from "react";

const Pagination = ({ text, onClick }) => {
  return <button onClick={onClick}>{text}</button>;
};

export default Pagination;
