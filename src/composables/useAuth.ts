import { ref, computed } from 'vue';

// Estado global em memória
const registeredUsers = ref<any[]>([]); 
const currentUser = ref<any>(null);

export function useAuth() {
  const login = (email: string, password: string) => {
    const foundUser = registeredUsers.value.find(
      u => u.email === email && u.password === password
    );

    if (foundUser) {
      currentUser.value = foundUser;
      return { success: true };
    } else {
      return { success: false, message: 'E-mail ou senha incorretos!' };
    }
  };

  const cadastrar = (userData: any) => {
    const exists = registeredUsers.value.some(u => u.email === userData.email);
    if (exists) {
      return { success: false, message: 'Este e-mail já está cadastrado!' };
    }
    registeredUsers.value.push(userData);
    return { success: true };
  };

  const logout = () => { currentUser.value = null; };
  const isAuthenticated = computed(() => !!currentUser.value);
  const user = computed(() => currentUser.value);

  return { user, login, logout, cadastrar, isAuthenticated };
}
