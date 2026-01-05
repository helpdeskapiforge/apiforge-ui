import {
  Box, Heading, Button, VStack
} from "@chakra-ui/react";
import { useCollections } from "../../context/CollectionsContext";

export default function WorkspaceBackup() {
  const { collections } = useCollections();

  const exportData = () => {
    const blob = new Blob(
      [JSON.stringify(collections, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mockhub-backup.json";
    a.click();
  };

  return (
    <Box>
      <Heading size="md" mb={3}>Backup & Restore</Heading>

      <VStack align="stretch">
        <Button size="sm" onClick={exportData}>
          Export Workspace (JSON)
        </Button>

        <Button size="sm" isDisabled>
          Import Workspace (Phase-2)
        </Button>
      </VStack>
    </Box>
  );
}
