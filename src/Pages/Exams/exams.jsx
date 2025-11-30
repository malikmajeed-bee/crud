import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  Select,
  Table,
  message,
  Layout,
  Tag,
  Space,
  DatePicker,
  InputNumber,
} from "antd";

const { Content } = Layout;

const Exams = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [form] = Form.useForm();


   // ✅ Safe LocalStorage Initialization
  const [exams, setExams] = useState(() => {
    try {
      const stored = localStorage.getItem("exams");
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error reading exams:", err);
      return [];
    }
  });


  const subjects = JSON.parse(localStorage.getItem("subjects")) || [];
  const teachers = JSON.parse(localStorage.getItem("teachers")) || [];
  const lectures = JSON.parse(localStorage.getItem("lectures")) || [];
  const students = JSON.parse(localStorage.getItem("students")) || [];


    // ✅ Auto-save whenever exams change
  useEffect(() => {
    try {
      if (Array.isArray(exams)) {
        localStorage.setItem("exams", JSON.stringify(exams));
      }
    } catch (err) {
      console.error("Error saving exams:", err);
    }
  }, [exams]);
  
  useEffect(() => {
    const storedExams = JSON.parse(localStorage.getItem("exams")) || [];
    setExams(storedExams);
  }, []);


  useEffect(() => {
    localStorage.setItem("exams", JSON.stringify(exams));
  }, [exams]);

  const getNextId = (items) => {
    if (!items || items.length === 0) return 1;
    const maxId = Math.max(...items.map((it) => Number(it.id || 0)));
    return maxId + 1;
  };

  const handleSubjectChange = (value) => {
    setSelectedSubject(value);

    const relatedLecture = lectures.find((lec) =>
      Array.isArray(lec.subject)
        ? lec.subject.includes(value)
        : lec.subject === value
    );

    const relatedTeacher = teachers.find((tch) =>
      Array.isArray(tch.subject)
        ? tch.subject.includes(value)
        : tch.subject === value
    );

    const relatedStudents =
      relatedLecture?.students?.length > 0 ? relatedLecture.students : [];

    form.setFieldsValue({
      lecture: relatedLecture ? relatedLecture.title : "",
      teacher: relatedTeacher ? relatedTeacher.name : "",
      students: relatedStudents,
    });
  };

  const handleExam = (values) => {
    const nextId = getNextId(exams);
    const marks = values.marks || {};

    const totalMarks = Object.values(marks).reduce(
      (acc, m) => acc + (parseFloat(m) || 0),
      0
    );
    const totalStudents = Object.keys(marks).length;
    const avgMarks =
      totalStudents > 0 ? (totalMarks / totalStudents).toFixed(2) : 0;

    let passCount = 0;
    let failCount = 0;
    Object.values(marks).forEach((mark) => {
      if (mark >= 33) passCount++;
      else failCount++;
    });

    const newExam = {
      ...values,
      id: nextId,
      key: nextId,
      totalStudents,
      averageMarks: avgMarks,
      passCount,
      failCount,
      date: values.date ? values.date.format("YYYY-MM-DD") : "",
    };

    setExams([...exams, newExam]);
    setModalVisible(false);
    form.resetFields();
    message.success("Exam created successfully!");
  };

  const handleDelete = (id) => {
    const updated = exams.filter((exam) => exam.id !== id);
    setExams(updated);
    message.warning("Exam deleted!");
  };

  const columns = [
    { title: "Exam Name", dataIndex: "examName", key: "examName" },
    {
      title: "Lecture",
      dataIndex: "lecture",
      key: "lecture",
      render: (text) =>
        text ? <Tag color="purple">{text}</Tag> : <Tag>N/A</Tag>,
    },
    {
      title: "Teacher",
      dataIndex: "teacher",
      key: "teacher",
      render: (text) =>
        text ? <Tag color="green">{text}</Tag> : <Tag>N/A</Tag>,
    },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Total Students",
      dataIndex: "totalStudents",
      key: "totalStudents",
    },
    { title: "Average Marks", dataIndex: "averageMarks", key: "averageMarks" },
    {
      title: "Pass",
      dataIndex: "passCount",
      key: "passCount",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Fail",
      dataIndex: "failCount",
      key: "failCount",
      render: (text) => <Tag color="red">{text}</Tag>,
    },
    {
      title: "Student Marks",
      dataIndex: "marks",
      key: "marks",
      render: (marks) =>
        marks ? (
          <Space size={[0, 4]} wrap>
            {Object.entries(marks).map(([student, mark]) => (
              <Tag
                key={student}
                color={mark >= 33 ? "green" : "red"}
                style={{ fontWeight: 500 }}
              >
                {student}: {mark}
              </Tag>
            ))}
          </Space>
        ) : (
          ""
        ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <Content style={{ padding: "20px" }}>
      <Card
        style={{ margin: "10px" }}
        title="Exams List"
        extra={
          <Button type="primary" onClick={() => setModalVisible(true)}>
            Create Exam
          </Button>
        }
      >
        <Table dataSource={exams} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title="Create Exam"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={700}
      >
        <Form form={form} onFinish={handleExam} layout="vertical">
          <Form.Item
            name="examName"
            label="Exam Name"
            rules={[{ required: true, message: "Enter Exam Name" }]}
          >
            <Input placeholder="Enter Exam Name" />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Subject"
            rules={[{ required: true, message: "Select Subject" }]}
          >
            <Select placeholder="Select Subject" onChange={handleSubjectChange}>
              {subjects.map((item) => (
                <Select.Option key={item.id} value={item.name}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="lecture" label="Lecture">
            {form.getFieldValue("lecture") ? (
              <Tag color="purple" style={{ padding: "5px 10px" }}>
                {form.getFieldValue("lecture")}
              </Tag>
            ) : (
              <Input disabled />
            )}
          </Form.Item>

          <Form.Item name="teacher" label="Teacher">
            {form.getFieldValue("teacher") ? (
              <Tag color="green" style={{ padding: "5px 10px" }}>
                {form.getFieldValue("teacher")}
              </Tag>
            ) : (
              <Input disabled />
            )}
          </Form.Item>

          <Form.Item name="students" label="Students">
            {form.getFieldValue("students")?.length > 0 ? (
              <Space size={[0, 8]} wrap>
                {form.getFieldValue("students").map((stuId) => {
                  const student = students.find(
                    (s) => s.id === stuId || s.name === stuId
                  );
                  return (
                    <Tag key={stuId} color="blue" style={{ padding: "5px 10px" }}>
                      {student ? student.name : stuId}
                    </Tag>
                  );
                })}
              </Space>
            ) : (
              <Select mode="multiple" placeholder="Auto filled students" disabled />
            )}
          </Form.Item>

          <Form.Item
            name="date"
            label="Date"
            rules={[{ required: true, message: "Select Date" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          {form.getFieldValue("students") &&
            form.getFieldValue("students").map((stuId) => {
              const student = students.find(
                (s) => s.id === stuId || s.name === stuId
              );
              return (
                <Form.Item
                  key={stuId}
                  label={student ? student.name : stuId}
                  name={["marks", student ? student.name : stuId]}
                >
                  <InputNumber min={0} max={100} placeholder="Enter marks" />
                </Form.Item>
              );
            })}

          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form>
      </Modal>
    </Content>
  );
};

export default Exams;
