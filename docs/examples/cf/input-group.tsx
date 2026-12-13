"use client";
import { InputGroup } from "../../../registry/cf/input-group";

export default function Example() {
  return (
    <InputGroup start="https://" end=".dev">
      <input aria-label="Project subdomain" placeholder="my-site" />
    </InputGroup>
  );
}
