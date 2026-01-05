import {
    HStack,
    Text,
    Spacer,
    IconButton,
    useColorMode,
    Avatar,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Button,
    Input,
    InputGroup,
    InputLeftElement,
    Box,
    VStack,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Divider,
    useColorModeValue,
    Badge
} from "@chakra-ui/react";

import {
    SunIcon,
    MoonIcon,
    SearchIcon,
    ChevronDownIcon,
    BellIcon
} from "@chakra-ui/icons";

import { useState } from "react";
import { useWorkspace } from "../context/WorkspaceContext";
import { useSearch } from "../context/SearchContext";
import SearchResults from "./SearchResults";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function Topbar() {
    const navigate = useNavigate();
    const { colorMode, toggleColorMode } = useColorMode();
    const { user, logout } = useAuth();


    const bg = useColorModeValue("white", "gray.900");
    const border = useColorModeValue("gray.200", "gray.700");
    const searchBg = useColorModeValue("gray.100", "gray.800");

    const { query, setQuery } = useSearch();

    const {
        workspaces,
        activeWorkspace,
        activeWorkspaceObject,
        switchWorkspace,
        createWorkspace
    } = useWorkspace();

    const { isOpen, onOpen, onClose } = useDisclosure();
    const [newWsName, setNewWsName] = useState("");

    const handleCreate = () => {
        if (!newWsName.trim()) return;
        createWorkspace(newWsName.trim());
        setNewWsName("");
        onClose();
    };

    const handleLogout = () => {
        localStorage.clear(); // token, user, workspace – everything
        navigate("/login");
    };

    return (
        <>
            {/* ================= TOPBAR ================= */}
            <Box
                w="100%"
                px={6}
                h="68px"
                borderBottom="1px solid"
                borderColor={border}
                bg={bg}
                position="sticky"
                top={0}
                zIndex={10}
            >
                <HStack h="100%" spacing={6}>

                    {/* ================= BRAND ================= */}
                    <HStack spacing={3}>
                        {/* <Badge
              colorScheme="teal"
              variant="solid"
              fontSize="0.8em"
              px={2}
              py={1}
              rounded="md"
            >
              API
            </Badge> */}

                        <Text fontSize="2xl" fontWeight="extrabold" letterSpacing="tight">
                            API<span style={{ color: "#4FD1C5" }}>Forge</span>
                        </Text>
                    </HStack>

                    {/* ================= WORKSPACE ================= */}
                    <Menu>
                        <MenuButton
                            as={Button}
                            size="sm"
                            rightIcon={<ChevronDownIcon />}
                            variant="outline"
                        >
                            {activeWorkspaceObject?.name || "Workspace"}
                        </MenuButton>

                        <MenuList>
                            {workspaces.map(ws => (
                                <MenuItem
                                    key={ws.id}
                                    fontWeight={ws.id === activeWorkspace ? "bold" : "normal"}
                                    onClick={() => ws.id !== activeWorkspace && switchWorkspace(ws.id)}
                                >
                                    {ws.name}
                                </MenuItem>
                            ))}

                            <Divider my={1} />

                            <MenuItem color="teal.400" onClick={onOpen}>
                                + Create Workspace
                            </MenuItem>
                        </MenuList>
                    </Menu>

                    {/* ================= SEARCH (HERO) ================= */}
                    <Box flex="1" display="flex" justifyContent="center">
                        <Box position="relative" w="100%" maxW="560px">
                            <InputGroup>
                                <InputLeftElement pointerEvents="none">
                                    <SearchIcon color="gray.400" />
                                </InputLeftElement>

                                <Input
                                    placeholder={`Search requests, stubs, logs…`}
                                    rounded="full"
                                    bg={searchBg}
                                    h="40px"
                                    fontSize="sm"
                                    _focus={{
                                        bg: useColorModeValue("white", "gray.700"),
                                        boxShadow: "0 0 0 1px #4FD1C5"
                                    }}
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                />
                            </InputGroup>

                            {query && <SearchResults />}
                        </Box>
                    </Box>

                    {/* ================= ACTIONS ================= */}
                    <HStack spacing={2}>
                        <IconButton
                            icon={<BellIcon />}
                            variant="ghost"
                            aria-label="Notifications"
                        />

                        <IconButton
                            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
                            onClick={toggleColorMode}
                            variant="ghost"
                            aria-label="Toggle Theme"
                        />

                        {/* ================= PROFILE ================= */}
                        <Menu>
  {/* MENU BUTTON */}
  <MenuButton
    as={Button}
    variant="ghost"
    px={2}
    py={1}
    rounded="full"
  >
    <HStack spacing={2}>
      <Avatar
        size="sm"
        name={user?.userName}
      />
      <Text fontSize="sm" fontWeight="medium">
        {user?.userName}
      </Text>
    </HStack>
  </MenuButton>

  {/* MENU CONTENT */}
  <MenuList>
    {/* USER INFO */}
    <Box px={3} py={2}>
      <Text fontWeight="bold">{user?.userName}</Text>
      <Text fontSize="sm" color="gray.500">
        {user?.email}
      </Text>
    </Box>

    <Divider />

    <MenuItem onClick={() => navigate("/profile")}>
      Profile
    </MenuItem>

    <MenuItem onClick={() => navigate("/settings")}>
      Settings
    </MenuItem>

    <Divider />

    <MenuItem color="red.400" onClick={handleLogout}>
      Logout
    </MenuItem>
  </MenuList>
</Menu>

                    </HStack>
                </HStack>
            </Box>

            {/* ================= CREATE WORKSPACE MODAL ================= */}
            <Modal isOpen={isOpen} onClose={onClose} isCentered>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Create Workspace</ModalHeader>

                    <ModalBody>
                        <VStack align="stretch">
                            <Input
                                placeholder="Workspace Name"
                                value={newWsName}
                                onChange={e => setNewWsName(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && handleCreate()}
                                autoFocus
                            />
                        </VStack>
                    </ModalBody>

                    <ModalFooter>
                        <Button mr={3} onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            colorScheme="teal"
                            onClick={handleCreate}
                            isDisabled={!newWsName.trim()}
                        >
                            Create
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </>
    );
}
