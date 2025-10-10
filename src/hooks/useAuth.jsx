export const useAuth = () => {
    const user = { id: 'd160012c-0000-0000-0000-75464a8581fe' }; 
    const profile = { username: 'TestGamer_1337' }; 
    const isAuthenticated = !!user.id;
    return { user, profile, isAuthenticated };
};