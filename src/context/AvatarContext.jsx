import { createContext, useContext, useState, useEffect } from 'react';
import supabase from '../supabase/supabase-client';

const AvatarContext = createContext();

export const AvatarProvider = ({ children, user }) => {
  const [avatarUrl, setAvatarUrl] = useState(null);

  const fetchAvatar = async (path) => {
    try {
      const response = await supabase.storage.from('avatars').download(path);
      if (response.error) throw response.error;
      const url = URL.createObjectURL(response.data);
      setAvatarUrl(url);
    } catch {
      setAvatarUrl(null);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchAvatar(`${user.id}/avatar.png`);
    }
  }, [user]);

  return (
    <AvatarContext.Provider value={{ avatarUrl, setAvatarUrl, fetchAvatar }}>
      {children}
    </AvatarContext.Provider>
  );
};

export const useAvatar = () => useContext(AvatarContext);