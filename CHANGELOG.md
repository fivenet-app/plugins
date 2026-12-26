# Changelog

All notable changes to this project will be documented in this file.

## [1.10.1] - 2026-12-26

## [1.10.0] - 2026-12-26

### 🚀 Features

- *(fivem)* Add language switcher moda
- *(fivem)* Clarify account flows and add browser demos

### 🐛 Bug Fixes

- *(postcss)* Update internal plugins
- *(ui)* Adjust tablet colors

## [1.9.0] - 2026-11-30

### 🚀 Features

- *(ui)* Satbilize nuxt build output
- *(fivem)* Add tablet navigation helpers and update requirements
- *(fivem)* Migrate property helpers to dynamic properties

### 🐛 Bug Fixes

- *(fivem)* Cleanup files list after nuxt build output stabilization
- *(fivem)* Stabilize tablet input focus handling
- Bump fivenet version requirement in readme
- *(nui)* Improve input event handling
- *(fivem)* Restore Vue ESLint dependencies

## [1.8.0] - 2026-08-31

### 🚀 Features

- *(fivem)* Add shared localization support
- *(fivem-ui)* Localize plugin UI
- *(fivem)* Support source user attribution for props updates

### 🐛 Bug Fixes

- Upgrade nodejs to 24.15.0

## [1.7.2] - 2026-08-19

### 🐛 Bug Fixes

- *(fivem)* Server_scripts list missing tokemgmt.lua file

## [1.7.1] - 2026-08-18

### 🐛 Bug Fixes

- Handle escape key for "outer" table
- *(fivem)* Server_scripts loading client cmds and not server cmds
- *(fivem)* Fxmanifest tab vs space indent
- *(fivem)* Remove yarn dep and update readme to point to release builds

## [1.7.0] - 2026-08-04

### 🚀 Features

- Add marker exports
- Update to nuxt ui v4
- Add GetHexColorFromBlipColor to convert blip color to hex code
- Add convars for override and clear data on start
- Update to fivenet api v2026.7.3
- Use UPinInput for registration token
- Add GetUserProps api call

### 🐛 Bug Fixes

- Add export to mark user for sync
- LastCharID request fields
- Add postcss-preset-env for fivem ui
- Issues caused by nuxt ui v4 update
- Mark sync api token convar as CV_PASSWORD
- Build issue caused by not targeting cjs
- Improve config validation and cleanup convars
- Add CloseUserDispatches usage example
- Improve color polyfills and cleanup tabllet border

## [1.6.3] - 2026-07-21

### 🐛 Bug Fixes

- Add basic fivenet_get_status command
- Remove double prefix from js/ts logger

## [1.6.2] - 2026-07-21

### 🐛 Bug Fixes

- *(fivem)* Cleanup js/ts logger
- Remove unused server config option UserProps
- Add openURLInWindow nui message/handler
- Add debug enabled check for debug logs in api client path

## [1.6.1] - 2026-07-20

### 🐛 Bug Fixes

- Esx licenses identifier vs source handling
- *(fivem)* Resolve ESX event player payloads portably

## [1.6.0] - 2026-07-18

### 🚀 Features

- *(fivem)* Add configurable logging

## [1.5.0] - 2026-07-17

### 🚀 Features

- Add user identifier to db id cache
- Refine tablet input handling

### 🐛 Bug Fixes

- Add yarn to nix flake
- SetLastCharID call not using identifier (ESX)
- Re-add missing client setup on resource start
- Tighten esx event tracking helpers
- Keep tablet open state in sync
- *(api)* Normalize protobuf requests before send

## [1.4.0] - 2026-07-09

### 🚀 Features

- Add nix flake

### 🐛 Bug Fixes

- Adjust hero background color and add recommended extension
- Update CheckIfPlayerHidden comment
- Update .gitignore
- Add dispatch not transforming jobs argument as needed by the api

## [1.3.0] - 2026-05-03

### 🚀 Features

- Add new api methods of fivenet v2026.4.0

### 🐛 Bug Fixes

- Only send user locations when not empty
- Use cid + license instead of cid + citizenid for qbcore unique identifier

## [1.2.0] - 2026-03-14

### 🐛 Bug Fixes

- Release-it + changelog.sh script issues

## [1.1.4] - 2026-01-13

### 🐛 Bug Fixes

- Improve error logging to include more info
- Git-cliff config being outdated
- Add missing step 1 from plugin readme
- Ensure .yarn.installed is newer than package.json

## [1.1.3] - 2026-01-11

### 🐛 Bug Fixes

- Uselogger composable type check
- Update nodejs to v24

## [1.1.1] - 2025-10-01

### 🐛 Bug Fixes

- Fxmanifest.lua version
- Add fxmanifest.lua bump to release-it config

## [1.1.0] - 2025-10-01

### 🚀 Features

- Update config comments and fix lastCharId
- Add basic update check to fivem plugin
- Introduce multi job dispatches
- Add exports documentation

### 🐛 Bug Fixes

- Add fivenet:createDispatchFromClient to handle source on
- Qbcore issues with dispatch creation and add more disable control
- Add basic install and update sections

## [1.0.2] - 2025-05-24

### 🐛 Bug Fixes

- Update to use fivenet v2025.5.3

### ⚙️ Miscellaneous Tasks

- Fix release-it clearing the changelog due to no git history being

## [1.0.1] - 2025-05-24

### 🚀 Features

- Update to use v2025.5.2 fivenet api changes

## [1.0.0] - 2025-05-19

### 🚀 Features

- Add fivem plugin files
- Add registrationToken query param for account creation
- Add updated timeclock handling logic
- Redesign plugin to use nuxt for the ui
- Add fivem plugin screenshots
- Adjust design based on feedback
- Update fivem plugin screenshots
- Add grpc api
- Use new UserActivity data format instead of oldValue/newValue
- Continue replacement of mysql with api calls
- Add timeclock and char transfer api calls
- Add multi-framework logic for esx and qbcore support
- Add client side createDispatch export
- Add basic plugin build ci

### 🐛 Bug Fixes

- Load anim dict function being on server side
- Calculate spent time on timeclock "end"
- Tsconfig
- Username/registration token input field width not being the same
- Further clean up build code
- Remove webpack as a dependency
- Add comment for config option
- Changed account-management translations
- Update fxmanifest deps and scripts
- Remove webpack task
- Tablet object issue
- Tabletfix nui type
- Move getLicenseFromIdentifier func to functions.lua
- Char id tracking option missing
- Default api host
- Grpc secure connection issue
- Adjust timeclock track
- Call to getPlayerUniqueIdentifier in tracking.lua
- Issues with qbcore integration
- Export issue
- Adjust tracking logic for on duty event
- Add error logging
- Correct jobsuseractivity data type
- Correct data being wrapped twice in some cases due to grpc
- Correct jobsUserActivity fields
- Add oneOfKind field where it was missing
- Don't wrap nil data
- Correctly exclude folders in release zip

<!-- generated by git-cliff -->
