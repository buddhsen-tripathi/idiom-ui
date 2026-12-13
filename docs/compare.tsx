import { useState } from "react";
import { DateRangePicker as CfRange, type DateRange } from "../registry/cf/date-range-picker";
import { DateRangePicker as IdRange } from "../registry/id/date-range-picker";
import type { Site } from "../registry/lib/kit";
import { collections, useDocs } from "./collection";
import { kits } from "./kits";

export default function Compare({ slug }: { slug: string }) {
  const { href } = useDocs();
  const [period, setPeriod] = useState("Monthly");
  const [checked, setChecked] = useState(false);
  const [text, setText] = useState("example.com");
  const [tab, setTab] = useState("live");
  const [range, setRange] = useState<DateRange>({ minutes: 1440 });
  function sample(site: Site) {
    const {
      Dropdown,
      Button,
      Input,
      Switch,
      Badge,
      Card,
      Table,
      Dialog,
      Tabs,
      Radio,
      Checkbox,
      InputArea,
    } = kits[site];
    switch (slug) {
      case "dropdown": {
        return (
          <Dropdown
            selected={period}
            items={["Monthly", "Quarterly", "Yearly"].map((label) => ({
              label,
              onSelect: () => setPeriod(label),
            }))}
          >
            {period}
          </Dropdown>
        );
      }
      case "button": {
        return (
          <Button onClick={() => setChecked(!checked)}>{checked ? "Undo" : "Save changes"}</Button>
        );
      }
      case "input": {
        return <Input aria-label="Domain" value={text} onChange={(e) => setText(e.target.value)} />;
      }
      case "switch": {
        return (
          <Switch
            label="Notifications"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
        );
      }
      case "checkbox":
        return (
          <Checkbox
            label="Notifications"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
        );
      case "input-area":
        return (
          <InputArea
            aria-label="Description"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        );
      case "radio":
        return (
          <fieldset aria-label="Visibility" className="cluster">
            <Radio name={site} label="Public" checked={checked} onChange={() => setChecked(true)} />
            <Radio
              name={site}
              label="Private"
              checked={!checked}
              onChange={() => setChecked(false)}
            />
          </fieldset>
        );
      case "badge": {
        return (
          <div className="cluster">
            <Badge dot variant="success">
              Ready
            </Badge>
            <Badge variant="warning">Queued</Badge>
          </div>
        );
      }
      case "card": {
        return (
          <Card className="w-full text-sm">
            Total requests<strong className="block text-xl">24,892</strong>
          </Card>
        );
      }
      case "table": {
        return (
          <Table aria-label="Requests">
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>GET</td>
                <td>200</td>
              </tr>
            </tbody>
          </Table>
        );
      }
      case "dialog": {
        return (
          <Dialog
            trigger={<Button>Open dialog</Button>}
            title="Preview deployment"
            description="This build is ready for review."
            size="sm"
          />
        );
      }
      case "tabs": {
        return (
          <Tabs
            label="Deployments"
            items={[
              { id: "live", label: "Live", content: "1 deployment" },
              { id: "test", label: "Preview", content: "3 deployments" },
            ]}
            value={tab}
            onValueChange={setTab}
          />
        );
      }
      case "date-range-picker": {
        const Range = site === "id" ? IdRange : CfRange;
        return <Range value={range} onValueChange={setRange} />;
      }
    }
  }
  return (
    <div className="compare">
      {collections
        .filter((site) => site.components.some((item) => item.slug === slug))
        .map((site) => (
          <section key={site.slug} aria-label={site.title}>
            <div className="canvas" style={{ background: `var(--${site.slug}-background)` }}>
              {sample(site.slug as Site)}
            </div>
            <a href={href(`${slug}/installation`, site.slug)}>{site.title} · Install →</a>
          </section>
        ))}
    </div>
  );
}
