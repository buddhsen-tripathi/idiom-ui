"use client";
import { Field } from "../../../registry/cf/field";

export default function Example() {
  return (
    <Field label="Project name" hint="Use letters, numbers and hyphens.">
      {(attrs) => <input {...attrs} className="cf-control" placeholder="my-site" />}
    </Field>
  );
}
