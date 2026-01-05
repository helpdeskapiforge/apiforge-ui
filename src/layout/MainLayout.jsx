import { Box, HStack } from "@chakra-ui/react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import RequestSidePanel from "../components/RequestSidePanel";

export default function MainLayout() {
  const location = useLocation();

  // Only show Request panel on Request Hub routes
  const showRequestPanel = location.pathname.includes("request-hub");

  return (
    <Box w="100%" h="100vh" overflow="hidden">
      {/* ================= TOP BAR ================= */}
      <Topbar />

      {/* ================= MAIN AREA ================= */}
      <HStack
        spacing={0}
        w="100%"
        h="calc(100vh - 60px)"
        alignItems="stretch"
      >
        {/* ================= LEFT SIDEBAR ================= */}
        <Box h="100%">
          <Sidebar />
        </Box>

        {/* ================= REQUEST SIDE PANEL ================= */}
        {showRequestPanel && (
          <Box h="100%">
            <RequestSidePanel />
          </Box>
        )}

        {/* ================= MAIN CONTENT ================= */}
        <Box
          flex="1"
          h="100%"
          p={6}
          overflowY="auto"
          overflowX="hidden"
          bg="transparent"
        >
          <Outlet />
        </Box>
      </HStack>
    </Box>
  );
}
