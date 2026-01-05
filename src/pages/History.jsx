import {
  Box,
  VStack,
  HStack,
  Text,
  Badge,
  useColorMode
} from "@chakra-ui/react";
import { useCollections } from "../context/CollectionsContext";
import { useNavigate } from "react-router-dom";

export default function History() {
  const { history, selectRequest } = useCollections();
  const navigate = useNavigate();
  const { colorMode } = useColorMode();

  const methodColor = (m) => {
    switch (m) {
      case "GET": return "green";
      case "POST": return "orange";
      case "PUT": return "blue";
      case "PATCH": return "purple";
      case "DELETE": return "red";
      default: return "gray";
    }
  };

  return (
    <Box>
      <Text fontSize="2xl" fontWeight="bold" mb={4}>
        Request History
      </Text>

      <VStack align="stretch" spacing={3}>
        {history.length === 0 && (
          <Text color="gray.400">No requests yet</Text>
        )}

        {history.map(h => (
          <HStack
            key={h.id}
            p={3}
            rounded="md"
            borderWidth="1px"
            bg={colorMode === "light" ? "white" : "gray.800"}
            _hover={{ bg: colorMode === "light" ? "gray.100" : "gray.700" }}
            cursor="pointer"
            onClick={() => {
              selectRequest({
                method: h.method,
                url: h.url,
                params: h.params || [{ key: "", value: "" }],
                headers: h.headers || [{ key: "", value: "" }],
                body: h.body || ""
              });
              navigate("/request-hub");
            }}
            justify="space-between"
          >
            <HStack>
              <Badge colorScheme={methodColor(h.method)}>
                {h.method}
              </Badge>

              <Text noOfLines={1}>{h.url}</Text>
            </HStack>

            <HStack>
              <Text fontSize="sm" color="gray.400">
                {h.status}
              </Text>
              <Text fontSize="sm" color="gray.400">
                {h.time}
              </Text>
            </HStack>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}
