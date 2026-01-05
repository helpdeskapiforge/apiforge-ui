import {
  Box, Heading, Button, Text, VStack
} from "@chakra-ui/react";

export default function DangerZone() {
  return (
    <Box border="1px solid" borderColor="red.500" p={4} rounded="md">
      <Heading size="md" color="red.400" mb={2}>
        Danger Zone
      </Heading>

      <VStack align="stretch" spacing={3}>
        <Text fontSize="sm" color="gray.400">
          These actions are irreversible
        </Text>

        <Button colorScheme="red" variant="outline">
          Clear All Logs
        </Button>

        <Button colorScheme="red">
          Delete Workspace (Phase-2)
        </Button>
      </VStack>
    </Box>
  );
}
