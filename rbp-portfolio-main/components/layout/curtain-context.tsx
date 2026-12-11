"use client";

import { useReducedMotion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type IntroStage = "act1" | "act2" | "act3";

type CurtainContextValue = {
  introStage: IntroStage;
  setIntroStage: (stage: IntroStage) => void;
  curtainOpened: boolean;
  setCurtainOpened: (opened: boolean) => void;
};

const CurtainContext = createContext<CurtainContextValue>({
  introStage: "act1",
  setIntroStage: () => {},
  curtainOpened: false,
  setCurtainOpened: () => {},
});

export function CurtainProvider({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const reducedMotion = useReducedMotion();
  const [introStage, setIntroStageState] = useState<IntroStage>("act1");
  const [curtainOpened, setCurtainOpenedState] = useState(false);

  const setIntroStage = useCallback((stage: IntroStage) => {
    setIntroStageState((prev) => (prev === stage ? prev : stage));
  }, []);

  const setCurtainOpened = useCallback((opened: boolean) => {
    setCurtainOpenedState((prev) => (prev === opened ? prev : opened));
  }, []);

  return (
    <CurtainContext.Provider
      value={{
        introStage: reducedMotion ? "act3" : introStage,
        setIntroStage,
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
