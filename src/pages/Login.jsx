import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Input,
  VStack,
  Heading,
  Text,
  Container,
  useToast,
  useColorModeValue,
} from "@chakra-ui/react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const toast = useToast();

  const textColor = useColorModeValue("gray.800", "white");
  const glassBg = useColorModeValue(
    "rgba(255,255,255,0.7)",
    "rgba(30,30,30,0.6)"
  );

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Login successful", status: "success", duration: 2000 });
      navigate("/");
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast({ title: "Account created", status: "success", duration: 2000 });
      navigate("/");
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient="linear(to-br, #0f2027, #203a43, #2c5364)"
    >
      <Container maxW="md">
        <Box
          backdropFilter="blur(20px)"
          bg={glassBg}
          border="1px solid rgba(255,255,255,0.2)"
          p={10}
          borderRadius="2xl"
          boxShadow="0 20px 60px rgba(0,0,0,0.25)"
          textAlign="center"
        >
          <Heading mb={2} color="green.400">
            🌍 Eco Tracker
          </Heading>

          <Text mb={6} color={textColor}>
            Track your sustainability journey
          </Text>

          <VStack spacing={4}>
            <Input
              placeholder="Email"
              size="lg"
              bg="whiteAlpha.200"
              _placeholder={{ color: "gray.400" }}
              color={textColor}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              type="password"
              placeholder="Password"
              size="lg"
              bg="whiteAlpha.200"
              _placeholder={{ color: "gray.400" }}
              color={textColor}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button w="100%" size="lg" colorScheme="green" onClick={login}>
              Login
            </Button>

            <Button
              w="100%"
              size="lg"
              variant="outline"
              colorScheme="green"
              onClick={register}
            >
              Create Account
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
