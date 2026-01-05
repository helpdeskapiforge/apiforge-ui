import {
  Box, Heading, Switch, HStack, Text, Select
} from "@chakra-ui/react";
import { useColorMode } from "@chakra-ui/react";

export default function UiPreferences() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box>
      <Heading size="md" mb={3}>UI Preferences</Heading>

      <HStack justify="space-between" mb={3}>
        <Text>Dark Mode</Text>
        <Switch
          isChecked={colorMode === "dark"}
          onChange={toggleColorMode}
        />
      </HStack>

      <Select isDisabled>
        <option>Compact Layout (Phase-2)</option>
      </Select>
    </Box>
  );
}
