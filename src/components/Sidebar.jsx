import {
  VStack,
  Text,
  Box,
  useColorMode,
  Icon,
  Tooltip
} from "@chakra-ui/react";

import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

import {
  AtSignIcon,
  SettingsIcon,
  TimeIcon,
  EditIcon,
  NotAllowedIcon,
  UnlockIcon
} from "@chakra-ui/icons";

const menu = [
  { label: "Request Hub", icon: EditIcon, path: "/request-hub" },
  { label: "Environments", icon: AtSignIcon, path: "/environments" },
  { label: "Mock Server", icon: UnlockIcon, path: "/mock-server" },
  { label: "Logs", icon: NotAllowedIcon, path: "/logs" },
  { label: "History", icon: TimeIcon, path: "/history" },
  { label: "Settings", icon: SettingsIcon, path: "/settings" }
];

export default function Sidebar() {
  const { colorMode } = useColorMode();
  const navigate = useNavigate();
  const location = useLocation();

  const [expanded, setExpanded] = useState(false);

  const bg = colorMode === "light" ? "gray.50" : "gray.900";
  const card = colorMode === "light" ? "white" : "gray.700";
  const hover = colorMode === "light" ? "gray.200" : "gray.600";
  const border = colorMode === "light" ? "gray.300" : "gray.700";

  return (
    <Box
      h="100%"
      bg={bg}
      borderRight="1px solid"
      borderColor={border}
      px={3}
      py={5}
      width={expanded ? "240px" : "90px"}
      transition="width 0.25s ease"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      overflow="hidden"
    >
      <VStack spacing={3} align="stretch">
        {menu.map(item => {
          const isActive = location.pathname.startsWith(item.path);

          const content = (
            <Box
              key={item.label}
              display="flex"
              alignItems="center"
              gap="12px"
              p={3}
              rounded="xl"
              bg={isActive ? "teal.500" : card}
              color={isActive ? "white" : "gray.400"}
              shadow={isActive ? "md" : "sm"}
              _hover={{
                bg: isActive ? "teal.400" : hover,
                cursor: "pointer"
              }}
              transition="all 0.2s ease"
              onClick={() => navigate(item.path)}
            >
              {/* ICON — absolutely stable */}
              <Box
                w="40px"
                h="40px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
              >
                <Icon as={item.icon} boxSize={5} />
              </Box>

              {/* LABEL */}
              <Box
                w={expanded ? "140px" : "0px"}
                overflow="hidden"
                transition="width 0.25s ease"
              >
                <Text
                  opacity={expanded ? 1 : 0}
                  transform={expanded ? "translateX(0)" : "translateX(-8px)"}
                  transition="all 0.25s ease"
                  whiteSpace="nowrap"
                  fontSize="md"
                  fontWeight="medium"
                >
                  {item.label}
                </Text>
              </Box>
            </Box>
          );

          return expanded ? (
            content
          ) : (
            <Tooltip
              key={item.label}
              label={item.label}
              placement="right"
              hasArrow
              openDelay={150}
            >
              {content}
            </Tooltip>
          );
        })}
      </VStack>
    </Box>
  );
}
