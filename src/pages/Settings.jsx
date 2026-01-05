import { Box, Heading, VStack, Divider } from "@chakra-ui/react";

import WorkspaceSettings from "../components/settings/WorkspaceSettings";
import UiPreferences from "../components/settings/UiPreferences";
import MockSettings from "../components/settings/MockSettings";
import MockControl from "../components/settings/MockControl";
import AuthDefaults from "../components/settings/AuthDefaults";
import LogsSettings from "../components/settings/LogsSettings";
import WorkspaceBackup from "../components/settings/WorkspaceBackup";
import SecuritySettings from "../components/settings/SecuritySettings";
import DevTools from "../components/settings/DevTools";
import DangerZone from "../components/settings/DangerZone";

export default function Settings() {
  return (
    <Box maxW="900px">
      <Heading size="lg" mb={6}>Settings</Heading>

      <VStack spacing={8} align="stretch">
        <WorkspaceSettings />
        <Divider />
        <UiPreferences />
        <Divider />
        <MockSettings />
        <Divider />
        <MockControl />
        <Divider />
        <AuthDefaults />
        <Divider />
        <LogsSettings />
        <Divider />
        <WorkspaceBackup />
        <Divider />
        <DevTools />
        <Divider />
        <SecuritySettings />
        <Divider />
        <DangerZone />
      </VStack>
    </Box>
  );
}
