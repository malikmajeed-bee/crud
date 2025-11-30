import React, { useEffect, useState } from "react";
import { Layout, Card, Row, Col, Typography, Statistic } from "antd";
import {
  BookOutlined,
  UserOutlined,
  TeamOutlined,
  ReadOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export default function HomePage() {
  const [totalSubjects, setTotalSubjects] = useState(0);
  const [totalStudents, SetTotalStudents] = useState(0);
  const [totalTeachers, SetTotalTeachers] = useState(0);
  const [totalLectures, SetTotalLectures] = useState(0);
  const [totalExams, SetTotalExams] = useState(0);

  useEffect(() => {
    // Get subjects from localStorage
    const storedSubjects = JSON.parse(localStorage.getItem("subjects")) || [];
    setTotalSubjects(storedSubjects.length);
  }, []);

 useEffect(() => {
    // Get subjects from localStorage
    const storedStudents = JSON.parse(localStorage.getItem("students")) || [];
    SetTotalStudents(storedStudents.length);
  }, []);

   useEffect(() => {
    // Get subjects from localStorage
    const storedTeachers = JSON.parse(localStorage.getItem("teachers")) || [];
    SetTotalTeachers(storedTeachers.length);
  }, []);

 useEffect(() => {
    // Get subjects from localStorage
    const storedLectures = JSON.parse(localStorage.getItem("lectures")) || [];
    SetTotalLectures(storedLectures.length);
  }, []);  

  useEffect(() => {
    // Get subjects from localStorage
    const storedExams = JSON.parse(localStorage.getItem("exams")) || [];
    SetTotalExams(storedExams.length);
  }, []);  

  const dashboardData = [
    {
      title: "Total Subjects",
      value: totalSubjects,
      icon: <BookOutlined style={{ color: "#ff7a7a" }} />,
    },
    {
      title: "Total Students",
      value: totalStudents,
      icon: <UserOutlined style={{ color: "#52c41a" }} />,
    },
    {
      title: "Total Teachers",
      value: totalTeachers,
      icon: <TeamOutlined style={{ color: "#1890ff" }} />,
    },
    {
      title: "Lectures Scheduled",
      value: totalLectures,
      icon: <ReadOutlined style={{ color: "#722ed1" }} />,
    },
    {
      title: "Upcoming Exams",
      value: totalExams,
      icon: <FileTextOutlined style={{ color: "#faad14" }} />,
    },
  ];

  return (
    <Layout style={{ height: "100vh", overflow: "hidden" }}>
      
      {/* Content */}
      <Content
        style={{
          background: "linear-gradient(to bottom right, #f7f9fc, #e3f2fd)",
          padding: "60px 80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ textAlign: "center" }}
        >
          <Title level={2} style={{ color: "#333", marginBottom: 10 }}>
            Welcome to the Dashboard
          </Title>
          <Text type="secondary" style={{ marginBottom: 40, fontSize: 16 }}>
            Manage your academic activities efficiently and beautifully.
          </Text>
        </motion.div>

        {/* Dashboard Cards */}
        <Row gutter={[24, 24]} justify="center" style={{ maxWidth: 1000 }}>
          {dashboardData.map((item, index) => (
            <Col xs={24} sm={12} md={8} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 * index, duration: 0.6 }}
              >
                <Card
                  bordered={false}
                  hoverable
                  style={{
                    borderRadius: 16,
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                    textAlign: "center",
                  }}
                >
                  <Statistic
                    title={<span style={{ color: "#555" }}>{item.title}</span>}
                    value={item.value}
                    prefix={item.icon}
                  />
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Content>
    </Layout>
  );
}
