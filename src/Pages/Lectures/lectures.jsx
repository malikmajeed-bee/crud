import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  Select,
  Table,
  Popconfirm,
  message,
  Tag,
} from "antd";

const Lectures = () => {
  const [form] = Form.useForm();
  const [lectures, setLectures] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [open, setOpen] = useState(false);


  useEffect(() => {
    setLectures(JSON.parse(localStorage.getItem("lectures")) || []);
    setStudents(JSON.parse(localStorage.getItem("students")) || []);
    setTeachers(JSON.parse(localStorage.getItem("teachers")) || []);
    setSubjects(JSON.parse(localStorage.getItem("subjects")) || []);
  }, []);

  const handleFinish = (values) => {
    const selectedStudents = students
      .filter((stu) => values.students.includes(stu.id))
      .map((stu) => stu.student_name);

    const selectedSubjects = subjects
      .filter((sub) => values.subject.includes(sub.id))
      .map((sub) => sub.name);

    const selectedTeacher = teachers.find((t) => t.id === values.teacher);

    const newLecture = {
      id: Date.now(),
      title: values.title,
      subject: selectedSubjects,
      teacher: selectedTeacher ? selectedTeacher.name : "N/A",
      students: selectedStudents,
    };

    const updatedLectures = [...lectures, newLecture];
    setLectures(updatedLectures);
    localStorage.setItem("lectures", JSON.stringify(updatedLectures));
    message.success("Lecture added successfully!");
    form.resetFields();
    setOpen(false);
  };

  const handleDelete = (id) => {
    const filtered = lectures.filter((item) => item.id !== id);
    setLectures(filtered);
    localStorage.setItem("lectures", JSON.stringify(filtered));
    message.success("Lecture deleted successfully!");
  };

  const columns = [
    {
      title: "Lecture Name",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Subject(s)",
      dataIndex: "subject",
      key: "subject",
      render: (subjectNames) =>
        subjectNames?.length > 0 ? (
          subjectNames.map((name, i) => (
            <Tag key={i} color="blue">
              {name}
            </Tag>
          ))
        ) : (
          <Tag color="default">N/A</Tag>
        ),
    },
    {
      title: "Teacher",
      dataIndex: "teacher",
      key: "teacher",
      render: (teacherName) =>
        teacherName ? (
          <Tag color="green">{teacherName}</Tag>
        ) : (
          <Tag color="default">N/A</Tag>
        ),
    },
    
    {
      title: "Students",
      dataIndex: "students",
      key: "students",
      render: (studentNames) =>
        studentNames?.length > 0 ? (
          studentNames.map((name, i) => (
            <Tag key={i} color="purple">
              {name}
            </Tag>
          ))
        ) : (
          <Tag color="default">N/A</Tag>
        ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this lecture?"
          onConfirm={() => handleDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger>Delete</Button>
        </Popconfirm>
      ),
    },
  ];
  console.log('studentNames',students );
  return (
    <div style={{ padding: "20px" }}>
      <Card
        title="Lecture List"
        extra={<Button onClick={() => setOpen(true)}>Create Lecture</Button>}
      >
        <Table
          columns={columns}
          dataSource={lectures}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Card>

      <Modal
        title="Create Lecture"
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
      >
        
        <Form layout="vertical" onFinish={handleFinish} form={form}>
          <Form.Item
            name="title"
            label="Lecture Name"
            rules={[{ required: true, message: "Please enter lecture name" }]}
          >
            <Input placeholder="Enter lecture name" />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Subject"
            rules={[{ required: true, message: "Please select subject" }]}
          >
            <Select mode="multiple" placeholder="Select Subject">
              {subjects.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="teacher"
            label="Teacher"
            rules={[{ required: true, message: "Please select teacher" }]}
          >
            <Select placeholder="Select Teacher">
              {teachers.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
      
          <Form.Item
            name="students"
            label="Students"
            rules={[{ required: true, message: "Please select students" }]}
          >
            <Select mode="multiple" placeholder="Select Students">
              
              {students.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.student_name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Lectures;
