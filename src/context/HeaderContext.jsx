"use client";
import React, { createContext, useContext, useState } from 'react';

const HeaderContext = createContext();

export function HeaderProvider({ children }) {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <HeaderContext.Provider value={{ isVisible, setIsVisible }}>
      {children}
    </HeaderContext.Provider>
  );
}

export const useHeader = () => useContext(HeaderContext);
