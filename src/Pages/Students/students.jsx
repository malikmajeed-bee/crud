import { Button, Card, Form, Input, Modal, Select, Table, Tag } from "antd";
import React, { useState } from "react";
import Subjects from "../Subjects/subject";
import Item from "antd/es/list/Item";

const Students = () => {
    const getAllSubjects =JSON.parse(localStorage.getItem("subjects"))
    const getAllStudents =JSON.parse(localStorage.getItem("students"))
    const [modalVisible, setModalVisible] = useState(false);
    const [subjects, setSubjects] = useState(getAllSubjects || []);
    const [students, setStudents] = useState(getAllStudents || []);
    

    console.log(subjects,"subjects")

  
   const deleteStudentById = (id) => {
    const filterData = students.filter((item) => item.id !== id);
    setStudents(filterData);
    localStorage.setItem("students", JSON.stringify(filterData));
  };
  const columns = [
    {
      title: "Student Name",
      dataIndex: "student_name",
      key: "student_name",
      render: (student_name) => <Tag color="red">{student_name}</Tag>
    },
    {
      title: "Roll No",
      dataIndex: "rollno",
      key: "rollno",
      render: (rollno) => <Tag color="green">{rollno}</Tag>
    },
    {
      title: "Subjects",
      dataIndex: "subjects",
      key: "subjects",
      render: (subjects) => <Tag color="blue">{subjects}</Tag>
    },
     {
          title: "Action",
          key: "description",
          render: (_, record) => (
            <Button
              onClick={() => deleteStudentById(record.id)}
              color="danger"
              variant="solid"
            >
              Delete
            </Button>
          ),
        },
  ];

  const handleStudent=(values)=>{
    values["id"] = students.length + 1;
    const newData = [...students, values];
    setStudents(newData);
    localStorage.setItem("students",JSON.stringify(newData))
    setModalVisible(false);
  } 
  console.log(students,"students data")

  return (
    <>
      <Card
        style={{ margin: "10px" }}
        title="Teacher list"
        extra={
          <Button onClick={() => setModalVisible(true)}>Create Student</Button>
        }
      >
        <Table dataSource={students} columns={columns} rowKey={(record) => record.id}/>
      </Card>
      <Modal
        title="Create Student"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}

      >
        <Form onFinish={handleStudent} layout="vertical">
          <Form.Item
            name="student_name"
            label="Student Name"
            rules={[{ required: true }]}
          >
            <Input placeholder="Please Enter Student Name" />
          </Form.Item>
        
         
        
          <Form.Item
            name="rollno"
            label="Roll No"
            rules={[{ required: true }]} >
            <Input placeholder="Please Enter Roll No" />
          </Form.Item>

           <Form.Item
            name="subjects"
            label="Subjects"
            rules={[{ required: true }]} >
            <Select placeholder="Select Subjects" mode="multiple">
              {
                subjects.map((item)=>
                  <Select.Option key={item.name }value={item.name} >{item.name}</Select.Option>
                )
              }
            </Select>
          </Form.Item>
         
          <Button type="primary" htmlType="submit">Submit</Button>
        </Form>
      </Modal>
    </>
  );
};

export default Students;
