import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { User, Mail, Calendar, Clock, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/auth/profile');
        setProfile(res.data);
      } catch (error) {
        console.error('Error fetching profile', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-foreground/60 animate-pulse">Loading profile data...</div>;
  }

  if (!profile) {
    return <div className="p-8 text-center text-red-500">Failed to load profile. Please try logging in again.</div>;
  }

  const joinDate = new Date(profile.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center mb-8 pb-4 border-b border-border">
        <User className="text-primary mr-3" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-foreground">User Profile</h2>
          <p className="text-sm text-foreground/60 mt-1">Manage your account details and preferences</p>
        </div>
      </div>

      <div className="bg-card shadow-sm rounded-2xl overflow-hidden border border-border">
        {/* Cover Photo Area */}
        <div className="h-32 bg-gradient-to-r from-primary to-blue-500 w-full relative">
          <div className="absolute -bottom-12 left-8">
            <div className="w-24 h-24 bg-card rounded-full border-4 border-background flex items-center justify-center shadow-md">
              <span className="text-4xl font-bold tracking-tighter text-primary uppercase">
                {profile.username.substring(0, 2)}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-16 pb-8 px-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground capitalize">{profile.username}</h3>
              <p className="text-foreground/60 flex items-center mt-1">
                <ShieldCheck size={16} className="text-green-500 mr-1.5" />
                System Administrator
              </p>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              Active Status
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-background p-5 rounded-xl border border-border">
              <div className="flex items-center text-foreground/50 text-sm mb-2 font-medium">
                <User size={16} className="mr-2" /> Username
              </div>
              <p className="text-lg font-semibold text-foreground">{profile.username}</p>
            </div>

            <div className="bg-background p-5 rounded-xl border border-border">
              <div className="flex items-center text-foreground/50 text-sm mb-2 font-medium">
                <ShieldCheck size={16} className="mr-2" /> Account ID
              </div>
              <p className="text-sm font-mono font-medium text-foreground truncate" title={profile._id}>
                {profile._id}
              </p>
            </div>

            <div className="bg-background p-5 rounded-xl border border-border">
              <div className="flex items-center text-foreground/50 text-sm mb-2 font-medium">
                <Calendar size={16} className="mr-2" /> Member Since
              </div>
              <p className="text-lg font-semibold text-foreground">{joinDate}</p>
            </div>

            <div className="bg-background p-5 rounded-xl border border-border">
              <div className="flex items-center text-foreground/50 text-sm mb-2 font-medium">
                <Clock size={16} className="mr-2" /> Last Updated
              </div>
              <p className="text-lg font-semibold text-foreground">
                {new Date(profile.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
