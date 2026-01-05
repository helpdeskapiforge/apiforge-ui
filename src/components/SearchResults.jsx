import { Box, VStack, Text, Badge } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

export default function SearchResults() {
  const { results, setQuery } = useSearch();
  const navigate = useNavigate();

  if (!results.length) return null;

  return (
    <Box
      position="absolute"
      top="52px"
      left="0"
      right="0"
      bg="gray.800"
      borderRadius="md"
      shadow="xl"
      zIndex={20}
    >
      <VStack align="stretch" spacing={0}>
        {results.map((r, i) => (
          <Box
            key={i}
            px={4}
            py={2}
            _hover={{ bg: "gray.700" }}
            cursor="pointer"
            onClick={() => {
              navigate(r.path);
              setQuery("");
            }}
          >
            <Badge mr={2} colorScheme="teal">
              {r.type}
            </Badge>
            <Text display="inline" fontSize="sm">
              {r.label}
            </Text>
          </Box>
        ))}
      </VStack>
    </Box>
  );
}
