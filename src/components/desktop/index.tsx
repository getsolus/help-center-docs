import React from "react";

import DesktopGrid from "./DesktopGrid";

import { Desktops, WindowManagers } from "@site/src/data/desktops";

export const DesktopCards: React.FC<{}> = () => {
  return (
    <DesktopGrid desktops={Desktops} />
  );
};

export const WindowManagerCards: React.FC<{}> = () => {
  return (
    <DesktopGrid desktops={WindowManagers} />
  );
};
