export const account = {
  pageTitle: 'Account',
  authMethods: {
    title: 'Sign-in methods',
    description: 'Link social accounts to sign in to your account.',
    connected: 'Connected',
    disconnected: 'Not connected',
    connect: 'Connect',
    disconnect: 'Disconnect',
    providers: {
      google: {
        label: 'Google',
      },
      github: {
        label: 'GitHub',
      },
    },
  },
  email: {
    title: 'Email',
    description: 'Your email address and verification status are managed through Auth0.',
    verified: 'Verified',
    unverified: 'Unverified',
    unverifiedAlert: 'Please verify your email to secure your account.',
    emailRowDescription: 'You will be redirected to Auth0 to change your email or resend verification.',
    changeEmail: 'Change email',
    resendVerification: 'Resend verification',
    resendSuccess: 'Verification email sent.',
    alreadyVerified: 'Your email has already been verified.',
    resendError: 'Failed to send verification email.',
  },
  password: {
    title: 'Password',
    description: 'Change or reset your account password.',
    configured: 'Password is configured',
    changePassword: 'Change password',
    resetPassword: 'Send reset email',
  },
  dangerZone: {
    title: 'Danger zone',
    description: 'Irreversible and destructive actions.',
    deleteAccount: {
      label: 'Delete account',
      description: 'Permanently delete your account and all associated data.',
      button: 'Delete account',
    },
  },
  modals: {
    deleteAccount: {
      title: 'Delete account',
      description: 'This action is permanent. Type DELETE to confirm.',
      confirmLabel: 'Confirmation',
      confirmPlaceholder: 'DELETE',
      cancel: 'Cancel',
      submit: 'Delete my account',
      error: 'Could not delete your account. Please try again.',
    },
  },
};
