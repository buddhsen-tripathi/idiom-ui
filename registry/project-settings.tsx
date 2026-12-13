"use client";

import { useId, useState } from "react";
import * as ui from "./ui";

export type Settings = {
  name: string;
  environment: string;
  alerts: boolean;
  notes: string;
  visibility: "Private" | "Public";
  shareLogs: boolean;
};

type ProjectSettingsProps = {
  initial?: Partial<Settings>;
  onSave?: (settings: Settings) => void | Promise<void>;
  controls?: Omit<typeof ui, "Theme">;
};

export function ProjectSettings({ controls = ui, initial, onSave }: ProjectSettingsProps = {}) {
  const prefix = useId();
  const {
    Button,
    Card,
    Badge,
    Tabs,
    Input,
    Dropdown,
    Switch,
    Dialog,
    DialogClose,
    Checkbox,
    Radio,
    InputArea,
    Table,
  } = controls;
  const [settings, setSettings] = useState<Settings>(() => ({
    name: "Atlas",
    environment: "Production",
    alerts: true,
    notes: "",
    visibility: "Private",
    shareLogs: true,
    ...initial,
  }));
  const [tab, setTab] = useState("general");
  const [saved, setSaved] = useState<Settings>();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const { name, environment, alerts, notes, visibility, shareLogs } = settings;
  function update(change: Partial<Settings>) {
    setSettings((prev) => ({ ...prev, ...change }));
    setFailed(false);
  }
  async function save() {
    setSaving(true);
    setFailed(false);
    try {
      await onSave?.(settings);
      setSaved(settings);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }
  const general = (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <label htmlFor={prefix} className="grid min-w-0 flex-[1_1_9rem] gap-1.5">
          Project name
          <Input
            id={prefix}
            value={name}
            onChange={(e) => update({ name: e.target.value })}
            maxLength={40}
          />
        </label>
        <div className="grid gap-1.5">
          <span id={`${prefix}-label`}>Environment</span>
          <Dropdown
            id={`${prefix}-menu`}
            aria-labelledby={`${prefix}-label ${prefix}-menu`}
            selected={environment}
            items={["Production", "Preview", "Development"].map((label) => ({
              label,
              onSelect: () => update({ environment: label }),
            }))}
          />
        </div>
      </div>
      <Switch
        label="Deployment alerts"
        checked={alerts}
        onChange={(e) => update({ alerts: e.target.checked })}
      />
    </div>
  );
  const permissions = (
    <div className="grid gap-3">
      <fieldset className="flex flex-wrap gap-3">
        <legend className="mb-2">Visibility</legend>
        {(["Private", "Public"] as const).map((k) => (
          <Radio
            key={k}
            label={k}
            name={`${prefix}-visibility`}
            checked={visibility === k}
            onChange={() => update({ visibility: k })}
          />
        ))}
      </fieldset>
      <Checkbox
        label="Share build logs"
        checked={shareLogs}
        onChange={(e) => update({ shareLogs: e.target.checked })}
      />
      <InputArea
        aria-label="Release notes"
        placeholder="Release notes"
        rows={2}
        value={notes}
        onChange={(e) => update({ notes: e.target.value })}
      />
    </div>
  );
  return (
    <Card className="mx-auto w-full max-w-md">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <strong className="text-base font-semibold tracking-tight">Project settings</strong>
        <Badge dot variant="success">
          Active
        </Badge>
      </div>
      <Tabs
        label="Project settings"
        value={tab}
        onValueChange={setTab}
        items={[
          { id: "general", label: "General", content: general },
          { id: "access", label: "Access", content: permissions },
        ]}
      />
      <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
        <span role="status" className="mr-auto text-xs">
          {failed ? "Save failed. Try again." : saved === settings ? "Saved" : ""}
        </span>
        <Dialog
          trigger={<Button variant="secondary">Review</Button>}
          size="sm"
          title="Review settings"
          description={name || "Untitled project"}
        >
          <Table aria-label="Settings" className="mt-4">
            <tbody>
              {[
                ["Environment", environment],
                ["Alerts", alerts ? "On" : "Off"],
                ["Visibility", visibility],
                ["Build logs", shareLogs ? "Shared" : "Hidden"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          {notes && <p className="mt-4 wrap-anywhere">{notes}</p>}
          <DialogClose className="mt-4 underline">Done</DialogClose>
        </Dialog>
        <Button disabled={!name.trim() || saving} onClick={save}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </Card>
  );
}
