import { extendTheme } from "@chakra-ui/react";

const config = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === "light" ? "gray.100" : "gray.900",
        color: props.colorMode === "light" ? "gray.800" : "white",
      },
    }),
  },
});

export default theme;
