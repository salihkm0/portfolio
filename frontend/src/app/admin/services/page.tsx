"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Plus } from 'lucide-react';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', iconName: '' });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem('adminToken');
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const fetchServices = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/services');
      setServices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5001/api/services/${editId}`, formData, axiosConfig);
      } else {
        await axios.post('http://localhost:5001/api/services', formData, axiosConfig);
      }
      setFormData({ title: '', description: '', iconName: '' });
      setIsEditing(false);
      setEditId(null);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (service) => {
    setFormData({ title: service.title, description: service.description, iconName: service.iconName });
    setEditId(service._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await axios.delete(`http://localhost:5001/api/services/${id}`, axiosConfig);
        fetchServices();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Services</h2>
        <button 
          onClick={() => { setIsEditing(true); setEditId(null); setFormData({ title: '', description: '', iconName: '' }); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" /> Add Service
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
              <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Icon Name (lucide-react)</label>
              <input type="text" required value={formData.iconName} onChange={(e) => setFormData({...formData, iconName: e.target.value})} className="w-full px-3 py-2 border rounded" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
              <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded" rows={3}></textarea>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-100">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">{editId ? 'Update' : 'Save'}</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Title</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Icon</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Description</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map(service => (
              <tr key={service._id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{service.title}</td>
                <td className="px-6 py-4 text-gray-600">{service.iconName}</td>
                <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{service.description}</td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button onClick={() => handleEdit(service)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                  <button onClick={() => handleDelete(service._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default function Page() { return <ManageServices />; }
