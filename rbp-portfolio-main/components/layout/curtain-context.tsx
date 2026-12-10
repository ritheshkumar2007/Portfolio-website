"use client";

import { useReducedMotion } from "motion/react";
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type CurtainContextValue = {
  curtainOpened: boolean;
  setCurtainOpened: (opened: boolean) => void;
};

const CurtainContext = createContext<CurtainContextValue>({
  curtainOpened: false,
  setCurtainOpened: () => {},
});

export function CurtainProvider({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const reducedMotion = useReducedMotion();
  const [curtainOpened, setCurtainOpened] = useState(false);

  return (
    <CurtainContext.Provider
      value={{
        curtainOpened: curtainOpened || Boolean(reducedMotion),
        setCurtainOpened,
      }}
    >
      {children}
    </CurtainContext.Provider>
  );
}

export function useCurtain(): CurtainContextValue {
  return useContext(CurtainContext);
}
