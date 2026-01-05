import {
  Box, Heading, Button, VStack, Code
} from "@chakra-ui/react";

export default function DevTools() {
  return (
    <Box>
      <Heading size="md" mb={3}>Developer Tools</Heading>

      <VStack align="stretch" spacing={3}>
        <Button size="sm">Export Stubs (JSON)</Button>
        <Button size="sm">Import Stubs</Button>

        <Code p={2}>
          curl {import.meta.env.VITE_API_BASE_URL}/mock/&lt;workspaceId&gt;/path
        </Code>
      </VStack>
    </Box>
  );
}
