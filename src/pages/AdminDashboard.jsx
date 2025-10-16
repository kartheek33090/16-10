import React from "react";

const AdminDashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      <ul className="mt-4 list-disc pl-6">
        <li>Create and Manage Courses</li>
        <li>Upload Course Materials</li>
        <li>Track Student Progress</li>
      </ul>
    </div>
  );
};

export default AdminDashboard;