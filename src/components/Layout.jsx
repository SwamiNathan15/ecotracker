import { Box } from "@chakra-ui/react";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <Box display="flex">
      <Sidebar />

      <Box ml="240px" w="100%" minH="100vh" bg="#0f172a" p={6}>
        {children}
      </Box>
    </Box>
  );
}
