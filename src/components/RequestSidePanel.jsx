import {
  Box,
  VStack,
  Text,
  Button,
  Tabs,
  Tab,
  TabList,
  TabPanels,
  TabPanel,
  useColorMode,
  Input,
  HStack,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
  Icon,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Badge
} from "@chakra-ui/react";

import {
  ChevronDownIcon,
  ChevronRightIcon,
  AddIcon
} from "@chakra-ui/icons";

import { FaFolder, FaRegFolder } from "react-icons/fa";
import { useState } from "react";
import { useCollections } from "../context/CollectionsContext";

export default function RequestSidePanel() {
  const { colorMode } = useColorMode();

  const {
    collections,
    createCollection,
    deleteCollection,
    addFolderToCollection,
    addSubFolder,
    addRequestToFolder,
    deleteFolder,
    deleteRequest,
    renameCollection,
    renameFolder,
    renameRequest,
    selectRequest
  } = useCollections();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [newName, setNewName] = useState("");
  const [openFolders, setOpenFolders] = useState({});

  const toggleFolder = (id) => {
    setOpenFolders(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    createCollection(newName.trim());
    setNewName("");
    onClose();
  };

  const methodColor = (m) => {
    switch (m) {
      case "GET": return "green";
      case "POST": return "orange";
      case "PUT": return "blue";
      case "PATCH": return "purple";
      case "DELETE": return "red";
      default: return "gray";
    }
  };

  return (
    <>
      <Box
        w="300px"
        h="100%"
        borderRight="1px solid"
        borderColor={colorMode === "light" ? "gray.300" : "gray.700"}
        bg={colorMode === "light" ? "white" : "gray.800"}
        p={3}
        overflowY="auto"
      >
        <Tabs colorScheme="teal" isFitted>
          <TabList>
            <Tab>Collections</Tab>
            <Tab>History</Tab>
          </TabList>

          <TabPanels>
            {/* ================= COLLECTIONS ================= */}
            <TabPanel px={0}>
              <Button size="sm" colorScheme="teal" onClick={onOpen}>
                + New Collection
              </Button>

              <VStack align="stretch" spacing={2} mt={4}>
                {collections.length === 0 && (
                  <Text fontSize="sm" color="gray.400">
                    No collections yet. Create one to start.
                  </Text>
                )}

                {Array.isArray(collections) && collections.map(col => (
                  <Box key={col.id}>
                    {/* ---------- COLLECTION HEADER ---------- */}
                    <HStack
                      p={2}
                      rounded="md"
                      justify="space-between"
                      bg={colorMode === "light" ? "gray.100" : "gray.700"}
                      _hover={{
                        bg: colorMode === "light" ? "gray.200" : "gray.600"
                      }}
                    >
                      <HStack spacing={2}>
                        <Icon as={FaFolder} />
                        <Text fontWeight="bold" noOfLines={1}>
                          {col.name}
                        </Text>
                      </HStack>

                      <HStack spacing={2}>
                        <Icon
                          as={AddIcon}
                          boxSize={3}
                          cursor="pointer"
                          title="Add folder"
                          onClick={(e) => {
                            e.stopPropagation();
                            addFolderToCollection(col.id);
                          }}
                        />

                        <Menu>
                          <MenuButton
                            onClick={e => e.stopPropagation()}
                          >
                            ⋯
                          </MenuButton>
                          <MenuList>
                            <MenuItem onClick={() => addFolderToCollection(col.id)}>
                              Add Folder
                            </MenuItem>
                            <MenuItem
                              onClick={() => {
                                const name = prompt("Rename collection", col.name);
                                if (name) renameCollection(col.id, name);
                              }}
                            >
                              Rename
                            </MenuItem>
                            <MenuItem
                              color="red.400"
                              onClick={() => deleteCollection(col.id)}
                            >
                              Delete
                            </MenuItem>
                          </MenuList>
                        </Menu>
                      </HStack>
                    </HStack>

                    {/* ---------- FOLDERS ---------- */}
                    <VStack align="stretch" ml={4} mt={2} spacing={1}>
                      {(col.folders || []).map(folder => (
                        <Box key={folder.id}>
                          {/* Folder row */}
                          <HStack
                            p={2}
                            rounded="md"
                            justify="space-between"
                            cursor="pointer"
                            _hover={{
                              bg: colorMode === "light" ? "gray.200" : "gray.600"
                            }}
                            onClick={() => toggleFolder(folder.id)}
                          >
                            <HStack spacing={2}>
                              <Icon
                                as={openFolders[folder.id]
                                  ? ChevronDownIcon
                                  : ChevronRightIcon}
                              />
                              <Icon
                                as={openFolders[folder.id]
                                  ? FaFolder
                                  : FaRegFolder}
                              />
                              <Text noOfLines={1}>
                                {folder.name}
                              </Text>
                            </HStack>

                            <Menu>
                              <MenuButton
                                onClick={e => e.stopPropagation()}
                              >
                                ⋯
                              </MenuButton>
                              <MenuList>
                                <MenuItem
                                  onClick={() =>
                                    addRequestToFolder(col.id, folder.id, {
                                      name: "New Request",
                                      method: "GET",
                                      url: "",
                                      params: [{ key: "", value: "" }],
                                      headers: [{ key: "", value: "" }],
                                      body: ""
                                    })
                                  }
                                >
                                  Add Request
                                </MenuItem>
                                <MenuItem
                                  onClick={() => {
                                    const name = prompt("Rename folder", folder.name);
                                    if (name) renameFolder(col.id, folder.id, name);
                                  }}
                                >
                                  Rename
                                </MenuItem>
                                <MenuItem
                                  color="red.400"
                                  onClick={() => deleteFolder(col.id, folder.id)}
                                >
                                  Delete
                                </MenuItem>
                              </MenuList>
                            </Menu>
                          </HStack>

                          {/* ---------- REQUESTS ---------- */}
                          {openFolders[folder.id] && (
                            <VStack align="stretch" ml={8} mt={1} spacing={1}>
                              {(folder.requests || []).map(req => (
                                <HStack
                                  key={req.id}
                                  p={2}
                                  rounded="md"
                                  justify="space-between"
                                  cursor="pointer"
                                  _hover={{
                                    bg: colorMode === "light"
                                      ? "teal.50"
                                      : "gray.700"
                                  }}
                                  onClick={() => selectRequest(req)}
                                >
                                  <HStack spacing={2}>
                                    <Badge
                                      minW="50px"
                                      textAlign="center"
                                      colorScheme={methodColor(req.method)}
                                    >
                                      {req.method}
                                    </Badge>
                                    <Text fontSize="sm" noOfLines={1}>
                                      {req.name || req.url || "Untitled Request"}
                                    </Text>
                                  </HStack>

                                  <Menu>
                                    <MenuButton
                                      onClick={e => e.stopPropagation()}
                                    >
                                      ⋯
                                    </MenuButton>
                                    <MenuList>
                                      <MenuItem
                                        onClick={() => {
                                          const name = prompt(
                                            "Rename request",
                                            req.name || ""
                                          );
                                          if (name)
                                            renameRequest(
                                              col.id,
                                              folder.id,
                                              req.id,
                                              name
                                            );
                                        }}
                                      >
                                        Rename
                                      </MenuItem>
                                      <MenuItem
                                        color="red.400"
                                        onClick={() =>
                                          deleteRequest(
                                            col.id,
                                            folder.id,
                                            req.id
                                          )
                                        }
                                      >
                                        Delete
                                      </MenuItem>
                                    </MenuList>
                                  </Menu>
                                </HStack>
                              ))}
                            </VStack>
                          )}
                        </Box>
                      ))}
                    </VStack>
                  </Box>
                ))}
              </VStack>
            </TabPanel>

            {/* ================= HISTORY ================= */}
            <TabPanel>
              <Text fontSize="sm" color="gray.400">
                History is already tracked. UI enhancements coming next.
              </Text>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>

      {/* ================= CREATE COLLECTION MODAL ================= */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create Collection</ModalHeader>
          <ModalBody>
            <Input
              placeholder="Collection Name"
              value={newName}
              onChange={e => setNewName(e.target.value)}
            />
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Cancel</Button>
            <Button ml={3} colorScheme="teal" onClick={handleCreate}>
              Create
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
