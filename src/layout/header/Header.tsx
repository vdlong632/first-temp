import { AppBar, Toolbar, Button, Box, Typography, Divider } from "@mui/material";
import NavButton from "../../ui/NavButton";

export default function Header() {
  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Pricing", to: "/pricing" },
    { label: "Tokens", to: "/tokens" },
    { label: "Blog", to: "/blog" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <div className="container">
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar
        disableGutters 
        sx={{
          width: "100%",
          maxWidth: "1200px",
          mx: "auto",           
          justifyContent: "space-between",
          py: 2,               
          px: 0,                 
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",  
          }}
        >
          <Box
            component="img"
            src="/assets/FrameLogo.png"
            alt="Logo"
            sx={{
              height: 28,       
              width: "auto",
              mr: 1.5,
              borderRadius: 2,
              display: "block",
            }}
          />

          <Typography
            variant="body2"
            sx={{
              fontWeight: 400,
              mr: 2,
              color: "rgba(255,255,255,0.9)", 
            }}
          >
            FinanceFlow
          </Typography>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ mx: 2.5, borderColor: "rgba(255,255,255,0.2)" }}
          />

          <Box sx={{ display: "flex", gap: 0.5 }}>
            {navItems.map((item) => (
              <NavButton key={item.to} label={item.label} to={item.to} />
            ))}
          </Box>
        </Box>

        <Button color="primary">
          <Typography variant="body1" >DOWNLOAD APP</Typography>
        </Button>
      </Toolbar>
    </AppBar>
    </div>
  );
}
