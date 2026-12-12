import { describe, it, expect, vi, beforeEach } from "vitest";

// vi.mock is hoisted above every const, so the shared mocks go through
// vi.hoisted (see preferences.test.ts for the same pattern).
const { launchCommand, open } = vi.hoisted(() => ({
  launchCommand: vi.fn(async () => {}),
  open: vi.fn(async () => {}),
}));

vi.mock("@raycast/api", () => ({
  LaunchType: { UserInitiated: "userInitiated" },
  launchCommand,
  open,
}));

vi.mock("../api/client", () => ({}));

import { openBrowseCommand } from "../widgetActions";
import { resolveWidgetFeed } from "../widgetFeeds";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("openBrowseCommand", () => {
  it("launches the feed's Browse command, user initiated", async () => {
    await openBrowseCommand(resolveWidgetFeed("desporto"));
    expect(launchCommand).toHaveBeenCalledWith({
      name: "section-desporto",
      type: "userInitiated",
    });
    expect(open).not.toHaveBeenCalled();
  });

  it("opens the feed's page on Público when the command can't launch", async () => {
    // launchCommand rejects when the command does not exist or is disabled.
    launchCommand.mockRejectedValueOnce(new Error("Command is disabled"));
    await expect(
      openBrowseCommand(resolveWidgetFeed("desporto")),
    ).resolves.toBeUndefined();
    expect(open).toHaveBeenCalledWith("https://www.publico.pt/desporto");
  });
});
