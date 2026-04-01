import React from "react";

export const AppContext = React.createContext(undefined);

function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <AppContext.Provider value={{ name: "John" }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
