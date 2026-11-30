# Peacock WOA DLC Unlocker

Hitman: World of Assassination DLC Unlocker — a Peacock mod. This installer ports the supplied v8.9.1 mod's behavior to **Peacock v8.11.0 for Windows**.

It uses the original Peacock release, checks its exact SHA-256, and applies 17 verified changes. The resulting server identifies itself as `8.11.0-crack`. It returns fixed Steam and Epic entitlement lists, recognizes the Steam demo as H3, and skips official-server authentication and several official contract requests. As a result, official contract lookup, search, and hits-category fetching are unavailable through those paths. Peacock progress remains local.

## Install

1. Download and extract **Peacock-v8.11.0.zip** from the [official v8.11.0 release](https://github.com/thepeacockproject/Peacock/releases/tag/v8.11.0).
2. Download this repository via **Code → Download ZIP** and extract it.
3. Close Peacock and HITMAN. Drag the extracted Peacock folder (the folder containing `chunk0.js` and `nodedist`) onto **Install Mod.cmd**. The official release's bundled Node.js runs the installer.
4. Open Peacock's `options.ini` and set `updateChecking=false`, matching the tested configuration.
5. Run `Start Server.cmd` and `PeacockPatcher.exe` from the Peacock folder, then launch the game.

The installer creates `chunk0.js.v8.11.0-original` before applying the mod. It checks every patch and the final output hash. To uninstall, close Peacock and replace `chunk0.js` with that backup. The installer will refuse to patch a different release or a previously modified bundle.

Alternatively, run `node install.cjs "C:\\path\\to\\Peacock-v8.11.0"` with Node.js 22.

## Existing progress

Back up both installations first. With the game and servers closed, copy `userdata` and `contractSessions` from your old Peacock folder into the new one. These are separate copies; copying over a profile replaces it and does not merge progress. Peacock's [update guide](https://thepeacockproject.org/wiki/intel/updating/) explains the upgrade procedure. Do not use official progress transfer to merge Peacock progress: it overwrites the current Peacock profile.

Do not upload your `userdata`, `contractSessions`, or `logs` to a public repository.

## Compatibility and verification

- Official Windows v8.11.0 `chunk0.js` SHA-256: `327d5f9c610266c6f49400b0098f4e3b22cc6372499feF0919ebf04f587ede7d`.
- Patched bundle SHA-256: `c72449b6abace1a51b4f021f1f42d283bd85a8b0a2130f5dc1e5f8babed19c2d`.
- The bundle passes Node syntax validation; targeted tests exercise the modified authentication, entitlement, contract and demo-routing behavior. The author has also reported that the mod works in game.
- The fixed entitlement lists reflect the original mod and do not automatically include future DLC. This patch is tied to v8.11.0, not newer Peacock releases.
- This project is independent of and not endorsed by the Peacock Project or IO Interactive.

## Source and licenses

Peacock is licensed under the [GNU Affero General Public License v3](LICENSE). The exact upstream source corresponding to v8.11.0 is [tag v8.11.0, commit 3bc518cba4be09f0bcf9a13c2dfe603e9333476e](https://github.com/thepeacockproject/Peacock/tree/3bc518cba4be09f0bcf9a13c2dfe603e9333476e); its build scripts and instructions are in that source tree. The mod's actual changes to the distributed bundle are recorded in [patch.json](patch.json), with the application script in [install.cjs](install.cjs). `THIRDPARTYNOTICES.txt` preserves the notices from the supplied upstream distribution; other upstream components may carry their own notices.

The earlier v8.9.1 mod's original author and source are unknown. This port reproduces its observed behavior. It has not been rebuilt from modified TypeScript, and the precise corresponding-source obligations for distribution of this generated-bundle patch have not been independently reviewed.
