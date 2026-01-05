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
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cardBg = useColorModeValue("white", "gray.800");
  const pageBg = useColorModeValue("gray.100", "gray.900");

  const login = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/login`,
        { email, password }
      );

      // ✅ SINGLE SOURCE OF TRUTH
      authLogin(res.data);

      // ✅ React navigation (no reload)
      navigate("/");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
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
      <Box
        w="360px"
        bg={cardBg}
        p={8}
        rounded="xl"
        shadow="lg"
      >
        <VStack spacing={5} align="stretch">

          {/* HEADER */}
          <VStack spacing={1}>
            <Heading size="lg">
              API<span style={{ color: "#4FD1C5" }}>Forge</span>
            </Heading>
            <Text color="gray.500">
              Sign in to your workspace
            </Text>
          </VStack>

          {/* FORM */}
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
            autoComplete="current-password"
          />

          {error && (
            <Text fontSize="sm" color="red.400">
              {error}
            </Text>
          )}

          <Button
            colorScheme="teal"
            isLoading={loading}
            onClick={login}
          >
            Login
          </Button>

          <Divider />

          {/* FOOTER */}
          <Text fontSize="sm" color="gray.500" textAlign="center">
            New here?{" "}
            <Text
              as="span"
              color="teal.400"
              cursor="pointer"
              onClick={() => navigate("/signup")}
            >
              Create an account
            </Text>
          </Text>

        </VStack>
      </Box>
    </Box>
  );
}
