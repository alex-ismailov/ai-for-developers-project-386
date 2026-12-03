export const createUser = {
  form: {
    title: 'Create user',
    fields: {
      firstName: {
        label: 'First Name',
        placeholder: 'Enter first name',
      },
      lastName: {
        label: 'Last Name',
        placeholder: 'Enter last name',
      },
      email: {
        label: 'Email',
        placeholder: 'Enter email',
      },
      role: {
        label: 'Role',
      },
      password: {
        label: 'Password',
        placeholder: 'Enter password',
      },
      confirmPassword: {
        label: 'Confirm password',
        placeholder: 'Confirm password',
      },
    },
    buttons: {
      open: 'Create user',
      cancel: 'Cancel',
      submit: 'Save',
    },
    success: '{name} was successfully created',
    error: 'User was not created. Please try again.',
    emailExists: 'A user with this email already exists',
    forbidden: "You don't have permission to perform this action.",
  },
};
