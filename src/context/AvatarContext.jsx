import { useState, useEffect, useCallback } from 'react';
import { AvatarContext } from './avatarContextDefinition';
import supabase from '../supabase/supabase-client';

export default function AvatarProvider({ children, user }) {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const revokeAvatarUrl = useCallback(() => {
    if (avatarUrl && avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(avatarUrl);
    }
  }, [avatarUrl]);
  const fetchAvatar = useCallback(async (path) => {
    if (!path) {
      setAvatarUrl(null);
      return;
    }

    setLoading(true);
    try {
      const response = await supabase.storage.from('avatars').download(path);
      if (response.error) throw response.error;
      revokeAvatarUrl();

      const url = URL.createObjectURL(response.data);
      setAvatarUrl(url);
    } catch (error) {
      console.error('Errore nel download avatar:', error.message);
      setAvatarUrl(null);
    } finally {
      setLoading(false);
    }
  }, [revokeAvatarUrl]);
  const refreshAvatar = useCallback(() => {
    if (user?.id) {
      fetchAvatar(`${user.id}/avatar.png`);
    }
  }, [user?.id, fetchAvatar]);
  useEffect(() => {
    if (user?.id) {
      fetchAvatar(`${user.id}/avatar.png`);
    } else {
      revokeAvatarUrl();
      setAvatarUrl(null);
    }
  }, [user?.id, fetchAvatar, revokeAvatarUrl]);
  useEffect(() => {
    return () => {
      revokeAvatarUrl();
    };
  }, [revokeAvatarUrl]);

  const value = {
    avatarUrl,
    loading,
    fetchAvatar,
    refreshAvatar,
    setAvatarUrl
  };

  return (
    <AvatarContext.Provider value={value}>
      {children}
    </AvatarContext.Provider>
  );
}