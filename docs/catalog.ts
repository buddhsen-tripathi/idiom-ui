import type { ComponentDoc } from "./collection";
export const catalog: Omit<ComponentDoc, "Preview" | "usage">[] = [
  {
    slug: "autocomplete",
    title: "Autocomplete",
    summary: "Suggest matches as someone types.",
    description:
      "Suggest completions while allowing free text. Type a few letters or use the arrow keys to explore suggestions.",
    props: [
      ["items", "string[]", "Required"],
      ["value", "string", "—"],
      ["onValueChange", "(text) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "button-group",
    title: "ButtonGroup",
    summary: "Group related actions in a single row.",
    description:
      "Join related actions into one labelled fieldset. Pass native buttons or Button components.",
    props: [
      ["label", "string", "Required"],
      ["disabled", "boolean", "false"],
      ["children", "ReactNode", "—"],
    ],
    group: "Forms",
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    summary: "Turn an independent option on or off.",
    description: "Toggle one option independently with a click or the Space key.",
    props: [
      ["label", "ReactNode", "—"],
      ["checked", "boolean", "—"],
      ["defaultChecked", "boolean", "false"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "combobox",
    title: "Combobox",
    summary: "Search a list and select a value.",
    description: "Filter a list by typing, then commit a single selection with Enter.",
    props: [
      ["items", "string[]", "Required"],
      ["value", "string | null", "—"],
      ["onValueChange", "(value) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "date-picker",
    title: "DatePicker",
    summary: "Choose a date from a calendar.",
    description:
      "Choose a date in a calendar popup. Use the arrow keys to move between days and Page Up or Page Down to change months. Press Enter to select.",
    props: [
      ["value", "YYYY-MM-DD", "—"],
      ["defaultValue", "YYYY-MM-DD", "—"],
      ["onValueChange", "(date: string) => void", "—"],
      ["placeholder", "string", "Choose date"],
      ["min", "YYYY-MM-DD", "—"],
      ["max", "YYYY-MM-DD", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "date-range-picker",
    title: "DateRangePicker",
    summary: "Filter analytics by a time window.",
    description:
      "Pick a preset, enter a duration like 3h, or select two dates and edit the times. Apply commits the range. Escape discards edits.",
    props: [
      ["value", "{ minutes: number } | { start: Date, end: Date }", "—"],
      ["defaultValue", "DateRange", "{ minutes: 1440 }"],
      ["onValueChange", "(range: DateRange) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "field",
    title: "Field",
    summary: "Connect a label, control and error message.",
    description:
      "Connect a visible label and optional message to a control. Spread the attributes from the child function onto the input.",
    props: [
      ["label", "string", "Required"],
      ["hint", "string", "—"],
      ["error", "string", "—"],
      ["children", "(attributes) => ReactNode", "Required"],
    ],
    group: "Forms",
  },
  {
    slug: "input-area",
    title: "InputArea",
    summary: "Write or edit several lines of text.",
    description: "Collect several lines of text and let the reader resize the field vertically.",
    props: [
      ["rows", "number", "3"],
      ["placeholder", "string", "—"],
      ["maxLength", "number", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "input-group",
    title: "InputGroup",
    summary: "Add context before or after an input.",
    description:
      "Attach a prefix or suffix to a single input while keeping focus visible around the group.",
    props: [
      ["start", "ReactNode", "—"],
      ["end", "ReactNode", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Forms",
  },
  {
    slug: "radio",
    title: "Radio",
    summary: "Choose one of several options.",
    description: "Offer mutually exclusive choices by giving each native radio the same name.",
    props: [
      ["name", "string", "—"],
      ["label", "ReactNode", "—"],
      ["value", "string", "—"],
      ["defaultChecked", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "select",
    title: "Select",
    summary: "Choose a value from a list.",
    description: "Choose an option with the mouse or arrow keys. Press Enter to confirm.",
    props: [
      ["children", "option | optgroup", "—"],
      ["multiple", "boolean (native list)", "false"],
      ["popupClassName", "string", "—"],
      ["value", "string", "—"],
      ["onValueChange", "(value: string) => void", "—"],
      ["defaultValue", "string", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "sensitive-input",
    title: "SensitiveInput",
    summary: "Mask or reveal a private value.",
    description:
      "Mask text until the user chooses to reveal it. This changes only how the value is displayed.",
    props: [
      ["defaultValue", "string", "—"],
      ["disabled", "boolean", "false"],
      ["autoComplete", "string", "—"],
    ],
    group: "Forms",
  },
  {
    slug: "slider",
    title: "Slider",
    summary: "Adjust a value within a range.",
    description: "Adjust a number within a range using the pointer or arrow keys.",
    props: [
      ["min", "number", "0"],
      ["max", "number", "100"],
      ["step", "number", "1"],
      ["defaultValue", "number", "—"],
    ],
    group: "Forms",
  },
  {
    slug: "switch",
    title: "Switch",
    summary: "Toggle a setting on or off.",
    description:
      "Turn a setting on or off. A native checkbox provides focus, form submission and Space key behavior.",
    props: [
      ["label", "ReactNode", "—"],
      ["checked", "boolean", "—"],
      ["defaultChecked", "boolean", "false"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "tag-input",
    title: "TagInput",
    summary: "Enter and remove individual tags.",
    description:
      "Create tags with Enter or a comma. Backspace in an empty field removes the last tag.",
    props: [
      ["tags", "string[]", "—"],
      ["defaultTags", "string[]", "[]"],
      ["onTagsChange", "(tags) => void", "—"],
      ["disabled", "boolean", "false"],
    ],
    group: "Forms",
  },
  {
    slug: "breadcrumbs",
    title: "Breadcrumbs",
    summary: "Show the path to the current page.",
    description:
      "Show a path of parent links and a current page. Omit the final href for a plain text label.",
    props: [
      ["items", "{ label, href? }[]", "Required"],
      ["aria-label", "string", "Breadcrumbs"],
    ],
    group: "Navigation",
  },
  {
    slug: "command-palette",
    title: "CommandPalette",
    summary: "Find and run commands from the keyboard.",
    description:
      "Search actions in a modal. Use Up and Down to move the selection, Enter to run it and Escape to cancel.",
    props: [
      ["commands", "{ label, run }[]", "Required"],
      ["children", "ReactNode", "Find a command"],
    ],
    group: "Navigation",
  },
  {
    slug: "dropdown",
    title: "Dropdown",
    summary: "Open a menu of actions.",
    description: "Open an action menu with arrow navigation, typeahead and focus restoration.",
    props: [
      ["items", "{ label, onSelect, disabled? }[]", "Required"],
      ["selected", "string", "—"],
      ["children", "ReactNode", "Selected label"],
    ],
    group: "Navigation",
  },
  {
    slug: "pagination",
    title: "Pagination",
    summary: "Move between pages of results.",
    description:
      "Jump to either end or type a page number. Enter or leaving the field applies the nearest valid page. Escape cancels the edit.",
    props: [
      ["pages", "number", "Required"],
      ["page", "number", "—"],
      ["defaultPage", "number", "1"],
      ["onPageChange", "(page) => void", "—"],
    ],
    group: "Navigation",
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    summary: "Group navigation links in a side panel.",
    description:
      "Group destination links under a navigation heading. Pass the active href to mark the current page.",
    props: [
      ["heading", "string", "Navigation"],
      ["links", "{ label, href }[]", "Required"],
      ["current", "string", "—"],
    ],
    group: "Navigation",
  },
  {
    slug: "table-of-contents",
    title: "TableOfContents",
    summary: "Jump to a section of the current page.",
    description:
      "Display a section index. Pass the current location as the user moves through the document.",
    props: [
      ["heading", "string", "On this page"],
      ["links", "{ label, href }[]", "Required"],
      ["current", "string", "—"],
    ],
    group: "Navigation",
  },
  {
    slug: "tabs",
    title: "Tabs",
    summary: "Switch between related views.",
    description:
      "Switch between named panels. Move among tabs with arrow keys and select a tab with Enter or Space.",
    props: [
      ["label", "string", "Required"],
      ["items", "{ id, label, content, disabled? }[]", "Required"],
      ["value", "string", "—"],
      ["defaultValue", "string", "—"],
      ["onValueChange", "(id) => void", "—"],
    ],
    group: "Navigation",
  },
  {
    slug: "toolbar",
    title: "Toolbar",
    summary: "Keep related controls in one row.",
    description:
      "Group actions into one keyboard stop. Arrow keys move between enabled buttons. Set pressed for toggle buttons.",
    props: [
      ["label", "string", "Required"],
      ["items", "{ label, onClick, pressed?, disabled? }[]", "Required"],
    ],
    group: "Navigation",
  },
  {
    slug: "banner",
    title: "Banner",
    summary: "Highlight an important message.",
    description:
      "Call attention to a message in context. Danger messages use an alert, and other tones use a polite status.",
    props: [
      ["tone", "info | success | warning | danger", "info"],
      ["heading", "string", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Feedback",
  },
  {
    slug: "layer-dialog",
    title: "LayerDialog",
    summary: "Open a secondary panel over the page.",
    description:
      "Present a labelled modal with a raised content area and optional footer. Use open and onOpenChange to control it.",
    props: [
      ["trigger", "ReactElement", "Required"],
      ["heading", "string", "Required"],
      ["open", "boolean", "—"],
      ["onOpenChange", "(open) => void", "—"],
      ["footer", "ReactNode", "—"],
    ],
    group: "Feedback",
  },
  {
    slug: "loader",
    title: "Loader",
    summary: "Indicate that work is in progress.",
    description:
      "Indicate background work. The status label remains accessible when visually hidden.",
    props: [
      ["label", "string", "Loading"],
      ["showLabel", "boolean", "false"],
    ],
    group: "Feedback",
  },
  {
    slug: "meter",
    title: "Meter",
    summary: "Show how much of a limit is in use.",
    description: "Show a measurement relative to its limits. Use a label that includes the units.",
    props: [
      ["label", "string", "Required"],
      ["value", "number", "Required"],
      ["min", "number", "0"],
      ["max", "number", "100"],
    ],
    group: "Feedback",
  },
  {
    slug: "popover",
    title: "Popover",
    summary: "Show extra details beside a trigger.",
    description:
      "Reveal secondary content in a floating panel. Click outside or press Escape to dismiss it.",
    props: [
      ["popupLabel", "string", "Trigger text"],
      ["content", "ReactNode", "Required"],
      ["side", "top | right | bottom | left", "top"],
      ["children", "ReactNode", "—"],
    ],
    group: "Feedback",
  },
  {
    slug: "skeleton-line",
    title: "SkeletonLine",
    summary: "Reserve space while text loads.",
    description:
      "Reserve space for loading content. The placeholder stays out of the accessibility tree.",
    props: [["className", "string", "—"]],
    group: "Feedback",
  },
  {
    slug: "toast",
    title: "Toast",
    summary: "Confirm an action with a brief message.",
    description:
      "Show a dismissible notification. Hovering or focusing pauses dismissal. Set duration to zero for persistent messages.",
    props: [
      ["tone", "info | success | danger", "info"],
      ["duration", "number", "5000"],
      ["onDismiss", "() => void", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Feedback",
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    summary: "Explain a control on hover or focus.",
    description:
      "Offer a short explanation on hover or keyboard focus. Keep interactive content in a Popover.",
    props: [
      ["content", "ReactNode", "Required"],
      ["side", "top | right | bottom | left", "top"],
      ["children", "ReactNode", "—"],
    ],
    group: "Feedback",
  },
  {
    slug: "clipboard-text",
    title: "ClipboardText",
    summary: "Display text with a copy action.",
    description:
      "Copy a full value even when the visible text is truncated. A live status announces success or failure.",
    props: [
      ["text", "string", "Required"],
      ["disabled", "boolean", "false"],
    ],
    group: "Content",
  },
  {
    slug: "code-highlighted",
    title: "CodeHighlighted",
    summary: "Show code with syntax highlighting.",
    description:
      "Highlight strings, keywords, numbers and line comments in short JavaScript or JSON excerpts. Renders text without injecting HTML.",
    props: [["code", "string", "Required"]],
    group: "Content",
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    summary: "Expand or hide supporting details.",
    description:
      "Show and hide content with the native details element. The summary is keyboard accessible.",
    props: [
      ["summary", "ReactNode", "Required"],
      ["open", "boolean", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Content",
  },
  {
    slug: "empty",
    title: "Empty",
    summary: "Explain what to do when a list is empty.",
    description: "Explain why a view has no results and offer a recovery action as a child.",
    props: [
      ["heading", "string", "Required"],
      ["description", "string", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Content",
  },
  {
    slug: "inline-copy-text",
    title: "InlineCopyText",
    summary: "Copy a value within a line of text.",
    description:
      "Embed a short, copyable value in a sentence. The control uses the browser clipboard.",
    props: [
      ["text", "string", "Required"],
      ["disabled", "boolean", "false"],
    ],
    group: "Content",
  },
  {
    slug: "layer-card",
    title: "LayerCard",
    summary: "Group information on a raised surface.",
    description: "Separate a heading and optional action from the content with two surface levels.",
    props: [
      ["heading", "ReactNode", "Required"],
      ["action", "ReactNode", "—"],
      ["children", "ReactNode", "—"],
    ],
    group: "Content",
  },
  {
    slug: "chart",
    title: "Chart",
    summary: "Compare values across categories.",
    description:
      "Frame a custom visualization in a figure with a visible caption. Supply accessible chart content as children.",
    props: [
      ["caption", "string", "Required"],
      ["children", "ReactNode", "—"],
    ],
    group: "Charts",
  },
  {
    slug: "timeseries-chart",
    title: "TimeseriesChart",
    summary: "Track values over time.",
    description:
      "Plot measurements in time order with evenly spaced samples. Each point also appears in a screen reader list.",
    props: [
      ["label", "string", "Required"],
      ["metric", "string | number", "—"],
      ["points", "{ time, value }[]", "Required"],
    ],
    group: "Charts",
  },
  {
    slug: "sankey-chart",
    title: "SankeyChart",
    summary: "Show how quantities flow between groups.",
    description:
      "Compare the magnitude of flows between two sets of nodes. Band width is proportional to the positive value of each link.",
    props: [
      ["label", "string", "Required"],
      ["links", "{ from, to, value }[]", "Required"],
    ],
    group: "Charts",
  },
  {
    slug: "resource-list",
    title: "ResourceList",
    summary: "Browse a list of resources.",
    description:
      "Add an icon, details or an action to each row. Supply an href to turn the resource name into a link.",
    props: [["items", "{ id, name, href?, icon?, detail?, action? }[]", "Required"]],
    group: "Blocks",
  },
  {
    slug: "delete-resource",
    title: "DeleteResource",
    summary: "Confirm removal by typing a resource name.",
    description:
      "Require an exact name match before calling onConfirm. A rejected promise keeps the dialog open for a retry.",
    props: [
      ["resource", "string", "Required"],
      ["onConfirm", "() => void | Promise<void>", "Required"],
      ["children", "ReactNode", "Delete resource"],
    ],
    group: "Blocks",
  },
];

export const vercelOnly: Omit<ComponentDoc, "Preview" | "usage">[] = [
  {
    slug: "status-filter",
    title: "StatusFilter",
    group: "Deployments",
    summary: "Filter deployments by one or more statuses.",
    description:
      "Toggle statuses without closing the menu. Use the arrow keys and Space to change the selection, then Escape to return to the trigger. An empty selection hides every deployment.",
    props: [
      ["value", "DeploymentStatus[]", "Required"],
      ["onValueChange", "(statuses) => void", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
];

export const originals: Omit<ComponentDoc, "Preview" | "usage">[] = [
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
];
