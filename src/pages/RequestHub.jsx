import {
  Box,
  HStack,
  VStack,
  Select,
  Input,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Textarea,
  Text,
  useColorMode,
  Code,
  Divider,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter
} from "@chakra-ui/react";

import { useState, useEffect } from "react";
import axios from "axios";
import { useCollections } from "../context/CollectionsContext";

export default function RequestHub() {
  const { colorMode } = useColorMode();

  const {
    logHistory,
    collections,
    saveRequestToFolder,
    selectedRequest
  } = useCollections();

  // ================= REQUEST STATE =================
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [params, setParams] = useState([{ key: "", value: "" }]);
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [body, setBody] = useState("");

  // ================= RESPONSE STATE =================
  const [response, setResponse] = useState(null);
  const [meta, setMeta] = useState(null);

  // ================= SAVE MODAL =================
  const [saveOpen, setSaveOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("");

  // ================= HELPERS =================
  const addRow = (setter, state) =>
    setter([...state, { key: "", value: "" }]);

  const updateRow = (setter, state, index, field, value) => {
    const copy = [...state];
    copy[index][field] = value;
    setter(copy);
  };

  // ================= AUTH =================
  const [authType, setAuthType] = useState("none");

  const [apiKey, setApiKey] = useState({
    key: "",
    value: "",
    addTo: "header"
  });

  const [bearerToken, setBearerToken] = useState("");

  const [basicAuth, setBasicAuth] = useState({
    username: "",
    password: ""
  });

  // ================= SEND REQUEST =================
  const sendRequest = async () => {
    if (!url.trim()) {
      alert("Please enter a request URL");
      return;
    }

    try {
      const start = performance.now();

      let config = {
        method,
        url,
        headers: {},
        params: {}
      };

      // ---------- AUTH ----------
      if (authType === "apikey" && apiKey.key) {
        if (apiKey.addTo === "header") {
          config.headers[apiKey.key] = apiKey.value;
        } else {
          config.params[apiKey.key] = apiKey.value;
        }
      }

      if (authType === "bearer" && bearerToken) {
        config.headers.Authorization = `Bearer ${bearerToken}`;
      }

      if (authType === "basic") {
        config.auth = {
          username: basicAuth.username,
          password: basicAuth.password
        };
      }

      // ---------- HEADERS & PARAMS ----------
      headers.forEach(h => {
        if (h.key) config.headers[h.key] = h.value;
      });

      params.forEach(p => {
        if (p.key) config.params[p.key] = p.value;
      });

      // ---------- BODY ----------
      if (method !== "GET" && body.trim()) {
        try {
          config.data = JSON.parse(body);
        } catch {
          config.data = body;
        }
      }

      const res = await axios(config);
      const end = performance.now();

      const metaData = {
        status: res.status,
        time: `${(end - start).toFixed(2)} ms`,
        size: JSON.stringify(res.data).length + " bytes",
        headers: res.headers
      };

      setMeta(metaData);
      setResponse(res.data);

      logHistory?.({
        method,
        url,
        status: res.status,
        time: metaData.time
      });

    } catch (err) {
      setMeta({
        status: err.response?.status || "FAILED",
        time: "-",
        size: "-",
        headers: err.response?.headers || {}
      });

      setResponse(err.response?.data || "Network Error");

      logHistory?.({
        method,
        url,
        status: "FAILED",
        time: "-"
      });
    }
  };

  // ================= LOAD FROM COLLECTION =================
  useEffect(() => {
    if (!selectedRequest) return;

    setMethod(selectedRequest.method || "GET");
    setUrl(selectedRequest.url || "");

    setParams(
      Array.isArray(selectedRequest.params)
        ? selectedRequest.params
        : [{ key: "", value: "" }]
    );

    setHeaders(
      Array.isArray(selectedRequest.headers)
        ? selectedRequest.headers
        : [{ key: "", value: "" }]
    );

    setBody(selectedRequest.body || "");
  }, [selectedRequest]);

  // ================= RENDER =================
  return (
    <Box w="100%" h="100%">
      {/* ================= REQUEST BAR ================= */}
      <Box
        p={4}
        rounded="lg"
        borderWidth="1px"
        bg={colorMode === "light" ? "white" : "gray.800"}
        mb={4}
      >
        <HStack spacing={3}>
          <Select
            w="130px"
            value={method}
            onChange={e => setMethod(e.target.value)}
            fontWeight="bold"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>PATCH</option>
            <option>DELETE</option>
          </Select>

          <Input
            placeholder="https://api.your-endpoint.com"
            value={url}
            onChange={e => setUrl(e.target.value)}
          />

          <Button colorScheme="teal" px={8} onClick={sendRequest}>
            Send
          </Button>

          <Button
            variant="outline"
            colorScheme="teal"
            onClick={() => setSaveOpen(true)}
          >
            Save
          </Button>
        </HStack>
      </Box>

      {/* ================= GRID ================= */}
      <Box display="grid" gridTemplateColumns="1.1fr 1fr" gap={4}>
        {/* ================= LEFT ================= */}
        <Box p={4} rounded="lg" borderWidth="1px"
          bg={colorMode === "light" ? "white" : "gray.800"}
        >
          <Tabs colorScheme="teal">
            <TabList>
              <Tab>Params</Tab>
              <Tab>Headers</Tab>
              <Tab>Auth</Tab>
              <Tab>Body</Tab>
            </TabList>

            <Divider my={2} />

            <TabPanels>
              {/* Params */}
              <TabPanel>
                <Table size="sm">
                  <Thead>
                    <Tr><Th>Key</Th><Th>Value</Th></Tr>
                  </Thead>
                  <Tbody>
                    {params.map((p, i) => (
                      <Tr key={i}>
                        <Td>
                          <Input
                            value={p.key}
                            onChange={e =>
                              updateRow(setParams, params, i, "key", e.target.value)
                            }
                          />
                        </Td>
                        <Td>
                          <Input
                            value={p.value}
                            onChange={e =>
                              updateRow(setParams, params, i, "value", e.target.value)
                            }
                          />
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
                <Button mt={3} onClick={() => addRow(setParams, params)}>
                  + Add Param
                </Button>
              </TabPanel>

              {/* Headers */}
              <TabPanel>
                <Table size="sm">
                  <Thead>
                    <Tr><Th>Key</Th><Th>Value</Th></Tr>
                  </Thead>
                  <Tbody>
                    {headers.map((h, i) => (
                      <Tr key={i}>
                        <Td>
                          <Input
                            value={h.key}
                            onChange={e =>
                              updateRow(setHeaders, headers, i, "key", e.target.value)
                            }
                          />
                        </Td>
                        <Td>
                          <Input
                            value={h.value}
                            onChange={e =>
                              updateRow(setHeaders, headers, i, "value", e.target.value)
                            }
                          />
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
                <Button mt={3} onClick={() => addRow(setHeaders, headers)}>
                  + Add Header
                </Button>
              </TabPanel>

              {/* Auth */}
              <TabPanel>
                <VStack align="stretch" spacing={4}>
                  <Select
                    value={authType}
                    onChange={e => setAuthType(e.target.value)}
                  >
                    <option value="none">No Auth</option>
                    <option value="apikey">API Key</option>
                    <option value="bearer">Bearer Token</option>
                    <option value="basic">Basic Auth</option>
                  </Select>

                  {authType === "apikey" && (
                    <HStack>
                      <Input
                        placeholder="Key"
                        value={apiKey.key}
                        onChange={e =>
                          setApiKey({ ...apiKey, key: e.target.value })
                        }
                      />
                      <Input
                        placeholder="Value"
                        value={apiKey.value}
                        onChange={e =>
                          setApiKey({ ...apiKey, value: e.target.value })
                        }
                      />
                      <Select
                        w="150px"
                        value={apiKey.addTo}
                        onChange={e =>
                          setApiKey({ ...apiKey, addTo: e.target.value })
                        }
                      >
                        <option value="header">Header</option>
                        <option value="query">Query Params</option>
                      </Select>
                    </HStack>
                  )}

                  {authType === "bearer" && (
                    <Input
                      placeholder="Bearer Token"
                      value={bearerToken}
                      onChange={e => setBearerToken(e.target.value)}
                    />
                  )}

                  {authType === "basic" && (
                    <HStack>
                      <Input
                        placeholder="Username"
                        value={basicAuth.username}
                        onChange={e =>
                          setBasicAuth({ ...basicAuth, username: e.target.value })
                        }
                      />
                      <Input
                        type="password"
                        placeholder="Password"
                        value={basicAuth.password}
                        onChange={e =>
                          setBasicAuth({ ...basicAuth, password: e.target.value })
                        }
                      />
                    </HStack>
                  )}
                </VStack>
              </TabPanel>

              {/* Body */}
              <TabPanel>
                <Textarea
                  minH="220px"
                  placeholder="Enter JSON / XML / Text"
                  value={body}
                  onChange={e => setBody(e.target.value)}
                />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>

        {/* ================= RIGHT ================= */}
        <Box p={4} rounded="lg" borderWidth="1px"
          bg={colorMode === "light" ? "white" : "gray.800"}
        >
          <HStack justify="space-between">
            <Text fontSize="lg" fontWeight="bold">Response</Text>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                navigator.clipboard.writeText(
                  JSON.stringify(response, null, 2)
                )
              }
              isDisabled={!response}
            >
              Copy
            </Button>
          </HStack>

          {meta && (
            <HStack spacing={6} mt={2}>
              <Text>Status: <b>{meta.status}</b></Text>
              <Text>Time: <b>{meta.time}</b></Text>
              <Text>Size: <b>{meta.size}</b></Text>
            </HStack>
          )}

          <Tabs mt={4} colorScheme="teal">
            <TabList>
              <Tab>Pretty</Tab>
              <Tab>Raw</Tab>
              <Tab>Headers</Tab>
            </TabList>

            <TabPanels>
             <TabPanel>
  <Box p={3} bg={colorMode === "light" ? "gray.100" : "gray.900"}>
    {response ? (
      <Code whiteSpace="pre-wrap">
        {(() => {
          try {
            // if response is JSON string → parse & pretty
            if (typeof response === "string") {
              return JSON.stringify(JSON.parse(response), null, 2);
            }

            // if response is already object → pretty directly
            return JSON.stringify(response, null, 2);
          } catch {
            // fallback → show as-is
            return response;
          }
        })()}
      </Code>
    ) : (
      <Text>No response yet</Text>
    )}
  </Box>
</TabPanel>


              <TabPanel>
                <Box p={3} bg={colorMode === "light" ? "gray.100" : "gray.900"}>
                  <Code whiteSpace="pre-wrap">
                    {response ? JSON.stringify(response) : "No response yet"}
                  </Code>
                </Box>
              </TabPanel>

              <TabPanel>
                <Box p={3} bg={colorMode === "light" ? "gray.100" : "gray.900"}>
                  <Code whiteSpace="pre-wrap">
                    {meta ? JSON.stringify(meta.headers, null, 2) : "No headers"}
                  </Code>
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Box>

      {/* ================= SAVE MODAL ================= */}
      <Modal isOpen={saveOpen} onClose={() => setSaveOpen(false)}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Save Request</ModalHeader>
          <ModalBody>
            <VStack spacing={3}>
              <Select
                placeholder="Select Collection"
                value={selectedCollection}
                onChange={e => {
                  setSelectedCollection(e.target.value);
                  setSelectedFolder("");
                }}
              >
                {Array.isArray(collections) && collections.length > 0 ? collections.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                )) : (
  <Text fontSize="sm" color="gray.500" px={2}>
    No collections yet
  </Text>)}
              </Select>

              {selectedCollection && (
                <Select
                  placeholder="Select Folder"
                  value={selectedFolder}
                  onChange={e => setSelectedFolder(e.target.value)}
                >
                  {collections
                    .find(c => c.id === selectedCollection)
                    ?.folders.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                </Select>
              )}
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={() => setSaveOpen(false)}>Cancel</Button>
            <Button
              colorScheme="teal"
              isDisabled={!selectedCollection || !selectedFolder}
              onClick={() => {
                saveRequestToFolder(
                  selectedCollection,
                  selectedFolder,
                  {
                    name: url || "New Request",
                    method,
                    url,
                    params,
                    headers,
                    body
                  }
                );
                setSaveOpen(false);
              }}
            >
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
