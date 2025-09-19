import React, { useState } from 'react'
import { Card, Button, Modal, Form, Input } from 'antd';
import { EditOutlined, DeleteOutlined, HeartOutlined, HeartFilled, MailOutlined, PhoneOutlined, GlobalOutlined } from '@ant-design/icons';
import './index.css'

const UserCard = ({ user, onUpdate, onDelete }) => {
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [form] = Form.useForm()
    const [isLiked, setIsLiked] = useState(false);
    const [isDeleteHovered, setIsDeleteHovered] = useState(false); 

    const showModal = () => {
        form.setFieldsValue({
            name: user.name,
            email: user.email,
            phone: user.phone,
            website: user.website
        });
        setIsModalVisible(true);
    };

    const handleOk = () => {
        form.validateFields().then(values => {
            onUpdate(user.id, values);
            setIsModalVisible(false);
        });
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const handleDelete = () => {
        onDelete(user.id);
    };

    const toggleLike = () => {
        setIsLiked(!isLiked)
    }

    return (
        <Card className="cards-bg">
            <div className="top-bg">
                <img
                    alt={user.name}
                    src={`https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username)}.svg?options[mood][]=happy`}
                    className="image"
                />
            </div>
            <div className="user-infos">
                <h3>{user.name}</h3>
                <p><MailOutlined /> {user.email}</p>
                <p><PhoneOutlined /> {user.phone}</p>
                <p><GlobalOutlined /> {user.website}</p>
            </div>
            <div className="bottom-section">
                <Button 
                    icon={isLiked ? <HeartFilled style={{ color: 'red' }} /> : <HeartOutlined style={{ color: 'red', WebkitTextStroke: '1px white', position: 'relative' }}> 
                        <span style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: '1px solid red', borderRadius: '0', zIndex: -1 }}></span>
                    </HeartOutlined>} 
                    onClick={toggleLike} 
                    style={{ backgroundColor: 'transparent', border: 'none' }} 
                />
                <Button 
                    icon={<EditOutlined />} 
                    onClick={showModal} 
                    style={{ backgroundColor: 'transparent', border: 'none' }} 
                />
                <Button 
                    icon={<DeleteOutlined style={{ color: isDeleteHovered ? 'blue' : 'black' }} />} 
                    onClick={handleDelete} 
                    danger 
                    style={{ backgroundColor: 'transparent', border: 'none' }} 
                    onMouseEnter={() => setIsDeleteHovered(true)} 
                    onMouseLeave={() => setIsDeleteHovered(false)} 
                />
            </div>

            <Modal
                title="Edit User"
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="website" label="Website" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default UserCard