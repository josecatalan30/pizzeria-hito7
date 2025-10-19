import { createContext, useContext, useState } from "react";

// Crear el contexto
const UserContext = createContext();

// Hook personalizado para usar el contexto
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser debe usarse dentro de un UserProvider");
  }
  return context;
}

// Provider component
export function UserProvider({ children }) {
  const [token, setToken] = useState(true); // Por defecto true como requiere el hito

  // Método logout que cambia el token a false
  const logout = () => {
    setToken(false);
  };

  // Valor que se provee a los componentes hijos
  const value = {
    token,
    logout,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}