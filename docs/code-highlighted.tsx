export function CodeHighlighted({ code }: { code: string }) {
  const parts = code.split(
    /("(?:[^"\\]|\\.)*"|'[^'\n]*'|\b(?:const|let|function|import|export|from|return|true|false|null|async|await)\b|\b\d+(?:\.\d+)?\b|\/\/[^\n]*)/g,
  );
  let offset = 0;
  return (
    <pre>
      <code>
        {parts.map((part, i) => {
          offset += part.length;
          if (i % 2 === 0) return part;
          return (
            <span
              key={offset}
              className={
                part.startsWith("//")
                  ? "text-(--quiet)"
                  : /^["']/.test(part)
                    ? "text-(--id-success)"
                    : /^\d/.test(part)
                      ? "text-(--id-warning)"
                      : "text-(--id-link)"
              }
            >
              {part}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
