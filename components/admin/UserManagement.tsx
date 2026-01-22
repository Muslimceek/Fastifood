import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import { Users, Shield, Edit, Trash2, Plus, X, Search, CheckCircle, AlertOctagon, Mail } from 'lucide-react';
import { useHaptic } from '../../hooks/useHaptic';

interface UserManagementProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (id: string, updates: Partial<User>) => void;
  onDeleteUser: (id: string) => void;
}

export const UserManagement: React.FC<UserManagementProps> = ({ users, onAddUser, onUpdateUser, onDeleteUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { triggerSelection, triggerImpact, triggerSuccess } = useHaptic();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'courier' as UserRole,
    status: 'active' as 'active' | 'suspended',
    avatar: 'https://i.pravatar.cc/150?u=new'
  });

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSuccess(); // Success melody
    if (editingId) {
        onUpdateUser(editingId, formData);
    } else {
        onAddUser({
            ...formData,
            lastActive: 'Just now'
        });
    }
    resetForm();
  };

  const handleEditClick = (user: User) => {
    triggerSelection();
    setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        avatar: user.avatar
    });
    setEditingId(user.id);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    triggerImpact(); // Heavy impact
    onDeleteUser(id);
  }

  const resetForm = () => {
    setFormData({
        name: '',
        email: '',
        role: 'courier',
        status: 'active',
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
    });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const openModal = () => {
      triggerSelection();
      setIsModalOpen(true);
  }

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
        case 'super_admin': return <span className="bg-flame/20 text-flame px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-flame/30 shadow-glow">Super Admin</span>;
        case 'manager': return <span className="bg-cheese/20 text-cheese px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-cheese/30">Manager</span>;
        case 'accountant': return <span className="bg-bun/20 text-bun px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-bun/30">Accountant</span>;
        case 'courier': return <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">Courier</span>;
    }
  };

  return (
    <div className="h-full flex flex-col animate-[fadeIn_0.3s]">
      {/* Header - Stacked on mobile */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h2 className="text-3xl md:text-4xl font-black text-white italic tracking-tight flex items-center gap-4">
                Team
                <span className="text-sm not-italic font-bold bg-white/10 text-bun/80 px-4 py-1.5 rounded-full border border-white/10">{users.length}</span>
            </h2>
            <p className="text-bun/50 mt-2 font-medium">Manage access control.</p>
        </div>
        <button 
            onClick={openModal}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-flame hover:bg-flame-glow text-white font-black rounded-squircle transition-all shadow-glow active:scale-90 border border-flame/50 ease-spring"
        >
            <Plus size={20} /> Add User
        </button>
      </div>

      {/* Filters */}
      <div className="mb-8 relative w-full md:max-w-lg">
        <input 
            type="text" 
            placeholder="Search team..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 bg-black/20 neo-glass border border-white/10 rounded-squircle py-3 pl-14 pr-6 text-white focus:outline-none focus:border-flame/50 focus:shadow-glow transition-all"
        />
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-bun/40" size={20} />
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:flex flex-1 neo-glass border border-white/10 rounded-squircle overflow-hidden shadow-glass flex-col">
         <div className="overflow-y-auto flex-1 no-scrollbar">
            <table className="w-full text-left">
                <thead className="bg-white/[0.05] sticky top-0 backdrop-blur-md z-10 text-bun/40 text-xs uppercase tracking-widest font-black">
                    <tr>
                        <th className="p-6 pl-8">User</th>
                        <th className="p-6">Role</th>
                        <th className="p-6">Status</th>
                        <th className="p-6">Last Active</th>
                        <th className="p-6 text-right pr-8">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {filteredUsers.map(user => (
                        <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                            <td className="p-6 pl-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-flame to-cheese">
                                        <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full border-2 border-[#2a120a] object-cover" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white text-base">{user.name}</div>
                                        <div className="text-xs text-bun/50 mt-0.5">{user.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="p-6">
                                {getRoleBadge(user.role)}
                            </td>
                            <td className="p-6">
                                <span className={`flex items-center gap-2 text-xs font-black uppercase tracking-wider ${user.status === 'active' ? 'text-emerald-400' : 'text-flame'}`}>
                                    {user.status === 'active' ? <CheckCircle size={16} /> : <AlertOctagon size={16} />}
                                    <span className="capitalize">{user.status}</span>
                                </span>
                            </td>
                            <td className="p-6 text-sm text-bun/60 font-medium">
                                {user.lastActive}
                            </td>
                            <td className="p-6 pr-8 text-right">
                                <div className="flex items-center justify-end gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => handleEditClick(user)}
                                        className="p-2.5 hover:bg-white/10 rounded-xl text-bun hover:text-white transition-all active:scale-90 ease-spring border border-transparent hover:border-white/10"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteClick(user.id)}
                                        className="p-2.5 hover:bg-flame/10 rounded-xl text-bun hover:text-flame transition-all active:scale-90 ease-spring border border-transparent hover:border-flame/20"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4 pb-20">
          {filteredUsers.map(user => (
              <div key={user.id} className="neo-glass p-5 rounded-squircle border border-white/10 relative overflow-hidden active:scale-[0.98] transition-transform duration-300 ease-spring">
                  <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-flame to-cheese">
                              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full border-2 border-[#2a120a] object-cover" />
                          </div>
                          <div>
                              <div className="font-black text-white text-lg">{user.name}</div>
                              {getRoleBadge(user.role)}
                          </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                            onClick={() => handleEditClick(user)}
                            className="p-2 bg-white/5 rounded-full text-bun hover:text-white active:scale-90 transition-transform"
                        >
                            <Edit size={18} />
                        </button>
                        <button 
                            onClick={() => handleDeleteClick(user.id)}
                            className="p-2 bg-flame/10 rounded-full text-flame active:scale-90 transition-transform"
                        >
                            <Trash2 size={18} />
                        </button>
                      </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm border-t border-white/5 pt-4">
                      <div>
                          <p className="text-bun/40 text-xs font-bold uppercase tracking-wider mb-1">Status</p>
                          <span className={`flex items-center gap-1.5 font-bold ${user.status === 'active' ? 'text-emerald-400' : 'text-flame'}`}>
                             <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-flame'}`} />
                             <span className="capitalize">{user.status}</span>
                          </span>
                      </div>
                      <div>
                          <p className="text-bun/40 text-xs font-bold uppercase tracking-wider mb-1">Last Active</p>
                          <p className="text-bun/80 font-medium">{user.lastActive}</p>
                      </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-white/5">
                      <div className="flex items-center gap-2 text-bun/60 text-sm">
                          <Mail size={14} />
                          <span className="truncate">{user.email}</span>
                      </div>
                  </div>
              </div>
          ))}
          {filteredUsers.length === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-bun/30">
                    <Users size={64} className="mb-6 opacity-20" />
                    <p className="font-medium text-lg text-center">No users found matching your search.</p>
                </div>
          )}
      </div>

      {/* Add/Edit Modal - Responsive with Spring */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[120] bg-grill/90 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-4">
            <div className="neo-glass border-t md:border border-white/20 w-full md:max-w-lg rounded-t-[2.5rem] md:rounded-squircle shadow-glass p-6 md:p-8 animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-black text-white italic">
                        {editingId ? 'Edit User' : 'New Crew Member'}
                    </h3>
                    <button onClick={resetForm} className="p-2 hover:bg-white/10 rounded-full text-bun/60 hover:text-white transition-colors active:scale-90 ease-spring">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 pb-8 md:pb-0">
                    <div>
                        <label className="block text-xs uppercase text-bun/40 font-black tracking-widest mb-3">Full Name</label>
                        <input 
                            required
                            type="text" 
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                            className="w-full h-14 bg-black/20 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 text-lg placeholder-bun/20 transition-all focus:scale-[1.02] ease-spring"
                            placeholder="e.g. Jane Doe"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs uppercase text-bun/40 font-black tracking-widest mb-3">Email Address</label>
                        <input 
                            required
                            type="email" 
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            className="w-full h-14 bg-black/20 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 text-lg placeholder-bun/20 transition-all focus:scale-[1.02] ease-spring"
                            placeholder="jane@nexus.com"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs uppercase text-bun/40 font-black tracking-widest mb-3">Role</label>
                            <div className="relative">
                                <select 
                                    value={formData.role}
                                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                                    className="w-full h-14 bg-black/20 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 appearance-none font-bold bg-grill transition-all focus:scale-[1.02] ease-spring"
                                >
                                    <option value="super_admin">Super Admin</option>
                                    <option value="manager">Rest. Manager</option>
                                    <option value="accountant">Accountant</option>
                                    <option value="courier">Courier</option>
                                </select>
                                <Shield className="absolute right-4 top-1/2 -translate-y-1/2 text-bun/30 pointer-events-none" size={18} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs uppercase text-bun/40 font-black tracking-widest mb-3">Status</label>
                            <select 
                                value={formData.status}
                                onChange={e => setFormData({...formData, status: e.target.value as any})}
                                className="w-full h-14 bg-black/20 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 appearance-none font-bold bg-grill transition-all focus:scale-[1.02] ease-spring"
                            >
                                <option value="active">Active</option>
                                <option value="suspended">Suspended</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4 md:pt-8 flex gap-4">
                        <button type="button" onClick={resetForm} className="flex-1 h-14 bg-white/10 hover:bg-white/20 text-bun font-bold rounded-squircle transition-colors active:scale-95 ease-spring">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 h-14 bg-flame hover:bg-flame-glow text-white font-black rounded-squircle transition-all shadow-glow active:scale-95 ease-spring">
                            {editingId ? 'Save' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};