import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const AccountSection = ({ className = "" }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "Alex Chen",
    email: "alex.chen@neuralchat.ai",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    joinDate: "March 2024",
    plan: "Pro"
  });

  const [editForm, setEditForm] = useState({
    name: userInfo?.name,
    email: userInfo?.email
  });

  const handleSave = () => {
    setUserInfo(prev => ({
      ...prev,
      name: editForm?.name,
      email: editForm?.email
    }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      name: userInfo?.name,
      email: userInfo?.email
    });
    setIsEditing(false);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Profile Section */}
      <div className="flex items-start space-x-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-organic overflow-hidden border-2 border-accent/30">
            <Image 
              src={userInfo?.avatar}
              alt="Profile Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="absolute -bottom-1 -right-1 w-6 h-6 p-0 rounded-full bg-accent hover:bg-accent/80 border-2 border-card"
          >
            <Icon name="Camera" size={12} color="white" />
          </Button>
        </div>
        
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-3">
              <Input
                label="Full Name"
                value={editForm?.name}
                onChange={(e) => setEditForm(prev => ({ ...prev, name: e?.target?.value }))}
                className="mb-2"
              />
              <Input
                label="Email Address"
                type="email"
                value={editForm?.email}
                onChange={(e) => setEditForm(prev => ({ ...prev, email: e?.target?.value }))}
              />
            </div>
          ) : (
            <div>
              <h3 className="text-fluid-lg font-semibold text-card-foreground">
                {userInfo?.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {userInfo?.email}
              </p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-xs text-muted-foreground">
                  Member since {userInfo?.joinDate}
                </span>
                <span className="px-2 py-1 text-xs bg-accent/20 text-accent rounded-full">
                  {userInfo?.plan} Plan
                </span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSave}
              >
                Save
              </Button>
            </>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              iconName="Edit2"
              iconPosition="left"
            >
              Edit
            </Button>
          )}
        </div>
      </div>
      {/* Account Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button
          variant="outline"
          className="justify-start p-4 h-auto"
          iconName="Key"
          iconPosition="left"
        >
          <div className="text-left">
            <div className="font-medium">Change Password</div>
            <div className="text-xs text-muted-foreground mt-1">
              Update your account security
            </div>
          </div>
        </Button>
        
        <Button
          variant="outline"
          className="justify-start p-4 h-auto"
          iconName="Download"
          iconPosition="left"
        >
          <div className="text-left">
            <div className="font-medium">Export Data</div>
            <div className="text-xs text-muted-foreground mt-1">
              Download your conversation history
            </div>
          </div>
        </Button>
        
        <Button
          variant="outline"
          className="justify-start p-4 h-auto"
          iconName="CreditCard"
          iconPosition="left"
        >
          <div className="text-left">
            <div className="font-medium">Billing & Plans</div>
            <div className="text-xs text-muted-foreground mt-1">
              Manage subscription and payments
            </div>
          </div>
        </Button>
        
        <Button
          variant="outline"
          className="justify-start p-4 h-auto"
          iconName="Users"
          iconPosition="left"
        >
          <div className="text-left">
            <div className="font-medium">Connected Accounts</div>
            <div className="text-xs text-muted-foreground mt-1">
              Link social media and services
            </div>
          </div>
        </Button>
      </div>
      {/* Danger Zone */}
      <div className="border border-destructive/30 rounded-organic-lg p-4 bg-destructive/5">
        <h4 className="text-sm font-medium text-destructive mb-3 flex items-center">
          <Icon name="AlertTriangle" size={16} className="mr-2" />
          Danger Zone
        </h4>
        <div className="space-y-3">
          <Button
            variant="outline"
            size="sm"
            className="border-destructive/50 text-destructive hover:bg-destructive/10"
          >
            Delete All Conversations
          </Button>
          <Button
            variant="destructive"
            size="sm"
          >
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountSection;