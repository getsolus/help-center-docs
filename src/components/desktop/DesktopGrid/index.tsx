import React from "react";

import { Grid } from "@mui/material";
import DesktopCard from "../DesktopCard";

import { Desktop } from "@site/src/types";

interface DesktopGridProps {
  desktops: Desktop[];
}

const DesktopGrid: React.FC<DesktopGridProps> = ({ desktops }) => {
  return (
    <Grid container spacing={2} columns={{ xs: 1, md: 2 }}>
      {desktops.map((desktop, index) => (
        <Grid size={1}>
          <DesktopCard
            name={desktop.name}
            subtitle={desktop.subtitle}
            href={desktop.href}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default DesktopGrid;
