import { Select } from "@base-ui/react/select";
import { useId } from "react";
import { Icon } from "./icon";

type DocsSelectProps = {
  label: string;
  value: string;
  items: { value: string; label: string }[];
  onChange: (value: string) => void;
  compact?: boolean;
};

export function DocsSelect({ label, value, items, onChange, compact }: DocsSelectProps) {
  const id = useId();
  return (
    <Select.Root
      items={items}
      value={value}
      modal={false}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
    >
      <div className={compact ? "docs-select compact" : "docs-select"}>
        <label htmlFor={id} className={compact ? "sr-only" : undefined}>
          {label}
        </label>
        <Select.Trigger id={id} className="docs-trigger">
          <Select.Value className="truncate" />
          <Icon name="down" size={13} />
        </Select.Trigger>
        <Select.Positioner
          positionMethod="fixed"
          align="start"
          alignItemWithTrigger={false}
          sideOffset={5}
          collisionPadding={8}
          className="z-50"
        >
          <Select.Popup className="docs-popup">
            <Select.List aria-label={label}>
              {items.map((item) => (
                <Select.Item key={item.value} value={item.value} className="docs-option">
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Icon name="check" size={14} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </div>
    </Select.Root>
  );
}
