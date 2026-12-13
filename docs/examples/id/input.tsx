import { Input } from "../../../registry/id/input";

export default function Example() {
  return (
    <label
      htmlFor="team"
      className="mx-auto grid w-full max-w-64 gap-2 text-left text-sm font-medium"
    >
      Team name
      <Input id="team" placeholder="my-team" name="team" />
    </label>
  );
}
