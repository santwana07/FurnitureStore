import React from 'react';
import './Admin.css';

const AdminLayout = ({ children, title }) => (
  <div className="admin-layout">
    <div className="container">
      <div className="admin-page-header">
        <h1 className="admin-page-title">{title}</h1>
      </div>
      <div className="admin-body">{children}</div>
    </div>
  </div>
);

export default AdminLayout;
