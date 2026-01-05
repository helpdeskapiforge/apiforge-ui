import {
  Box, Heading, Switch, HStack, Text, VStack
} from "@chakra-ui/react";
import { useState } from "react";

export default function MockSettings() {
  const [delay, setDelay] = useState(false);
  const [strict, setStrict] = useState(false);

  return (
    <Box>
      <Heading size="md" mb={3}>Mock Server</Heading>

      <VStack align="stretch" spacing={3}>
        <HStack justify="space-between">
          <Text>Enable global response delay</Text>
          <Switch isChecked={delay} onChange={e => setDelay(e.target.checked)} />
        </HStack>

        <HStack justify="space-between">
          <Text>Strict header matching</Text>
          <Switch isChecked={strict} onChange={e => setStrict(e.target.checked)} />
        </HStack>

        <Text fontSize="sm" color="gray.400">
          (These settings will apply to all stubs)
        </Text>
      </VStack>
    </Box>
  );
}
