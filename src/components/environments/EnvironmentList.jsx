import {
  VStack,
  Box,
  Text,
  Button,
  Badge,
  useColorModeValue
} from "@chakra-ui/react";
import { useEnvironment } from "../../context/EnvironmentContext";

export default function EnvironmentList() {
  const {
    environments,
    activeEnvId,
    selectEnvironment,
    createEnvironment
  } = useEnvironment();

  // 🎨 Theme-aware colors
  const cardBg = useColorModeValue("white", "gray.700");
  const activeBg = useColorModeValue("teal.100", "teal.600");
  const hoverBg = useColorModeValue("gray.100", "gray.600");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const textColor = useColorModeValue("gray.800", "gray.100");

  return (
    <VStack align="stretch" spacing={3}>
      <Button
        size="sm"
        colorScheme="teal"
        onClick={() => createEnvironment("New Environment")}
      >
        + New Environment
      </Button>

      {environments.map(env => {
        const isActive = env.id === activeEnvId;

        return (
          <Box
            key={env.id}
            p={3}
            rounded="lg"
            border="1px solid"
            borderColor={borderColor}
            bg={isActive ? activeBg : cardBg}
            cursor="pointer"
            transition="all 0.15s ease"
            _hover={{
              bg: isActive ? activeBg : hoverBg
            }}
            onClick={() => selectEnvironment(env.id)}
          >
            <Text
              fontWeight="semibold"
              color={textColor}
              noOfLines={1}
            >
              {env.name}
            </Text>

            {isActive && (
              <Badge
                mt={1}
                colorScheme="green"
                variant="subtle"
              >
                Active
              </Badge>
            )}
          </Box>
        );
      })}
    </VStack>
  );
}
