export function searchDocs(query: string) {
  const terms = query
    .toLowerCase()
    .split(/[\s-]+/)
    .filter((term) => term && term !== "id" && term !== "idiom");
  return (title: string, description: string) => {
    const text = [title, description].map((field) => field.toLowerCase().replace(/[\s-]/g, ""));
    return terms.every((term) => text.some((field) => field.includes(term)));
  };
}
