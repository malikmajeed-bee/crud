import { Card, Form, Input, Button, Typography, Col, Row } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { Select, DatePicker } from "antd";
import React, { useState } from "react";

const { Text } = Typography;

const SignUp = () => {
  const navigate = useNavigate();

 const [loading, setLoading] = useState(false);


    const handleSignup = (values) => {
    setLoading(true);
      fetch("http://localhost:3000/students/create_student", {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        
        setLoading(false);
        alert(json.message)
        navigate("/login");
      });
    
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        backgroundColor: "blue",
        backgroundSize: "cover",
        backgroundPosition: "center",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card style={{ width: "60%", backgroundColor: "lightgrey",
        backgroundSize: "cover", }} title="Sign Up">
        <Form onFinish={handleSignup} layout="vertical" >
         <Row gutter={[10,10]}>
          <Col span={12}>
          <Form.Item
            label="Student Name"
            name={"student_name"}
            rules={[{ required: true, message: "Please Enter Your Name" }]}
          >
            <Input placeholder="Please Enter Your Name" />
          </Form.Item>
          </Col>
          <Col span={12}>
           <Form.Item
            label="Class Name"
            name={"class_name"}
            rules={[{ required: true, message: "Please Enter Your Class Name" }]}
          >
                <Select placeholder="Select Class">
                  <Select.Option value="Nursery">Nursery</Select.Option>
                  <Select.Option value="Prep">Prep</Select.Option>
                  <Select.Option value="1st">1st</Select.Option>
                  <Select.Option value="2nd">2nd</Select.Option>
                  <Select.Option value="3rd">3rd</Select.Option>
                  <Select.Option value="4th">4th</Select.Option>
                  <Select.Option value="5th">5th</Select.Option>
                  <Select.Option value="6th">6th</Select.Option>
                  <Select.Option value="7th">7th</Select.Option>
                  <Select.Option value="8th">8th</Select.Option>
                  <Select.Option value="9th">9th</Select.Option>
                  <Select.Option value="10th">10th</Select.Option>
                </Select>

          </Form.Item>
          </Col>
           <Col span={8}>
           <Form.Item
            label="Section"
            name={"section"}
            rules={[{ required: true, message: "Please Enter Your Section" }]}
          >
           <Select placeholder="Select Section">
              <Select.Option value="A">A</Select.Option>
              <Select.Option value="B">B</Select.Option>
              <Select.Option value="C">C</Select.Option>
              <Select.Option value="D">D</Select.Option>
           </Select>
          </Form.Item>
          </Col>
          <Col span={8}>
         <Form.Item
            label="DOB"
            name={"dob"}
            rules={[{ required: true, message: "Please select your Date of Birth" }]}
          >
           <DatePicker
            style={{ width: "100%" }}
            placeholder="Select Date of Birth"
            format="DD-MM-YYYY"
         />
           </Form.Item>
         </Col>
          <Col span={8}>
            <Form.Item
            label="Phone Number"
            name={"phone_number"}
            rules={[
              { required: true, message: "Please Enter Your Phone Number" },
            ]}
          >
            <Input placeholder="Please Enter Your Phone Number" />
          </Form.Item>
          </Col>

          <Col span={12}>

          <Form.Item
            label="Email Address"
            name={"email"}
            rules={[{ required: true, message: "Please Enter Your Email" }]}
          >
            <Input placeholder="Please Enter Your Email" />
          </Form.Item>
          </Col>

          <Col span={12}>
          <Form.Item
            label="Password"
            name={"password"}
            rules={[{ required: true, message: "Please Enter Your Password" }]}
          >
            <Input.Password
              type="password"
              placeholder="Please Enter Your Password"
            />
          </Form.Item>
          </Col>


          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Submit
            </Button>
          </Form.Item>
          </Row>
        </Form>
        <div style={{ textAlign: "center", marginTop: 8 }}>
          <Text type="secondary">Already have an account? </Text>
          <Link to="/login">
            <Typography.Link>Login here</Typography.Link>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default SignUp;
