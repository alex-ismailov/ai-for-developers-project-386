export const updateProfile = {
  form: {
    title: 'Personal Information',
    fields: {
      firstName: {
        label: 'First Name',
        placeholder: 'Enter your first name',
        hint: 'How your name appears on your profile.',
      },
      lastName: {
        label: 'Last Name',
        placeholder: 'Enter your last name',
        hint: 'Shown with your first name on your profile.',
      },
      email: {
        label: 'Email',
        placeholder: 'your@email.com',
        hint: 'For sign-in and account messages. Not editable here.',
      },
      birthdate: {
        label: 'Birthdate',
        hint: 'For personalization and age rules. Not public by default.',
      },
      address1: {
        label: 'Address Line 1',
        placeholder: 'Street address',
        hint: 'Street number and name.',
      },
      address2: {
        label: 'Address Line 2',
        placeholder: 'Apt, suite, unit (optional)',
        hint: 'Apartment, suite, or other additional line.',
      },
      city: {
        label: 'City',
        placeholder: 'City',
        hint: 'City or town.',
      },
      state: {
        label: 'State',
        placeholder: 'Select state',
        hint: 'US state or district.',
      },
      zip: {
        label: 'ZIP',
        placeholder: '12345',
        hint: 'ZIP or ZIP+4 code.',
      },
      phoneNumber: {
        label: 'Phone Number',
        placeholder: '+1234567890',
        hint: 'For important updates. Include country code if needed.',
      },
      bio: {
        label: 'Bio',
        placeholder: 'Tell us about yourself...',
        hint: 'Short intro that may appear on your public profile.',
      },
    },
    submit: 'Save Profile',
    cancel: 'Cancel',
    success: 'Profile updated successfully',
    error: 'Failed to update profile',
  },
  account: {
    title: 'Account Settings',
    description: 'Manage your account preferences and subscription.',
    status: {
      label: 'Account Status',
      description: 'Your account is currently active',
      active: 'Active',
    },
    subscription: {
      label: 'Subscription Plan',
      description: 'Pro Plan - $29/month',
      button: 'Manage Subscription',
    },
    visibility: {
      label: 'Account Visibility',
      description: 'Make your profile visible to other users',
    },
    dataExport: {
      label: 'Data Export',
      description: 'Download a copy of your data',
      button: 'Export Data',
    },
    dangerZone: {
      title: 'Danger Zone',
      description: 'Irreversible and destructive actions',
      deleteAccount: {
        label: 'Delete Account',
        description: 'Permanently delete your account and all data',
        button: 'Delete Account',
      },
    },
  },
  security: {
    title: 'Security Settings',
    description: 'Manage your account security and authentication.',
    password: {
      label: 'Password',
      description: 'Last changed 3 months ago',
      button: 'Change Password',
    },
    twoFactor: {
      label: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      enabled: 'Enabled',
      button: 'Configure',
    },
    loginNotifications: {
      label: 'Login Notifications',
      description: 'Get notified when someone logs into your account',
    },
    activeSessions: {
      label: 'Active Sessions',
      description: 'Manage devices that are logged into your account',
      button: 'View Sessions',
    },
  },
  notifications: {
    title: 'Notification Preferences',
    description: 'Choose what notifications you want to receive.',
    email: {
      label: 'Email Notifications',
      description: 'Receive notifications via email',
    },
    push: {
      label: 'Push Notifications',
      description: 'Receive push notifications in your browser',
    },
    marketing: {
      label: 'Marketing Emails',
      description: 'Receive emails about new features and updates',
    },
    weeklySummary: {
      label: 'Weekly Summary',
      description: 'Get a weekly summary of your activity',
    },
    securityAlerts: {
      label: 'Security Alerts',
      description: 'Important security notifications (always enabled)',
    },
  },
  avatar: {
    uploadButton: 'Upload avatar',
    uploading: 'Uploading...',
    success: 'Avatar updated successfully',
    error: 'Failed to update profile',
    validation: {
      invalidType: 'Invalid file type. Please upload an image (JPEG, PNG, GIF, WebP)',
      fileSizeExceeded: 'File size exceeds {{maxSize}}MB limit',
      uploadFailed: 'Failed to upload avatar',
    },
  },
};
