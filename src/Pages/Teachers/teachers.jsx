import { Button, Card, Form, Input, Modal, Select, Space, Spin, Table, Tag } from "antd";
import React, { useEffect, useState } from "react";
import Subjects from "../Subjects/subject";
import Item from "antd/es/list/Item";

const Teachers = () => {
    const getAllSubjects =JSON.parse(localStorage.getItem("subjects"))
    const getAllTeachers =JSON.parse(localStorage.getItem("teachers"))
    const [modalVisible, setModalVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [subjects, setSubjects] = useState(getAllSubjects || []);
    const [teachers, setTeachers] = useState(getAllTeachers || []);
    const [selectedTeacher, setSelectedTeacher] = useState(null);

    //console.log(subjects,"subjects")

  
   
   const getTeachers = () => {
    setLoading(true);
    fetch("http://localhost:3000/teachers/get_all_teachers")
      .then((response) => response.json())
      .then((json) => {
        setTeachers(json);
        setLoading(false);
      });
  };
   const getSubjects = () => {
    setLoading(true);
    fetch("http://localhost:3000/subjects/get_all_subjects")
      .then((response) => response.json())
      .then((json) => {
        setSubjects(json);
        setLoading(false);
      });
  }; 
   const handleTeachers = (values) => {
    setLoading(true);
    if (selectedTeacher?._id) {
     fetch(`http://localhost:3000/subjects/update_subject_by_id/${selectedTeacher._id}`, {
        method: "PUT",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
     },
    })
    .then((response) => response.json())
     .then((json) => {
       getTeachers();
       setModalVisible(false);
       setLoading(false);
      });
      
      
    }else{
      fetch("http://localhost:3000/teachers/create_teacher", {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        getTeachers();
        setModalVisible(false);
        setLoading(false);
      });
      

    }
    
  };
   const deleteTeacherById = (id) => {
    setLoading(false);
    fetch(`http://localhost:3000/subjects/delete_subject_by_id/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((json) => {
        setLoading(false);
        getTeachers();
      });
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (name) => <Tag color="red">{name}</Tag>
    },
    {
      title: "Subject",
      dataIndex: "subject",
     // render: (_,record) => (record?.subject.name),
      key: "subject",
     render: (subject) => <Tag color="blue">{subject?.name}</Tag>

    },
    {
      title: "Education",
      dataIndex: "education",
      key: "education",
      render: (education) => <Tag color="darkgray">{education}</Tag>


    },
        {
      title: "Experience",
      dataIndex: "experience",
      key: "experience",
      render: (experience) => <Tag color="yellow">{experience}</Tag>

    },
     {
          title: "Action",
          key: "description",
          render: (_, record) => (
            <Space>
               <Button
                          type="link"
                          onClick={() => {
                            setSelectedTeacher(record) 
                            setModalVisible(true);
                          }}
                        >
                          Update
                        </Button>
            <Button
              onClick={() => deleteTeacherById(record._id)}
              color="danger"
              variant="solid"
            >
              Delete
            </Button>
            </Space>
          ),
        },
  ];

  // const handleTeacher=(values)=>{
  //   values["id"] = teachers.length + 1;
  //   const newData = [...teachers, values];
  //   setTeachers(newData);
  //   localStorage.setItem("teachers",JSON.stringify(newData))
  //   setModalVisible(false);
  // } 
  // console.log(teachers,"teachers data")

  useEffect(()=> {
    getTeachers()
    getSubjects()

  },[])

  return (
    <>
    <Spin spinning={loading}>
      <Card
        style={{ margin: "10px" }}
        title="Teacher list"
        extra={
          <Button onClick={() => setModalVisible(true)}>Create Teacher</Button>
        }
      >
        <Table dataSource={teachers} columns={columns} rowKey={(record) => record._id}/>
      </Card>
      </Spin>
      <Modal
        title="Create Teacher"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}

      >
        <Spin spinning={loading}>
        <Form onFinish={handleTeachers} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true }]}
          >
            <Input placeholder="Please Enter Teachers Name" />
          </Form.Item>
        
          <Form.Item
            name="subject"
            label="Subject"
            rules={[{ required: true }]} >
            <Select placeholder="Select Subjects" >
              {
                subjects.map((item)=>
                  <Select.Option key={item._id }value={item._id} >{item.name}</Select.Option>
                )
              }
            </Select>
          </Form.Item>
        
          <Form.Item
            name="education"
            label="Education"
            rules={[{ required: true }]} >
            <Input placeholder="Please Enter Education" />
          </Form.Item>
          <Form.Item
            name="experience"
            label="Experience"
            rules={[{ required: true }]} >
            <Input placeholder="Please Enter Experience" />
          </Form.Item>
          <Button type="primary" htmlType="submit">Submit</Button>
        </Form>
         </Spin>
      </Modal>
    </>
  );
};

export default Teachers;
