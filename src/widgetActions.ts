import { LaunchType, launchCommand, open } from "@raycast/api";
import { WidgetFeed } from "./widgetFeeds";

/**
 * Open the feed's Browse command. `launchCommand` rejects when the user has
 * disabled that command, so fall back to the feed's page on publico.pt rather
 * than leave the card's main action doing nothing.
 */
export async function openBrowseCommand(feed: WidgetFeed): Promise<void> {
  try {
    await launchCommand({
      name: feed.browseCommand,
      type: LaunchType.UserInitiated,
    });
  } catch {
    await open(feed.webUrl);
  }
}
