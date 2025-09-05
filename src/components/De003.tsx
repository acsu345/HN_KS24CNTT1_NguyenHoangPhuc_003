import { Button, Form, Input, message, Modal, Select, Table, Tag } from 'antd'
import FormItem from 'antd/es/form/FormItem'
import React, { useState } from 'react'
import "./de003.css"


interface Package {
    id:number;
    name: string;
    price: number;
    status: "Còn Hàng" | "Hết Hàng"
}
export default function De003() {
    const [packages, setPackage] = useState<Package[]>([])
    const [form] = Form.useForm();
    const [editingPackage, setEditingPackage] = useState<Package | null>(null);
    const [deletePackage, setDeletePackage] = useState<Package | null>(null);

    const handleAdd = (values: any) => {
        const newPackage : Package = {
            id: Date.now(),
            name: values.name,
            price: values.price,
            status: values.status,
        };
        setPackage([...packages, newPackage]);
        message.success("Thêm hàng thành công");
        form.resetFields();
    }
    const handleUpdate = (values: any) =>{
        setPackage ((prev) => 
        prev.map((m) => (m.id == editingPackage ?.id ? {...m, ...values} : m)))
        setEditingPackage(null)
    }
    const handleDelete = () =>{
        setPackage((prev) => prev.filter((m) => m.id !== deletePackage?.id))
        setDeletePackage(null)
    }
     const columns = [
    {
      title: "Tên thành viên",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <a>{text}</a>,
    },
    { title: "Giá sản phẩm", dataIndex: "price", key: "price",
        
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "Còn Hàng" ? (
          <Tag color="red">Hết Hàng</Tag>
        ) : (
          <Tag color="green">Còn Hàng</Tag>
        ),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record:Package) => (
        <>
          <Button
            type="primary"
            size="small"
            className="mr-2"
            onClick={() => setEditingPackage(record)}
          >
            Sửa
          </Button>
          <Button
            danger
            size="small"
            onClick={() => setDeletePackage(record)}
          >
            Xóa
          </Button>
        </>
      ),
    },
  ];
  return (
    <div>
        <div className='header'>
            <header >
            Quản lý sản phẩm
            </header>
        </div>
        
        <div className='form'>
            <h3>➕Thêm sản phẩm mới</h3>
            <div>
                <Form
                form = {form}
                onFinish={handleAdd}
                layout="inline"
                style={{display:'flex', gap: 8}}
                >
                    <FormItem name="name" style={{width:250}}>
                        <Input placeholder='Tên sản phẩm'></Input>
                    </FormItem>
                    <FormItem name="price">
                         <Input placeholder='Giá(đ)'></Input>
                    </FormItem>
                    <FormItem name="status" 
                    initialValue="Còn Hàng">
                        <Select
                            style={{width:120}}
                            options={[
                                {value:'Còn hàng', label:'Còn Hàng'},
                                {value:'Hết hàng', label:'Hết Hàng '}
                            ]}
                            />
                    </FormItem>
                    <FormItem>
                        <Button type='primary' htmlType='submit'>Thêm</Button>
                    </FormItem>
                </Form>
                
                
            </div>
            
        </div>
        <div className='table'>
            <h2>📋Danh sách sản phẩm</h2>
            <Table
                      dataSource={packages}
            columns={columns}
            rowKey="id"
            pagination = {{
                pageSize: 4,
                total: packages.length,
                showSizeChanger:true,
                showQuickJumper:true,
                pageSizeOptions:["3", "5", "10"],
            }}/>
        </div>
        <Modal
        open={!! editingPackage}
        onCancel={() => setEditingPackage(null)}
        title="Sửa đơn hàng"
        footer={null}
        >
            <Form 
            initialValues={editingPackage || {}}
            onFinish={handleUpdate}
            layout='vertical'>
                <FormItem name={"select"}>
                        <Select
                            defaultValue="Còn hàng"
                            style={{width:120}}
                            options={[
                                {value:'Còn hàng', label:'Còn Hàng'},
                                {value:'Hết hàng', label:'Hết Hàng '}
                            ]}
                            />
                    </FormItem>
                <FormItem>
                    <Button type='primary' htmlType='submit'>Lưu</Button>
                </FormItem>
            </Form>
        </Modal>
        <Modal
        open ={!! deletePackage}
        onCancel={() => setDeletePackage(null)}
        onOk={handleDelete}
        title="Xoá đơn hàng"
        okText="Xoá"
        okButtonProps={{danger:true}}
        >Bạn có chắc chắn muốn xoá <b>{deletePackage?.name}</b> Khỏi danh sách không?

        </Modal>
    </div>
  )
}
