
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserDetails } from '../types';
import { LogoutIcon, EditIcon, PlusIcon, SwitchIcon, TrashIcon } from './icons/Icons';

interface AccountManagerProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  userDetails: UserDetails;
  allProfiles: UserDetails[];
  onLogout: () => void;
  onSwitchProfile: (profile: UserDetails) => void;
  onUpdateProfile: (updatedDetails: UserDetails, originalEmail: string) => void;
  onDeleteProfile: (profile: UserDetails) => void;
  onAddProfile: (profile: UserDetails) => void;
}

const AccountManager: React.FC<AccountManagerProps> = (props) => {
  const { isOpen, onClose, theme, userDetails, allProfiles, onLogout, onSwitchProfile, onUpdateProfile, onDeleteProfile, onAddProfile } = props;
  
  const [view, setView] = useState<'list' | 'edit' | 'add'>('list');
  const [selectedProfile, setSelectedProfile] = useState<UserDetails | null>(null);

  // Reset to list view when modal is closed or opened
  useEffect(() => {
    if (isOpen) {
      setView('list');
    }
  }, [isOpen]);

  const handleEditClick = (profile: UserDetails) => {
    setSelectedProfile(profile);
    setView('edit');
  };

  const handleAddClick = () => {
    setSelectedProfile(null);
    setView('add');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedProfile(null);
  };
  
  const handleDelete = (profile: UserDetails) => {
    if (window.confirm(`Are you sure you want to delete the profile for ${profile.parentName}? This cannot be undone.`)) {
        onDeleteProfile(profile);
    }
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className={`rounded-2xl shadow-2xl w-full max-w-lg border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}
        onClick={e => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          {view === 'list' && (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ListView 
                {...props} 
                onEditClick={handleEditClick} 
                onAddClick={handleAddClick}
                onDeleteClick={handleDelete}
              />
            </motion.div>
          )}
          {(view === 'edit' || view === 'add') && (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProfileFormView 
                theme={theme}
                profileToEdit={selectedProfile}
                onBack={handleBackToList}
                onAddProfile={onAddProfile}
                onUpdateProfile={onUpdateProfile}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const ListView: React.FC<Omit<AccountManagerProps, 'isOpen'> & { onEditClick: (p: UserDetails) => void; onAddClick: () => void, onDeleteClick: (p: UserDetails) => void }> = 
({ onClose, theme, userDetails, allProfiles, onLogout, onSwitchProfile, onEditClick, onAddClick, onDeleteClick }) => {
    return (
      <>
        <header className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
            <h3 className={`text-xl font-bold text-center ${theme === 'dark' ? 'text-purple-300' : 'text-purple-600'}`}>Manage Accounts</h3>
            <p className={`text-sm text-center ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                Active: <span className="font-semibold">{userDetails.parentName}</span> ({userDetails.childName}'s Parent)
            </p>
        </header>
        
        <main className="p-4 max-h-[60vh] overflow-y-auto">
            <div className="space-y-3">
            {allProfiles.map(profile => (
                <div key={profile.email} className={`p-3 rounded-lg flex items-center justify-between ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-100'}`}>
                    <div>
                        <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{profile.parentName}</p>
                        <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{profile.childName}'s Parent</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <ActionButton title="Switch" onClick={() => onSwitchProfile(profile)} disabled={profile.email === userDetails.email} icon={<SwitchIcon />} />
                        <ActionButton title="Edit" onClick={() => onEditClick(profile)} icon={<EditIcon />} />
                        <ActionButton title="Delete" onClick={() => onDeleteClick(profile)} icon={<TrashIcon />} isDelete />
                    </div>
                </div>
            ))}
            </div>
        </main>

        <footer className={`p-4 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} flex flex-col sm:flex-row gap-2 justify-between`}>
          <div className="flex gap-2">
            <button onClick={onAddClick} className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-purple-600 text-white hover:bg-purple-500' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}>
              <PlusIcon /> Add Profile
            </button>
            <button onClick={onLogout} className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-red-600 text-white hover:bg-red-500' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
              <LogoutIcon /> Logout
            </button>
          </div>
          <button onClick={onClose} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Close
          </button>
        </footer>
      </>
    );
};

const ProfileFormView: React.FC<{ theme: 'dark' | 'light'; profileToEdit: UserDetails | null; onBack: () => void; onUpdateProfile: AccountManagerProps['onUpdateProfile']; onAddProfile: AccountManagerProps['onAddProfile']; }> = 
({ theme, profileToEdit, onBack, onUpdateProfile, onAddProfile }) => {
    const [details, setDetails] = useState<UserDetails>(profileToEdit || { parentName: '', childName: '', email: '', phone: '', admissionNumber: '' });
    const [errors, setErrors] = useState<Partial<UserDetails>>({});
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const validate = (): boolean => {
        const newErrors: Partial<UserDetails> = {};
        if (!details.parentName.trim()) newErrors.parentName = "Parent's name is required";
        if (!details.childName.trim()) newErrors.childName = "Child's name is required";
        if (!details.email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(details.email)) newErrors.email = "Email is invalid";
        if (!details.phone.trim()) newErrors.phone = "Phone number is required";
        else if (!/^\d{10}$/.test(details.phone)) newErrors.phone = "Phone number must be 10 digits";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            if (profileToEdit) {
                onUpdateProfile(details, profileToEdit.email);
            } else {
                onAddProfile(details);
            }
            onBack();
        }
    };
    
    return (
        <>
        <header className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
            <h3 className={`text-xl font-bold text-center ${theme === 'dark' ? 'text-purple-300' : 'text-purple-600'}`}>
                {profileToEdit ? 'Edit Profile' : 'Add New Profile'}
            </h3>
        </header>
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <InputField label="Parent's Name" name="parentName" value={details.parentName} onChange={handleChange} error={errors.parentName} theme={theme} />
            <InputField label="Child's Name" name="childName" value={details.childName} onChange={handleChange} error={errors.childName} theme={theme}/>
            <InputField label="Email Address" name="email" type="email" value={details.email} onChange={handleChange} error={errors.email} theme={theme} disabled={!!profileToEdit} />
            <InputField label="Phone Number" name="phone" type="tel" value={details.phone} onChange={handleChange} error={errors.phone} theme={theme}/>
            <InputField label="Admission Number (Optional)" name="admissionNumber" value={details.admissionNumber} onChange={handleChange} theme={theme}/>

            <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={onBack} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Cancel</button>
                <button type="submit" className={`px-4 py-2 rounded-lg font-semibold transition-colors text-white ${theme === 'dark' ? 'bg-purple-600 hover:bg-purple-500' : 'bg-purple-500 hover:bg-purple-600'}`}>Save Changes</button>
            </div>
        </form>
        </>
    );
};


const InputField: React.FC<{label: string; name: keyof UserDetails; type?: string; value?: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; error?: string; theme: 'dark' | 'light'; disabled?: boolean; }> = 
({ label, name, type = 'text', value, onChange, error, theme, disabled }) => (
  <div>
    <label htmlFor={name} className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>{label}</label>
    <input
      id={name} name={name} type={type} value={value} onChange={onChange} disabled={disabled}
      className={`input-glow w-full px-4 py-2 border rounded-md transition-all duration-300 ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${
        theme === 'dark' 
          ? `bg-slate-800 ${error ? 'border-red-500' : 'border-slate-600'} text-white`
          : `bg-white ${error ? 'border-red-500' : 'border-gray-300'} text-slate-900`
      }`}
      autoComplete="off"
    />
    {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
  </div>
);

const ActionButton: React.FC<{ title: string; onClick: () => void; disabled?: boolean; isDelete?: boolean; icon: React.ReactNode; }> = 
({ title, onClick, disabled, isDelete, icon }) => (
    <button 
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`p-2 rounded-full transition-colors ${
        disabled 
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
            : isDelete 
                ? 'text-red-400 hover:bg-red-500/20' 
                : 'text-purple-400 hover:bg-purple-500/20'
      }`}
    >
        {icon}
    </button>
);


export default AccountManager;
