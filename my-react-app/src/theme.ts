import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#713BD2",
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            "& fieldset": {
              borderColor: "#713BD2",
            },
            "&:hover fieldset": {
              borderColor: "#713BD2",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#713BD2",
            },
          },
          "& label.Mui-focused": {
            color: "#713BD2",
          },
        },
      },
    },
  },
});
