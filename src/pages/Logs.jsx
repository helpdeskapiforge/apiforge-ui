import { Box, Heading, VStack, Spinner, Text } from "@chakra-ui/react";
import { LogsProvider, useLogs } from "../context/LogsContext";
import LogRow from "../components/logs/LogRow";

function Inner() {
  const { logs, loading } = useLogs();

  if (loading) return <Spinner />;

  return (
    <Box>
      <Heading size="md" mb={4}>Request Logs</Heading>

      {logs.length === 0 && (
        <Text color="gray.400">No logs yet</Text>
      )}

      <VStack spacing={2} align="stretch">
        {logs.map(log => (
          <LogRow key={log.id} log={log} />
        ))}
      </VStack>
    </Box>
  );
}

export default function Logs() {
  return (
    <LogsProvider>
      <Inner />
    </LogsProvider>
  );
}
