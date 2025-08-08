import { createTheme } from "@mui/material";

const theme = createTheme({
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiInputBase-root": {
            backgroundColor: "#fff",
            borderRadius: "4px",
          },
          "& .MuiInputBase-input": {
            padding: "4px",
            fontSize: "14px",
          },
        },
      },
    },
  },
});

export default theme;
