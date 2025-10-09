import { useContext } from 'react';
import { AvatarContext } from '../context/avatarContextDefinition';

export function useAvatar() {
  const context = useContext(AvatarContext);
  if (!context) {
    throw new Error('useAvatar deve essere usato all\'interno di AvatarProvider');
  }
  return context;
}