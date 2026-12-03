import { createUser } from './create-user';
import { signIn } from './sign-in';
import { signOut } from './sign-out';
import { signUp } from './sign-up';
import { switchLanguage } from './switch-language';
import { switchTheme } from './switch-theme';
import { updateProfile } from './update-profile';

export const features = {
  createUser,
  signIn,
  signUp,
  signOut,
  switchLanguage,
  switchTheme,
  updateProfile,
};
