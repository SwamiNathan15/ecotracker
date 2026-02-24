import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ChakraProvider>
    <ColorModeScript />
    <AuthProvider>
      <App />
    </AuthProvider>
  </ChakraProvider>
);
