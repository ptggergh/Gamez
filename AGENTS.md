# Gamez release notes

When publishing an update to a game on Gamez, include its Discover strip entry in the same release.

- In `arcade/updates.js`, put the newest entry first in `gameUpdates`. Use the catalog ID from `arcade/games.js` and the release date.
- For a major update, give it a title and short, specific, spoiler-free lines. Start with an intriguing hook and cover the features players will find. The strip rotates the lines and the notes dialog shows them together.
- For a minor patch, supply just the ID and date. The strip supplies the exact wording “minor bug fixes and additions”.
- Set that game's `gameRevisions` value to the first 12 characters of the new Git tree SHA for its folder or the blob SHA for a standalone HTML game. This keeps the automatic patch check from duplicating the new entry. Refresh the `updates.js` version in the homepage script URL for the release.
