import {
  Box, Input, VStack, Button, Text
} from "@chakra-ui/react";
import { useEnvironment } from "../../context/EnvironmentContext";
import VariableRow from "./VariableRow";
import { emptyVariable } from "./envDefaults";

export default function EnvironmentEditor() {
  const {
    activeEnv,
    updateEnvironment,
    deleteEnvironment
  } = useEnvironment();

  if (!activeEnv) {
    return <Text>Select an environment</Text>;
  }

  const updateVar = (idx, v) => {
    const vars = [...activeEnv.variables];
    vars[idx] = v;
    updateEnvironment({ ...activeEnv, variables: vars });
  };

  const removeVar = (idx) => {
    const vars = activeEnv.variables.filter((_, i) => i !== idx);
    updateEnvironment({ ...activeEnv, variables: vars });
  };

  return (
    <VStack align="stretch" spacing={4}>
      <Input
        fontSize="lg"
        fontWeight="bold"
        value={activeEnv.name}
        onChange={e =>
          updateEnvironment({ ...activeEnv, name: e.target.value })
        }
      />

      {activeEnv.variables.map((v, i) => (
        <VariableRow
          key={i}
          variable={v}
          onChange={(nv) => updateVar(i, nv)}
          onDelete={() => removeVar(i)}
        />
      ))}

      <Button
        size="sm"
        onClick={() =>
          updateEnvironment({
            ...activeEnv,
            variables: [...activeEnv.variables, emptyVariable]
          })
        }
      >
        + Add Variable
      </Button>

      <Button
        size="sm"
        colorScheme="red"
        onClick={() => deleteEnvironment(activeEnv.id)}
      >
        Delete Environment
      </Button>
    </VStack>
  );
}
