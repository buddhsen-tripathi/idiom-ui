import { Badge } from "../../../registry/vc/badge";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="success" dot>
        Ready
      </Badge>
      <Badge variant="warning" dot>
        Building
      </Badge>
      <Badge variant="danger" dot>
        Error
      </Badge>
    </div>
  );
}
