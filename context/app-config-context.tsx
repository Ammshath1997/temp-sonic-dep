"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  FC,
} from "react";

const AppConfigContext = createContext<IAppConfigContext | undefined>(
  undefined
);

type AppConfigProviderProps = {
  children: ReactNode;
};

type IAppConfigContext = {
  chatExpand: boolean;
  setChatExpand: (chatExpand: boolean) => void;
};

export const AppConfigProvider: FC<AppConfigProviderProps> = ({ children }) => {
  const [chatExpand, setChatExpand] = useState<boolean>(false);

  return (
    <AppConfigContext.Provider value={{ chatExpand, setChatExpand }}>
      {children}
    </AppConfigContext.Provider>
  );
};

export const useAppConfig = (): IAppConfigContext => {
  const context = useContext(AppConfigContext);
  if (!context) {
    throw new Error("useAppConfig must be used within an AppConfigProvider");
  }
  return context;
};
