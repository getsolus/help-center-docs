import React from "react";

import { Card, CardActionArea, CardContent, Typography } from "@mui/material";

interface DesktopCardProps {
  name: string;
  subtitle?: string;
  href: string;
}

const DesktopCard: React.FC<DesktopCardProps> = ({ name, subtitle, href }) => {
  return (
    <Card variant="outlined" raised={true}>
      <CardActionArea href={href} disableRipple={true}>
        <CardContent>
          <Typography variant="h5" component="h5">{name}</Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14, marginTop: 2 }}>
            {subtitle ?? `Install and configure ${name}`}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default DesktopCard;
