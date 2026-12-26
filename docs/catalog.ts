export type ComponentInfo = {
  slug: string;
  group: string;
  title: string;
  summary: string;
  description: string;
  props: [string, string, string][];
};

export const catalog: ComponentInfo[] = [
  {
    slug: "particle-chart",
    title: "ParticleChart",
    group: "Highlights",
    summary: "Switch ranges to dissolve the line into particles.",
    description:
      "Switch from All data to Since deploy to see the line dissolve and regroup. Move over the plot or use the arrow keys to inspect a reading. Select a marker to pin an event. Supply evenly spaced points with unique labels and finite values. The change compares the first and last visible readings.",
    props: [
      ["label", "string", "Required"],
      ["detail", "string", "—"],
      ["unit", "string", "—"],
      ["points", "ChartPoint[]", "Required"],
      ["focusFrom", "number", "Zero-based event index"],
      ["focusLabel", "string", "Since event"],
      ["onRangeChange", "(focused: boolean) => void", "—"],
      ["onSelectPoint", "(point: ChartPoint) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "workspace-sidebar",
    title: "WorkspaceSidebar",
    group: "Highlights",
    summary: "Switch spaces and return to your last album.",
    description:
      "Choose an album to reveal its cover. Switch sections with the icon rail, then return to pick up where you left off. Each section takes an id, label, icon, items and an optional group of items. Give each item a unique id, label and icon. Add count, preview or href as needed. Items with an href render as links.",
    props: [
      ["label", "string", "Required"],
      ["sections", "SidebarSection[]", "Required"],
      ["mark", "ReactNode", "—"],
      ["value", "string", "—"],
      ["defaultValue", "string", "First item"],
      ["onValueChange", "(id: string) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "console-sidebar",
    title: "ConsoleSidebar",
    group: "Highlights",
    summary: "Switch spaces, search pages and inspect GPU usage.",
    description:
      "Choose a space and open the usage ring to see daily activity. Recent keeps the last seven destinations. Give each item a unique id, label and icon. Add a badge or an href for real links. Supply workspace and account actions as Dropdown items. Import NavigationItem and ConsoleUsage from the same file as ConsoleSidebar.",
    props: [
      ["label", "string", "Required"],
      ["items", "NavigationItem[]", "Required"],
      ["spaces", "NavigationItem[]", "[]"],
      ["notifications", "{ label, destination, unread? }[]", "—"],
      ["workspaces", "DropdownProps['items']", "—"],
      ["usage", "{ label, used, limit, daily? }", "—"],
      ["mark", "ReactNode", "—"],
      ["tools", "NavigationItem[]", "—"],
      ["account", "{ name, detail, avatar, menu }", "—"],
      ["value", "string", "—"],
      ["defaultValue", "string", "—"],
      ["onValueChange", "(id: string) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "ledger-sidebar",
    title: "LedgerSidebar",
    group: "Highlights",
    summary: "Open an account to see its balance and monthly trend.",
    description:
      "Fold a group or collapse the ledger to an icon rail. Expanding restores your groups. Each group has an id, label and items. Items take a unique id, label, icon and optional badge, href, nested children or detail to reveal on selection. Import NavigationItem and LedgerGroup from the same file as LedgerSidebar.",
    props: [
      ["label", "string", "Required"],
      ["items", "NavigationItem[]", "Required"],
      ["groups", "LedgerGroup[]", "Required"],
      ["mark", "ReactNode", "—"],
      ["tools", "NavigationItem[]", "—"],
      ["account", "{ name, detail, avatar, menu }", "—"],
      ["value", "string", "—"],
      ["defaultValue", "string", "—"],
      ["onValueChange", "(id: string) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "activity-heatmap",
    title: "ActivityHeatmap",
    group: "Highlights",
    summary: "Raise a calendar into a skyline of daily activity.",
    description:
      "Switch between Grid and Terrain to see event counts as color and height. Hover for a daily total. Select a day and open the breakdown to inspect its sources. Use Grid to reach dates behind taller columns. Up and down move one day, left and right move one week. Pass consecutive UTC dates in YYYY-MM-DD order with nonnegative counts.",
    props: [
      ["days", "ActivityDay[]", "Required"],
      ["label", "string", "Activity"],
      ["defaultTerrain", "boolean", "false"],
      ["onSelectDay", "(day) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "membership-pass",
    title: "MembershipPass",
    group: "Highlights",
    summary: "Swing a pass on its strap and punch a visit.",
    description:
      "Drag the pass and let go to swing it. Each check-in punches a hole through the card. Click the pass or choose Details to read the back. The parent owns the count, so increase used after your server confirms the visit. Lower it to hang a fresh pass. Reject the promise to offer a retry. Children replace the check-in button when no visits remain.",
    props: [
      ["label", "string", "Required"],
      ["holder", "string", "Required"],
      ["detail", "string", "—"],
      ["facts", "{ label: string, value: string }[]", "[]"],
      ["used", "number", "Required"],
      ["total", "number (1–10)", "10"],
      ["onCheckIn", "() => void | Promise<void>", "Required"],
      ["children", "ReactNode", "Shown when no visits remain"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "bill-split",
    title: "BillSplit",
    group: "Highlights",
    summary: "Tear off a stub to request each person's share.",
    description:
      "Tap a badge or dot to change who shared a dish. A chip drops to each person who now owes more, and the totals count to match. Pull a stub down to tear it off, or select it to do the same. Select a loose stub to put it back. Changing a dish returns any stub whose amount changed. Prices use the currency's smallest unit, and every cent is assigned. This demo sends nothing. The parent owns the items and the list of requested people.",
    props: [
      ["label", "string", "Required"],
      ["detail", "string", "—"],
      ["people", "{ id: string, name: string }[]", "Required"],
      ["payer", "string", "Required"],
      ["items", "BillItem[]", "Required"],
      ["onItemsChange", "(items: BillItem[]) => void", "Required"],
      ["requested", "string[]", "Required"],
      ["onRequestedChange", "(ids: string[]) => void", "Required"],
      ["currency", "string", "USD"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "signature-card",
    title: "SignatureCard",
    group: "Highlights",
    summary: "Sign the page and watch the envelope seal.",
    description:
      "Ink follows the pending request. The envelope closes only when signed is true. The mark is decorative. This demo saves nothing. In your app, connect onSign to your signing flow, set signed after confirmation and reject the promise to offer a retry.",
    props: [
      ["label", "string", "Required"],
      ["detail", "string", "—"],
      ["signer", "string", "Required"],
      ["signedBy", "string[]", "[]"],
      ["signed", "boolean", "Required"],
      ["onSign", "() => void | Promise<void>", "Required"],
      ["children", "ReactNode", "Shown after signing"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "postcard-deck",
    title: "PostcardDeck",
    group: "React Native",
    summary: "Swipe through a stack of illustrated travel prints.",
    description:
      "Swipe left or right to turn a postcard, tap the front to advance or pick a thumbnail. Supply a unique ID, a title, a caption and artwork for each card. The artwork can be a React Native Image or a custom view.",
    props: [
      ["cards", "Postcard[]", "Required"],
      ["defaultId", "string", "First card"],
      ["onSelectCard", "(card: Postcard) => void", "—"],
      ["colors", "Partial<NativePalette>", "System"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "week-agenda",
    title: "WeekAgenda",
    group: "React Native",
    summary: "Switch days and save a workshop to your schedule.",
    description:
      "Select a date to slide its schedule into view. Pass up to seven days with stable IDs, short weekday and date strings, a full label and a content view. Keep saved sessions in the parent so they persist when the day changes.",
    props: [
      ["label", "string", "Required"],
      ["days", "AgendaDay[]", "Required"],
      ["selectedId", "string", "Controlled"],
      ["defaultId", "string", "First day"],
      ["onDayChange", "(day: AgendaDay) => void", "—"],
      ["colors", "Partial<NativePalette>", "System"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "run-badge",
    title: "RunBadge",
    group: "React Native",
    summary: "Earn a medal and turn it over for your run stats.",
    description:
      "Finish the sample run to unlock a medal. Tap it to see your time and pace, then tap again to turn it back. Set earned when your app confirms the milestone. The example uses sample data.",
    props: [
      ["title", "string", "Required"],
      ["distance", "string", "Required"],
      ["time", "string", "Required"],
      ["pace", "string", "Required"],
      ["earned", "boolean", "Required"],
      ["onFlip", "(showingStats: boolean) => void", "—"],
      ["colors", "Partial<NativePalette>", "System"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "agent-task-card",
    title: "AgentTaskCard",
    group: "Highlights",
    summary: "Follow a task as it passes between agents.",
    description:
      "Open the card to start the demo. Fold it while the agents work, then reopen it to see the latest step and any retries. Use the menu to pause or replay the run. In your app, pass updated steps and progress as work finishes. Give each step a stable ID and reuse the same name and icon for each agent.",
    props: [
      ["label", "string", "Required"],
      ["steps", "AgentTaskStep[]", "Required"],
      ["progress", "number", "0 to 100"],
      ["elapsed", "string", "Required"],
      ["priority", '"Low" | "Normal" | "High" | "Urgent"', '"Normal"'],
      ["actions", 'DropdownProps["items"]', "Optional"],
      ["expanded", "boolean", "Controlled"],
      ["defaultExpanded", "boolean", "false"],
      ["onExpandedChange", "(expanded: boolean) => void", "Optional"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "parallel-run",
    title: "ParallelRun",
    group: "Highlights",
    summary: "Trace each check and rerun the failed path.",
    description:
      "Each branch follows one task. Select its node or open the check to inspect its output. Retry the failed task or start another run and stop it midway. Supply a stable ID for each task and update its state as results arrive.",
    props: [
      ["label", "string", "Required"],
      ["tasks", "RunTask[]", "Required"],
      ["elapsed", "string", "—"],
      ["onRetry", "(task) => void", "—"],
      ["onStop", "() => void", "—"],
      ["children", "ReactNode", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "deployment-timeline",
    title: "DeploymentTimeline",
    group: "Developer tools",
    summary: "Find the slowest stage and retry a failed build.",
    description:
      "Supply seconds for each sequential stage to plot elapsed time. Each bar starts where the previous stage ended. Expand a stage to see its output. Redeploy to simulate a build timeout, then retry to finish the deployment. Supply uniquely named stages from your own deployment service.",
    props: [
      ["branch", "string", "Required"],
      ["stages", "Stage[]", "Required"],
      ["stages[].seconds", "Elapsed seconds per stage", "—"],
      ["onRetry", "(stage) => void", "—"],
      ["children", "ReactNode", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "environment-editor",
    title: "EnvironmentEditor",
    group: "Developer tools",
    summary: "Edit masked variables or paste several at once.",
    description:
      "Add, reveal or delete variables, then save the draft together. Bulk paste accepts one NAME=value pair per line and ignores comments. Values are literal. Switch environments after saving or discarding changes. Use a separate keyed editor for each environment.",
    props: [
      ["environment", "string", "Required"],
      ["environments", "string[]", "—"],
      ["onEnvironmentChange", "(next) => void", "—"],
      ["variables", "Variable[]", "Required"],
      ["onSave", "(variables) => void | Promise<void>", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "api-key-manager",
    title: "ApiKeyManager",
    group: "Developer tools",
    summary: "Reveal, copy, rotate or revoke a key.",
    description:
      "Select Reveal key to read a fictional key. Hiding it masks the value immediately. Masking only hides text on screen. Pass an authorized, user-visible value and handle rotation and revocation on your server.",
    props: [
      ["label", "string", "Required"],
      ["apiKey", "string | null", "Required"],
      ["onRotate", "() => void | Promise<void>", "Required"],
      ["onRevoke", "() => void | Promise<void>", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "project-panel",
    title: "ProjectPanel",
    group: "Collaboration",
    summary: "Float or dock a searchable project panel.",
    description:
      "Drag the panel header to the right edge to dock it. Drag left to float it again, or use Dock and Float. On narrow screens the dock sits below the document. Selecting a file closes a floating panel and keeps your search. Use Resources to reopen it.",
    props: [
      ["label", "string", "Required"],
      ["panel", "ReactNode | (actions: PanelActions) => ReactNode", "Required"],
      ["panelLabel", "string", "Project files"],
      ["children", "ReactNode", "—"],
      ["defaultDocked", "boolean", "false"],
      ["onDockChange", "(docked) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "task-checklist",
    title: "TaskChecklist",
    group: "Collaboration",
    summary: "Track progress across groups of assigned tasks.",
    description:
      "Each task fills one segment of the ring. Expand a group to add tasks or mark them done. Use unique task IDs across all groups. The parent owns completion state.",
    props: [
      ["label", "string", "Required"],
      ["groups", "ChecklistGroup[]", "Required"],
      ["onToggle", "(taskId, done) => void", "Required"],
      ["onAdd", "(groupId, label) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "member-access",
    title: "MemberAccess",
    group: "Collaboration",
    summary: "Review role changes before saving them together.",
    description:
      "Select a role to compare the old and new permissions beneath the member’s name. Discard or save the changes. Locked roles stay read-only. The demo keeps changes in memory. In your app, authorize updates on the server and refresh members when saving succeeds.",
    props: [
      ["members", "Member[]", "Required"],
      ["roles", "string[]", "Required"],
      ["permissions", "Record<string, readonly string[]>", "—"],
      ["onSave", "(changes: RoleChange[]) => void | Promise<void>", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "report-stack",
    title: "ReportStack",
    group: "Interactions",
    summary: "Switch between reports without losing selections.",
    description:
      "Pull a report out of the stack to see its daily totals. Select a bar, then switch reports and return to your selection. Use a unique ID per report. Pass null to collapse the stack.",
    props: [
      ["reports", "Report[]", "Required"],
      ["value", "string | null", "—"],
      ["defaultValue", "string | null", "First report"],
      ["onValueChange", "(id: string | null) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "filter-builder",
    title: "FilterBuilder",
    group: "Interactions",
    summary: "Combine conditions and see results change.",
    description:
      "Add or remove conditions to narrow down a list of builds. Each condition must match. Pass matches with short, unique labels to move results between the two rows as the rules change.",
    props: [
      ["fields", "Record<string, string[]>", "Required"],
      ["value", "Filter[]", "Required"],
      ["matches", "{ label: string, included: boolean }[]", "—"],
      ["onValueChange", "(rules) => void", "Required"],
      ["children", "ReactNode", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "inline-edit",
    title: "InlineEdit",
    group: "Interactions",
    summary: "Preview a workspace rename before saving.",
    description:
      "Rename the workspace and preview how its address and avatar change before saving. Press Enter to save or Escape to discard. Try the reserved name admin to simulate a failed request and correct the draft.",
    props: [
      ["label", "string", "Required"],
      ["value", "string", "Required"],
      ["onSave", "(next) => void | Promise<void>", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "date-range-picker",
    title: "DateRangePicker",
    group: "Interactions",
    summary: "Choose a rolling window or calendar dates.",
    description:
      "Choose a preset or set a rolling duration in minutes, hours or days. In Calendar, select two dates in either order. Use arrows to move, Page Up or Page Down to change months and Shift with either key to change years. Custom ranges include the entire last day. The example adds a comparison to the preceding period.",
    props: [
      ["value", "DateRange", "—"],
      ["defaultValue", "DateRange", "Last 7 days"],
      ["onValueChange", "(range) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "dropdown",
    title: "Dropdown",
    group: "Building blocks",
    summary: "Choose an export format from the menu.",
    description:
      "Use arrows, type to find an item or press Escape to dismiss. Set selected to display the current choice.",
    props: [
      ["items", "{ label, onSelect, disabled? }[]", "Required"],
      ["selected", "string", "—"],
      ["children", "ReactNode", "Selected label"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "button",
    title: "Button",
    group: "Building blocks",
    summary: "Publish a release, cancel midway or undo.",
    description:
      "Set progress from 0 to 100 to fill the button as work completes. Keep the action and its current state in the label.",
    props: [
      ["variant", "primary | secondary | danger", "primary"],
      ["size", "sm | md | lg", "md"],
      ["type", "button | submit | reset", "button"],
      ["disabled", "boolean", "false"],
      ["progress", "number (0–100)", "—"],
    ],
  },
  {
    slug: "input",
    title: "PixelAvatar",
    group: "Building blocks",
    summary: "Type a team name to build its pixel mark.",
    description:
      "A name generates the same mirrored pixel pattern every time. Pass a new name to animate the changed pixels. The file also exports Input.",
    props: [["name", "string", "Required"]],
  },
  {
    slug: "badge",
    title: "EventStream",
    group: "Building blocks",
    summary: "Pause the stream to flatten its waveform.",
    description:
      "Pass signal levels between 0 and 1. Pausing flattens the waveform in sequence. The file also exports Badge.",
    props: [
      ["samples", "readonly number[] (up to 100)", "Required"],
      ["paused", "boolean", "Required"],
      ["onPausedChange", "(paused: boolean) => void", "Required"],
      ["label", "string", "Event stream"],
    ],
  },
  {
    slug: "card",
    title: "Card",
    group: "Building blocks",
    summary: "Turn the card over for a usage breakdown.",
    description:
      "Set reverse to supply a second face and flipped to choose which face is interactive. Keep the flip control outside the card so it retains focus.",
    props: [
      ["variant", "default | subtle", "default"],
      ["children", "ReactNode", "—"],
      ["reverse", "ReactNode", "—"],
      ["flipped", "boolean", "false"],
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    group: "Building blocks",
    summary: "Publish a draft from a folding dialog.",
    description:
      "The dialog tilts into view above the draft. Press Escape to dismiss it and return focus to the trigger.",
    props: [
      ["trigger", "ReactElement", "Required"],
      ["title", "string", "Required"],
      ["description", "ReactNode", "—"],
      ["size", "sm | md", "md"],
      ["open", "boolean", "Uncontrolled"],
      ["defaultOpen", "boolean", "false"],
      ["onOpenChange", "(open, details) => void", "—"],
      ["children", "ReactNode", "—"],
    ],
  },
  {
    slug: "table",
    title: "Table",
    group: "Building blocks",
    summary: "Resample the data and watch regions change rank.",
    description:
      "Reorder rows with stable React keys to move them between positions. Resample generates simulated readings. The example sorts by latency and reports the direction with aria-sort.",
    props: [
      ["density", "normal | compact", "normal"],
      ["children", "ReactNode", "—"],
    ],
  },
  {
    slug: "checkbox",
    title: "DocumentFolder",
    group: "Building blocks",
    summary: "Pack selected files into a folder.",
    description:
      "A check draws across the box as each document slides into the folder. Pass unique file names to track the selection. The file also exports Checkbox.",
    props: [
      ["files", "readonly string[]", "Required"],
      ["value", "readonly string[]", "Required"],
      ["onValueChange", "(selected: string[]) => void", "Required"],
      ["label", "string", "Export documents"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "input-area",
    title: "InputArea",
    group: "Building blocks",
    summary: "Write a team update and seal it in an envelope.",
    description:
      "Set showCount and maxLength to display the remaining characters and a ring that fills as you type.",
    props: [
      ["rows", "number", "3"],
      ["placeholder", "string", "—"],
      ["maxLength", "number", "—"],
      ["disabled", "boolean", "false"],
      ["showCount", "boolean", "false"],
    ],
  },
  {
    slug: "radio",
    title: "LayoutSelector",
    group: "Building blocks",
    summary: "Rearrange the same tiles into three layouts.",
    description:
      "Use the arrow keys to move between layouts. The same six tiles move between board, grid and list positions. The file also exports Radio.",
    props: [
      ["value", "Board | Grid | List", "Required"],
      ["onValueChange", "(layout: Layout) => void", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "switch",
    title: "DayNightSwitch",
    group: "Building blocks",
    summary: "Slide from sunlight to moonlight.",
    description:
      "Toggle the mountain landscape with a click or Space. Connect checked and onChange to your theme preference. The file also exports the compact Switch.",
    props: [
      ["checked", "boolean", "Uncontrolled"],
      ["defaultChecked", "boolean", "false"],
      ["onChange", "ChangeEventHandler", "—"],
      ["label", "ReactNode", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    group: "Building blocks",
    summary: "Switch time scales and compare activity.",
    description:
      "The indicator tracks the active tab. Scrub the bars or focus the chart and use the arrow keys to inspect an interval.",
    props: [
      ["label", "string", "Required"],
      ["items", "{ id, label, content, disabled? }[]", "Required"],
      ["value", "string", "—"],
      ["defaultValue", "string", "—"],
      ["onValueChange", "(id) => void", "—"],
    ],
  },
];
