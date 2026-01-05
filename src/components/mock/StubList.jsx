import {
  VStack,
  Box,
  Text,
  Badge,
  useColorModeValue
} from "@chakra-ui/react";
import { useMockServer } from "../../context/MockServerContext";

export default function StubList() {
  const { stubs, setActiveStub } = useMockServer();

  // 🎨 Theme-aware colors
  const cardBg = useColorModeValue("white", "gray.700");
  const hoverBg = useColorModeValue("gray.100", "gray.600");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const pathColor = useColorModeValue("gray.700", "gray.200");
  const metaColor = useColorModeValue("gray.500", "gray.400");

  return (
    <VStack align="stretch" spacing={3}>
      {stubs.map(stub => (
        <Box
          key={stub.id}
          p={3}
          rounded="lg"
          border="1px solid"
          borderColor={borderColor}
          bg={cardBg}
          cursor="pointer"
          transition="all 0.15s ease"
          _hover={{ bg: hoverBg }}
          onClick={() => setActiveStub(stub)}
        >
          <Badge
            colorScheme="teal"
            mb={1}
          >
            {stub.method}
          </Badge>

          <Text
            fontSize="sm"
            fontWeight="medium"
            color={pathColor}
            noOfLines={1}
          >
            {stub.path}
          </Text>

          <Text
            fontSize="xs"
            color={metaColor}
          >
            Priority: {stub.priority}
          </Text>
        </Box>
      ))}
    </VStack>
  );
}
