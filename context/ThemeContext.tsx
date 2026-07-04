import React, { createContext, useState, ReactNode } from "react";

type ThemeType = {
  isDark: boolean;
  toggleTheme: () => void;
  colors: {
    background: string;
    card: string;
    text: string;
    primary: string;
  };
};

export const ThemeContext = createContext<ThemeType>({
  isDark: false,
  toggleTheme: () => {},
  colors: {
    background: "#F5F5F5",
    card: "#FFFFFF",
    text: "#000000",
    primary: "#1565C0",
  },
});

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const colors = isDark
    ? {
        background: "#121212",
        card: "#1E1E1E",
        text: "#FFFFFF",
        primary: "#1565C0",
      }
    : {
        background: "#F5F5F5",
        card: "#FFFFFF",
        text: "#000000",
        primary: "#1565C0",
      };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        toggleTheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}