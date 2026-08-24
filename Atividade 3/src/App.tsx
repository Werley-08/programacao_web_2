import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  TextField,
  MenuItem,
  Button,
  Paper,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";

function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <EventIcon sx={{ mr: 1 }} />

          <Typography variant="h6">
            AgendaMed
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm">
        <Box sx={{ mt: 5 }}>
          <Paper elevation={3} sx={{ p: 4 }}>

            <Typography variant="h4" gutterBottom>
              Agendar consulta
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              Preencha os dados abaixo para agendar sua consulta.
            </Typography>

            <Box
              component="form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <TextField
                label="Nome completo"
                variant="outlined"
                fullWidth
              />

              <TextField
                select
                label="Especialidade"
                fullWidth
                defaultValue=""
              >
                <MenuItem value="clinico">
                  Clínico Geral
                </MenuItem>

                <MenuItem value="cardiologia">
                  Cardiologia
                </MenuItem>

                <MenuItem value="dermatologia">
                  Dermatologia
                </MenuItem>

                <MenuItem value="ortopedia">
                  Ortopedia
                </MenuItem>
              </TextField>

              <TextField
                label="Data da consulta"
                type="date"
                fullWidth
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />

              <TextField
                select
                label="Horário"
                fullWidth
                defaultValue=""
              >
                <MenuItem value="08:00">08:00</MenuItem>
                <MenuItem value="09:00">09:00</MenuItem>
                <MenuItem value="10:00">10:00</MenuItem>
                <MenuItem value="14:00">14:00</MenuItem>
                <MenuItem value="15:00">15:00</MenuItem>
                <MenuItem value="16:00">16:00</MenuItem>
              </TextField>

              <TextField
                label="Observações"
                multiline
                rows={3}
                fullWidth
              />

              <Button
                variant="contained"
                size="large"
                startIcon={<EventIcon />}
              >
                Agendar consulta
              </Button>
            </Box>

          </Paper>
        </Box>
      </Container>
    </>
  );
}

export default App;