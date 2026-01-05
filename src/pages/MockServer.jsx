import { HStack, Box, Button } from "@chakra-ui/react";
import { MockServerProvider } from "../context/MockServerContext";
import StubList from "../components/mock/StubList";
import StubEditor from "../components/mock/StubEditor";
import { emptyStub } from "../components/mock/stubDefaults";
import { useMockServer } from "../context/MockServerContext";

function Inner() {
  const { setActiveStub } = useMockServer();

  return (
    <HStack spacing={4} align="start">
      <Box w="300px">
        <Button
          size="sm"
          colorScheme="teal"
          mb={3}
          onClick={() => setActiveStub({ ...emptyStub })}
        >
          + New Stub
        </Button>
        <StubList />
      </Box>

      <Box flex="1">
        <StubEditor />
      </Box>
    </HStack>
  );
}

export default function MockServer() {
  return (
    <MockServerProvider>
      <Inner />
    </MockServerProvider>
  );
}
