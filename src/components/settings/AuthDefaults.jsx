import {
  Box, Heading, Select, Input, VStack
} from "@chakra-ui/react";

export default function AuthDefaults() {
  return (
    <Box>
      <Heading size="md" mb={3}>Default Authentication</Heading>

      <VStack align="stretch" spacing={3}>
        <Select>
          <option value="">None</option>
          <option value="API_KEY">API Key</option>
          <option value="BEARER">Bearer Token</option>
          <option value="BASIC">Basic Auth</option>
        </Select>

        <Input placeholder="Default Header / Query Key" />
        <Input placeholder="Default Value" />

        <Input isReadOnly value="Applied to new stubs only" />
      </VStack>
    </Box>
  );
}
