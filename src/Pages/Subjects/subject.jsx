import { Button, Card, Form, Input, Modal, Spin, Table, Tag } from "antd";
import Item from "antd/es/list/Item";
import React, { useState, useEffect } from "react";

const Subjects = () => {
  const [modalVisible, setModalVisible] = useState(true);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [selectedSubject, setSelectedSubject] = useState(null);



  const deleteSubjectById = (id) => {
    setLoading(false);
    fetch(`http://localhost:3000/subjects/delete_subject_by_id/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((json) => {
        setLoading(false);
        getSubjects();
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

  const handleSubject = (values) => {
    setLoading(true);
    if (selectedSubject?._id) {
     fetch(`http://localhost:3000/subjects/update_subject_by_id/${selectedSubject._id}`, {
        method: "PUT",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
     },
    })
    .then((response) => response.json())
     .then((json) => {
       getSubjects();
       setModalVisible(false);
       setLoading(false);
      });
      
      
    }else{
      fetch("http://localhost:3000/subjects/create_subject", {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        getSubjects();
        setModalVisible(false);
        setLoading(false);
      });
      

    }
    
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (name) => <Tag color="purple">{name}</Tag>,
    },
    {
      title: "Subject Level",
      dataIndex: "level",
      key: "level",
      render: (level) => <Tag color="red">{level}</Tag>,
    },
    {
      title: "Subject Type",
      dataIndex: "subject_type",
      key: "subject_type",
      render: (subject_type) => <Tag color="yellow">{subject_type}</Tag>,
    },
    {
      title: "Action",
      key: "description",
      render: (_, record) => (
        <>
          <Button
            type="link"
            onClick={() => {
              setSelectedSubject(record) 
              setModalVisible(true);
            }}
          >
            Update
          </Button>
          <Button
            onClick={() => deleteSubjectById(record._id)}
            color="danger"
            variant="solid"
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  //console.log(subjects, "majeedffrrjggkg");

  useEffect(() => {
    getSubjects();
  }, []);

  
  useEffect(() => {
     if (selectedSubject) {
    form.setFieldsValue({
      name:selectedSubject?.name,
      level:selectedSubject.level,
      subject_type:selectedSubject.subject_type,

      })
    }
  }, [selectedSubject]);


  return (
    <>
      <Spin spinning={loading}>
        <Card
          style={{ margin: "10px" }}
          title="Subject list"
          extra={
            <Button onClick={() => setModalVisible(true)}>
              Create Subject
            </Button>
          }
        >
          <Table dataSource={subjects} columns={columns} />
        </Card>
      </Spin>
      <Modal
        title={ selectedSubject?._id ?"Edit Subject":"Create Subject"}
        open={modalVisible}
        onOk={() =>{
           setModalVisible(false)
           setSelectedSubject({})
          }}
        onCancel={() => {
           setModalVisible(false)
           setSelectedSubject({})
          }}
      >
        <Spin spinning={loading}>
          <Form form={form} onFinish={handleSubject} layout="vertical">
            <Form.Item
              name="name"
              label="Subject Name"
              rules={[{ required: true }]}
            >
              <Input placeholder="Please Enter Subject Name" />
            </Form.Item>

            <Form.Item
              name="level"
              label="Subject Lavel"
              rules={[{ required: true }]}
            >
              <Input type="number" placeholder="Please Enter Subject Lavel" />
            </Form.Item>

            <Form.Item
              name="subject_type"
              label="Subject Type"
              rules={[{ required: true }]}
            >
              <Input placeholder="Please Enter Subject Type" />
            </Form.Item>
            <Button type="primary" htmlType="submit">
             { selectedSubject?._id ? "Update":"Submit"}
            </Button>
          </Form>
        </Spin>
      </Modal>
    </>
  );
};

export default Subjects;
