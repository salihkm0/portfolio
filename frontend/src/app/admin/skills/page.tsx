"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Plus } from 'lucide-react';

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ category: '', name: '', iconName: '' });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem('adminToken');
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const fetchSkills = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/skills');
      setSkills(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5001/api/skills/${editId}`, formData, axiosConfig);
      } else {
        await axios.post('http://localhost:5001/api/skills', formData, axiosConfig);
      }
      setFormData({ category: '', name: '', iconName: '' });
      setIsEditing(false);
      setEditId(null);
      fetchSkills();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (skill) => {
    setFormData({ category: skill.category, name: skill.name, iconName: skill.iconName });
    setEditId(skill._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await axios.delete(`http://localhost:5001/api/skills/${id}`, axiosConfig);
        fetchSkills();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Skills</h2>
        <button 
          onClick={() => { setIsEditing(true); setEditId(null); setFormData({ category: '', name: '', iconName: '' }); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" /> Add Skill
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
              <input type="text" required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="e.g. Frontend, Backend, Database" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Skill Name</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="e.g. React.js" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">Icon Name (react-icons/fa or si)</label>
              <input type="text" required value={formData.iconName} onChange={(e) => setFormData({...formData, iconName: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="e.g. FaReact, SiMongodb" />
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
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Category</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Name</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Icon</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map(skill => (
              <tr key={skill._id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{skill.category}</td>
                <td className="px-6 py-4 text-gray-600">{skill.name}</td>
                <td className="px-6 py-4 text-gray-600">{skill.iconName}</td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button onClick={() => handleEdit(skill)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                  <button onClick={() => handleDelete(skill._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default function Page() { return <ManageSkills />; }
