import { Input } from "../../../registry/vc/input";

export default function Example() {
  return (
    <label
      htmlFor="project"
      className="mx-auto grid w-full max-w-64 gap-2 text-left text-sm font-medium"
    >
      Project name
      <Input id="project" placeholder="my-project" name="project" />
    </label>
  );
}
