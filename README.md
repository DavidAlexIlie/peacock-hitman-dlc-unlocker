# Peacock HITMAN DLC Unlocker

A Peacock mod that unlocks HITMAN World of Assassination DLC content on Steam and Epic Games.

**Requires Windows and Peacock v8.11.0.** The mod uses a fixed list of DLCs, so content released after this version may not be included.

## Installation

1. Download **Peacock-v8.11.0.zip** from the [Peacock v8.11.0 release](https://github.com/thepeacockproject/Peacock/releases/tag/v8.11.0) and extract it.
2. [Download the mod](https://github.com/DavidAlexIlie/peacock-hitman-dlc-unlocker/archive/refs/heads/main.zip) and extract it.
3. Close HITMAN and Peacock if they are running.
4. Drag the extracted **Peacock-v8.11.0** folder onto **Install Mod.cmd** in the mod folder. Wait for the success message.
5. In the Peacock folder, open `options.ini` and set `updateChecking=false`.
6. Run `Start Server.cmd` and `PeacockPatcher.exe` from the Peacock folder, then launch HITMAN.

The installer only works with an unmodified Windows release of Peacock v8.11.0. If installation fails, extract a fresh copy of that version and try again.

## Keep your progress

If you already use Peacock, close the game and server, then copy `userdata` and `contractSessions` from your old Peacock folder into the new one. Back up both folders first: copying them replaces matching files and does not merge progress. See [Peacock's update guide](https://thepeacockproject.org/wiki/intel/updating/) for more information.

## Known limitations

- Official server contract lookup, search, and hits-category fetching are unavailable with this mod.
- Your progress is saved locally in Peacock. Syncing progress from the official servers overwrites your Peacock progress; it does not merge the two.

## Uninstall

Close Peacock, delete `chunk0.js` from the Peacock folder, then rename `chunk0.js.v8.11.0-original` to `chunk0.js`.

## Credits and license

Based on [The Peacock Project v8.11.0](https://github.com/thepeacockproject/Peacock/tree/3bc518cba4be09f0bcf9a13c2dfe603e9333476e), licensed under [AGPL-3.0](LICENSE). The mod is not affiliated with or endorsed by the Peacock Project or IO Interactive. Third-party notices are available [here](THIRDPARTYNOTICES.txt).
