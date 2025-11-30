import { Card, Form, Input, Button,Typography } from "antd";
import { useNavigate, Link } from "react-router-dom";
import React, { useState } from "react";




const { Text, Title } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  
    const handleLogin = (values) => {
    setLoading(true);
      fetch("http://localhost:3000/students/student_login", {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        if(json.data._id){
          setLoading(false);
          localStorage.setItem("student-token",json.data._id)
          window.location.pathname = "/"
        }
        
        
        alert(json.message)
        
      });
    
  };



  return (
    <div
      style={{
        height: "100vh",
        backgroundColor:"blue",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card style={{ width: "40%",height:"60%", backgroundColor: "lightgrey",
        backgroundSize: "cover"}} title="Login">
        <Form onFinish={handleLogin} layout="vertical">
          <Form.Item
            label="Email Address"
            name="email"
            rules={[{ required: true, message: "Please Enter Your Email" }]}
          >
            <Input placeholder="Please Enter Your Email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please Enter Your Password" }]}
          >
            <Input.Password placeholder="Please Enter Your Password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>
            <Text style={{ display: "block", textAlign: "center" }}>
                   Want to create a new account?{" "}
               <Link to="/signup" style={{ color: "purple" }}>
                   SignUp
              </Link>
            </Text>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
