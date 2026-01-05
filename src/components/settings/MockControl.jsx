import {
  Box, Heading, Switch, HStack, Text
} from "@chakra-ui/react";

export default function MockControl() {
  return (
    <Box>
      <Heading size="md" mb={3}>Mock Server Controls</Heading>

      <HStack justify="space-between" mb={2}>
        <Text>Enable Mock Server</Text>
        <Switch defaultChecked />
      </HStack>

      <HStack justify="space-between">
        <Text>Record Requests (Logs)</Text>
        <Switch defaultChecked />
      </HStack>
    </Box>
  );
}
