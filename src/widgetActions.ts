import { LaunchType, launchCommand, open } from "@raycast/api";
import { WidgetFeed } from "./widgetFeeds";

/** Where the card goes when its Browse command can't be launched. */
export const PUBLICO_HOME = "https://www.publico.pt";

/**
 * Open the feed's Browse command. `launchCommand` rejects when the user has
 * disabled that command, so fall back to Público in the browser rather than
 * leave the card's main action doing nothing.
 */
export async function openBrowseCommand(feed: WidgetFeed): Promise<void> {
  try {
    await launchCommand({
      name: feed.browseCommand,
      type: LaunchType.UserInitiated,
    });
  } catch {
    await open(PUBLICO_HOME);
  }
}
