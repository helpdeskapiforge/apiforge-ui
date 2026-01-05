import {
  Box,
  Button,
  Input,
  VStack,
  Text,
  Heading,
  useColorModeValue,
  Divider
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cardBg = useColorModeValue("white", "gray.800");
  const pageBg = useColorModeValue("gray.100", "gray.900");

  const signup = async () => {
    try {
      setLoading(true);
      setError("");

      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/signup`,
        { name, email, password }
      );

      window.location.href = "/login";

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Signup failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      h="100vh"
      bg={pageBg}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Box w="380px" bg={cardBg} p={8} rounded="xl" shadow="lg">
        <VStack spacing={5} align="stretch">

          <VStack spacing={1}>
            <Heading size="lg">
              Join API<span style={{ color: "#4FD1C5" }}>Forge</span>
            </Heading>
            <Text color="gray.500">
              Create your workspace in seconds
            </Text>
          </VStack>

          <Input
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="name"
          />

          <Input
            placeholder="Email address"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />

          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="new-password"
          />

          {error && (
            <Text fontSize="sm" color="red.400">
              {error}
            </Text>
          )}

          <Button
            colorScheme="teal"
            isLoading={loading}
            onClick={signup}
          >
            Create Account
          </Button>

          <Divider />

          <Text fontSize="sm" color="gray.500" textAlign="center">
            Already have an account?{" "}
            <Text
              as="span"
              color="teal.400"
              cursor="pointer"
              onClick={() => (window.location.href = "/login")}
            >
              Login
            </Text>
          </Text>

        </VStack>
      </Box>
    </Box>
  );
}
