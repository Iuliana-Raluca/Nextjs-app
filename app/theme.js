import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    night: {
      900: "#0b1020",
      700: "#18213a"
    },
    mint: {
      50: "#e7f6f1",
      100: "#c6eae1",
      500: "#4ab7a1"
    },
    coral: {
      400: "#f0805a",
      500: "#e56b45"
    },
    sand: {
      50: "#f9f5ee",
      100: "#f1e8dc"
    },
    sky: {
      50: "#eff6fb",
      100: "#d7edf5"
    }
  },
  fonts: {
    heading: "var(--font-display), Sora, sans-serif",
    body: "Sora, sans-serif"
  },
  styles: {
    global: {
      body: {
        color: "night.900",
        bg: "sand.50"
      }
    }
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: "999px",
        fontWeight: 600
      }
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "20px",
          boxShadow: "0 22px 50px rgba(15, 23, 42, 0.12)"
        }
      }
    }
  }
});

export default theme;
