import React from "react";
import { Row, Col, Flex } from "antd";
import "./header.css";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("student-token");
    window.location.pathname = "/login";
  }
  return (
    <div className="headerWrappers">
      <Row justify="space-between" align="middle" style={{ width: "100%" }}>
        <Col span={12} className="logo">
          <Link to="/home"><img src="./123.jpg" alt="school logo" /></Link>
          <h2>School Management Portal</h2>
        </Col>
        <Col span={12} style={{ textAlign: "right" }}>
          <Flex justify="end" align="center" gap={10}>
            <button onClick={() => navigate("subjects")} className="button">
              Subjects
            </button>
             <button onClick={() => navigate("students")} className="button">
              Students
            </button>
             <button onClick={() => navigate("teachers")} className="button">
              Teachers
            </button>
            <button onClick={() => navigate("lectures")} className="button">
              Lectures
            </button>
            <button onClick={() => navigate("Exams")} className="button">
              Exams
            </button>
            <button
              style={{ background: "red" }}
              onClick={() => handleLogout("login")}
              className="button"
            >
              Log out
            </button>
          </Flex>
        </Col> 
      </Row>
    </div>
  );
};

export default Header;
