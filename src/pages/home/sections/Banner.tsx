import { Box, Container, Typography, Button } from "@mui/material";
import Grid from "@mui/material/Grid";
import PrimaryButton from "../../../ui/PrimaryButton";

export default function Banner() {
    return (
        <Box sx={{ width: "100%", py: 12 }}>
            <Container maxWidth="lg" disableGutters>

                <Grid container spacing={6} alignItems="center">

                    {/* LEFT CONTENT */}
                    <Typography
                        variant="h1"
                        sx={{ fontWeight: 700, color: "white", lineHeight: 1.2, mb: 3,  width: "70%" }}
                    >
                        Buy, trade, and hold 350+ cryptocurrencies
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            color: "rgba(255,255,255,0.7)",
                            mb: 4,
                            fontSize: "18px",
                        }}
                    >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Feugiat nulla suspendisse tortor aenean dis placerat.
                    </Typography>

                    {/* BUTTONS */}
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            variant="contained"
                            sx={{
                                background: "rgba(255,255,255,0.1)",
                                borderRadius: "30px",
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "14px",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            Download App
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                background: "rgba(255,255,255,0.1)",
                                borderRadius: "30px",
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "14px",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            View Pricing
                        </Button>
                    </Box>
                </Grid>

                {/* RIGHT IMAGE */}
                <Box
                    component="img"
                    src="/assets/AppleComputers.png" 
                    alt="mockup"
                    sx={{ width: "50%" }}
                />
            </Container>
        </Box>
    );
}
