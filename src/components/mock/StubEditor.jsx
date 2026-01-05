import {
  Box,
  Input,
  Select,
  Textarea,
  Button,
  VStack,
  HStack,
  Text,
  Switch,
  Divider,
  useColorModeValue,
  IconButton,
  useToast,
  FormControl,
  FormLabel
} from "@chakra-ui/react";
import { CopyIcon } from "@chakra-ui/icons";
import { useState, useEffect } from "react";
import { useMockServer } from "../../context/MockServerContext";
import { emptyStub } from "./stubDefaults";

export default function StubEditor() {
  const { activeStub, createStub, deleteStub } = useMockServer();
  const [stub, setStub] = useState(emptyStub);
  const [bodyJsonText, setBodyJsonText] = useState("");
  const toast = useToast();

  const cardBg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const labelColor = useColorModeValue("gray.600", "gray.400");

const testUrl = `${import.meta.env.VITE_API_BASE_URL}/mock/${stub.workspaceId || "{workspaceId}"}${stub.path}`;

  useEffect(() => {
    if (activeStub) {
      setStub(activeStub);
      setBodyJsonText(
        activeStub.bodyJson
          ? JSON.stringify(activeStub.bodyJson, null, 2)
          : ""
      );
    }
  }, [activeStub]);

  const copyUrl = () => {
    navigator.clipboard.writeText(testUrl);
    toast({
      title: "Copied",
      description: "Mock endpoint copied to clipboard",
      status: "success",
      duration: 1500,
      isClosable: true
    });
  };

  if (!stub) return <Text>Select a stub</Text>;

  return (
    <VStack align="stretch" spacing={6}>

      {/* ================= ENDPOINT PREVIEW ================= */}
      <Box
        p={4}
        rounded="lg"
        border="1px solid"
        borderColor={borderColor}
        bg={cardBg}
      >
        <FormLabel fontSize="xs" color={labelColor}>
          Mock Endpoint
        </FormLabel>

        <HStack justify="space-between">
          <Text
            fontFamily="mono"
            fontSize="sm"
            fontWeight="medium"
            noOfLines={1}
          >
            {testUrl}
          </Text>

          <IconButton
            size="sm"
            icon={<CopyIcon />}
            onClick={copyUrl}
            aria-label="Copy endpoint"
          />
        </HStack>
      </Box>

      {/* ================= PAGE HEADER ================= */}
      <Box>
        <Text fontSize="xl" fontWeight="bold">
          Stub Configuration
        </Text>
        <Text fontSize="sm" color={labelColor}>
          Configure request matching rules and mock responses
        </Text>
      </Box>

      {/* ================= BASIC DETAILS ================= */}
      <Box p={4} rounded="lg" border="1px solid" borderColor={borderColor} bg={cardBg}>
        <Text fontWeight="semibold" mb={4}>Basic Details</Text>

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel fontSize="sm">Stub Name</FormLabel>
            <Input
              placeholder="e.g. Login Success Mock"
              value={stub.name}
              onChange={e => setStub({ ...stub, name: e.target.value })}
            />
          </FormControl>

          <HStack>
            <FormControl>
              <FormLabel fontSize="sm">HTTP Method</FormLabel>
              <Select
                value={stub.method}
                onChange={e => setStub({ ...stub, method: e.target.value })}
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>PATCH</option>
                <option>DELETE</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Request Path</FormLabel>
              <Input
                placeholder="/api/login"
                value={stub.path}
                onChange={e => setStub({ ...stub, path: e.target.value })}
              />
            </FormControl>
          </HStack>

          <HStack>
            <FormControl>
              <FormLabel fontSize="sm">Priority</FormLabel>
              <Input
                type="number"
                value={stub.priority}
                onChange={e => setStub({ ...stub, priority: +e.target.value })}
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Response Delay (ms)</FormLabel>
              <Input
                type="number"
                value={stub.delayMs}
                onChange={e => setStub({ ...stub, delayMs: +e.target.value })}
              />
            </FormControl>
          </HStack>
        </VStack>
      </Box>

      {/* ================= REQUEST MATCHING ================= */}
      <Box p={4} rounded="lg" border="1px solid" borderColor={borderColor} bg={cardBg}>
        <Text fontWeight="semibold" mb={4}>Request Matching</Text>

        <FormControl>
          <FormLabel fontSize="sm">Body Contains</FormLabel>
          <Textarea
            placeholder="Match if request body contains this text"
            value={stub.bodyContains || ""}
            onChange={e => setStub({ ...stub, bodyContains: e.target.value })}
          />
        </FormControl>

        <FormControl mt={4}>
          <FormLabel fontSize="sm">Body JSON Match</FormLabel>
          <Textarea
            fontFamily="mono"
            placeholder={`{\n  "email": "test@test.com"\n}`}
            value={bodyJsonText}
            onChange={e => {
              const text = e.target.value;
              setBodyJsonText(text);
              try {
                setStub({
                  ...stub,
                  bodyJson: text.trim() ? JSON.parse(text) : null
                });
              } catch {}
            }}
          />
          <Text fontSize="xs" color={labelColor}>
            Partial JSON structure match
          </Text>
        </FormControl>
      </Box>

      {/* ================= AUTHENTICATION ================= */}
      <Box p={4} rounded="lg" border="1px solid" borderColor={borderColor} bg={cardBg}>
        <HStack justify="space-between" mb={4}>
          <Text fontWeight="semibold">Authentication</Text>
          <HStack>
            <Switch
              isChecked={stub.authEnabled}
              onChange={e => setStub({ ...stub, authEnabled: e.target.checked })}
            />
            <Text fontSize="sm">Enabled</Text>
          </HStack>
        </HStack>

        {stub.authEnabled && (
          <HStack>
            <FormControl>
              <FormLabel fontSize="sm">Auth Type</FormLabel>
              <Select
                value={stub.authType}
                onChange={e => setStub({ ...stub, authType: e.target.value })}
              >
                <option value="API_KEY">API Key</option>
                <option value="BEARER">Bearer</option>
                <option value="BASIC">Basic</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Key / Header</FormLabel>
              <Input
                placeholder="x-api-key / Authorization"
                value={stub.authKey}
                onChange={e => setStub({ ...stub, authKey: e.target.value })}
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Expected Value</FormLabel>
              <Input
                placeholder="secret-value"
                value={stub.authValue}
                onChange={e => setStub({ ...stub, authValue: e.target.value })}
              />
            </FormControl>
          </HStack>
        )}
      </Box>

      {/* ================= RESPONSE ================= */}
      <Box p={4} rounded="lg" border="1px solid" borderColor={borderColor} bg={cardBg}>
        <Text fontWeight="semibold" mb={4}>Mock Response</Text>

        <FormControl>
          <FormLabel fontSize="sm">Response Body</FormLabel>
          <Textarea
            fontFamily="mono"
            placeholder='{ "message": "Mock Works" }'
            value={stub.responseBody}
            onChange={e => setStub({ ...stub, responseBody: e.target.value })}
          />
        </FormControl>

        <FormControl mt={4}>
          <FormLabel fontSize="sm">HTTP Status Code</FormLabel>
          <Input
            type="number"
            value={stub.responseStatus}
            onChange={e =>
              setStub({ ...stub, responseStatus: +e.target.value })
            }
          />
        </FormControl>
      </Box>

      {/* ================= ACTIONS ================= */}
      <HStack justify="space-between">
        <Button colorScheme="teal" onClick={() => createStub(stub)}>
          Save Stub
        </Button>

        {stub.id && (
          <Button
            colorScheme="red"
            variant="outline"
            onClick={() => deleteStub(stub.id)}
          >
            Delete Stub
          </Button>
        )}
      </HStack>
    </VStack>
  );
}
