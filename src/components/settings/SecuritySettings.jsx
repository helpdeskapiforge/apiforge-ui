import {
  Box, Heading, Switch, HStack, Text
} from "@chakra-ui/react";

export default function SecuritySettings() {
  return (
    <Box>
      <Heading size="md" mb={3}>Security</Heading>

      <HStack justify="space-between">
        <Text>Mask sensitive headers in logs</Text>
        <Switch defaultChecked />
      </HStack>

      <HStack justify="space-between" mt={2}>
        <Text>Allow public mock access</Text>
        <Switch />
      </HStack>
    </Box>
  );
}
