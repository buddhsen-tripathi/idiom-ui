"use client";
import { Autocomplete } from "../../../registry/cf/autocomplete";

export default function Example() {
  return (
    <Autocomplete
      aria-label="Find a city"
      placeholder="Find a city"
      items={["Austin", "Berlin", "London", "Paris", "Sydney"]}
    />
  );
}
