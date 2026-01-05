import { HStack, Box } from "@chakra-ui/react";
import { EnvironmentProvider } from "../context/EnvironmentContext";
import EnvironmentList from "../components/environments/EnvironmentList";
import EnvironmentEditor from "../components/environments/EnvironmentEditor";

export default function Environments() {
  return (
    <EnvironmentProvider>
      <HStack spacing={6} align="start">
        <Box w="300px">
          <EnvironmentList />
        </Box>
        <Box flex="1">
          <EnvironmentEditor />
        </Box>
      </HStack>
    </EnvironmentProvider>
  );
}
