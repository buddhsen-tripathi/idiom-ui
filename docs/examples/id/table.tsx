import { Table } from "../../../registry/id/table";

export default function Example() {
  return (
    <Table aria-label="Projects" className="max-w-sm">
      <thead>
        <tr>
          <th scope="col">Branch</th>
          <th scope="col">Environment</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="font-mono text-xs">main</td>
          <td>Production</td>
        </tr>
        <tr>
          <td className="font-mono text-xs">feature</td>
          <td>Preview</td>
        </tr>
      </tbody>
    </Table>
  );
}
