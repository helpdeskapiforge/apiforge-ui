import {
  Box, Heading, Switch, HStack, Text, VStack
} from "@chakra-ui/react";

export default function LogsSettings() {
  return (
    <Box>
      <Heading size="md" mb={3}>Logs & History</Heading>

      <VStack align="stretch" spacing={3}>
        <HStack justify="space-between">
          <Text>Enable request logging</Text>
          <Switch defaultChecked />
        </HStack>

        <HStack justify="space-between">
          <Text>Store request body</Text>
          <Switch defaultChecked />
        </HStack>

        <Text fontSize="sm" color="gray.400">
          Logs are stored per workspace
        </Text>
      </VStack>
    </Box>
  );
}
