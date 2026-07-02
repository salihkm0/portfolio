"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Plus } from 'lucide-react';

const ManageClients = () => {
  const [clients, setClients] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', project: '', description: '', logoText: '' });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem('adminToken');
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const fetchClients = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/clients');
      setClients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5001/api/clients/${editId}`, formData, axiosConfig);
      } else {
        await axios.post('http://localhost:5001/api/clients', formData, axiosConfig);
      }
      setFormData({ name: '', project: '', description: '', logoText: '' });
      setIsEditing(false);
      setEditId(null);
      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (client) => {
    setFormData({ name: client.name, project: client.project, description: client.description, logoText: client.logoText });
    setEditId(client._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await axios.delete(`http://localhost:5001/api/clients/${id}`, axiosConfig);
        fetchClients();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Clients</h2>
        <button 
          onClick={() => { setIsEditing(true); setEditId(null); setFormData({ name: '', project: '', description: '', logoText: '' }); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" /> Add Client
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Client Name</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Project Type</label>
              <input type="text" required value={formData.project} onChange={(e) => setFormData({...formData, project: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="e.g. E-commerce Website" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Logo Text</label>
              <input type="text" required value={formData.logoText} onChange={(e) => setFormData({...formData, logoText: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="e.g. TC (TechCorp)" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">Review / Description</label>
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
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Client</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Project</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Review</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(client => (
              <tr key={client._id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{client.name}</td>
                <td className="px-6 py-4 text-gray-600">{client.project}</td>
                <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{client.description}</td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button onClick={() => handleEdit(client)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                  <button onClick={() => handleDelete(client._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default function Page() { return <ManageClients />; }
