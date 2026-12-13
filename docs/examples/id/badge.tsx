import { Badge } from "../../../registry/id/badge";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="success" dot>
        Active
      </Badge>
      <Badge variant="warning" dot>
        Pending
      </Badge>
      <Badge variant="danger" dot>
        Expired
      </Badge>
    </div>
  );
}
