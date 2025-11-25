import { Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function NavButton({ label, to }: { label: string; to: string }) {
  return (
    <Button
      component={Link}
      to={to}
      color="inherit"
      sx={{
        textTransform: "none",
        fontWeight: 500,
        px: 1.5,
      }}
    >
      <Typography variant="body2">{label}</Typography>
    </Button>
  );
}
