import { Box, VStack, Text } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <Box
      w="240px"
      h="100vh"
      bg="#111827"
      color="white"
      p={6}
      position="fixed"
      left="0"
      top="0"
    >
      <Text fontSize="xl" fontWeight="bold" mb={10} color="green.400">
        🌍 Eco Tracker
      </Text>

      <VStack align="stretch" spacing={3}>
        <NavLink to="/dashboard">
          {({ isActive }) => (
            <Box
              p={3}
              borderRadius="md"
              bg={isActive ? "green.500" : "transparent"}
              _hover={{ bg: "green.600" }}
              transition="0.2s"
            >
              Dashboard
            </Box>
          )}
        </NavLink>
      </VStack>
    </Box>
  );
}
