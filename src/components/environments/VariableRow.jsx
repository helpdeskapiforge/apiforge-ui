import {
  HStack, Input, IconButton, Switch
} from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";

export default function VariableRow({ variable, onChange, onDelete }) {
  return (
    <HStack>
      <Input
        placeholder="Key"
        value={variable.key}
        onChange={e => onChange({ ...variable, key: e.target.value })}
      />

      <Input
        placeholder="Value"
        type={variable.secret ? "password" : "text"}
        value={variable.value}
        onChange={e => onChange({ ...variable, value: e.target.value })}
      />

      <Switch
        isChecked={variable.secret}
        onChange={e => onChange({ ...variable, secret: e.target.checked })}
      />

      <IconButton
        icon={<DeleteIcon />}
        size="sm"
        onClick={onDelete}
      />
    </HStack>
  );
}
