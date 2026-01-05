import {
  Box, Heading, Input, Button, VStack, Text
} from "@chakra-ui/react";
import { useWorkspace } from "../../context/WorkspaceContext";

export default function WorkspaceSettings() {
  const { activeWorkspaceObject } = useWorkspace();

  return (
    <Box>
      <Heading size="md" mb={3}>Workspace</Heading>

      <VStack align="stretch" spacing={3}>
        <Input value={activeWorkspaceObject?.name || ""} isReadOnly />
        <Text fontSize="sm" color="gray.400">
          Workspace ID: {activeWorkspaceObject?.id}
        </Text>

        <Button size="sm" isDisabled>
          Rename Workspace (Phase-2)
        </Button>
      </VStack>
    </Box>
  );
}
