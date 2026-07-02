"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Plus } from 'lucide-react';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', image: '', category: 'web', liveUrl: '', githubUrl: '' });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem('adminToken');
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5001/api/projects/${editId}`, formData, axiosConfig);
      } else {
        await axios.post('http://localhost:5001/api/projects', formData, axiosConfig);
      }
      setFormData({ title: '', description: '', image: '', category: 'web', liveUrl: '', githubUrl: '' });
      setIsEditing(false);
      setEditId(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (project) => {
    setFormData({ 
      title: project.title, 
      description: project.description, 
      image: project.image,
      category: project.category,
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || ''
    });
    setEditId(project._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`http://localhost:5001/api/projects/${id}`, axiosConfig);
        fetchProjects();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Projects</h2>
        <button 
          onClick={() => { setIsEditing(true); setEditId(null); setFormData({ title: '', description: '', image: '', category: 'web', liveUrl: '', githubUrl: '' }); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" /> Add Project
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
              <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border rounded">
                <option value="web">Web App</option>
                <option value="mobile">Mobile App</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
              <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded" rows={3}></textarea>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">Image URL</label>
              <input type="url" required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="https://example.com/image.jpg" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Live URL (optional)</label>
              <input type="url" value={formData.liveUrl} onChange={(e) => setFormData({...formData, liveUrl: e.target.value})} className="w-full px-3 py-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">GitHub URL (optional)</label>
              <input type="url" value={formData.githubUrl} onChange={(e) => setFormData({...formData, githubUrl: e.target.value})} className="w-full px-3 py-2 border rounded" />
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
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Category</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold">Links</th>
              <th className="px-6 py-3 text-gray-600 text-sm font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project._id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{project.title}</td>
                <td className="px-6 py-4 text-gray-600 capitalize">{project.category}</td>
                <td className="px-6 py-4 text-gray-600">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline mr-2">Live</a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">GitHub</a>}
                </td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button onClick={() => handleEdit(project)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                  <button onClick={() => handleDelete(project._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No projects found. Add your first project!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default function Page() { return <ManageProjects />; }
