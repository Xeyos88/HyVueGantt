# Changelog

All notable changes to this project will be documented in this file.

---

## [v5.3.4](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.4) (2026-12-14)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.3.3...v5.3.4)



**🐛 Fix:**

- **deps:** patch vulnerable dependencies and raise minimum peer versions

## [v5.3.3](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.3) (2026-10-21)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.3.2...v5.3.3)



**🐛 Fix:**

- **timeaxis:** prevent hourly axis freeze during DST fallback

## [v5.3.2](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.2) (2026-09-29)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.3.1...v5.3.2)



**🐛 Fix:**

- **release:** prepare Gantt 5.3.2 and guard npm publishing

## [v5.3.2](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.2) (2026-09-29)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.3.1...v5.3.2)



**🐛 Fix:**

- **release:** prepare Gantt 5.3.2 and guard npm publishing

## [v5.3.1](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.1) (2026-07-15)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.3.0...v5.3.1)



**🐛 Fix:**

- migrate xlsx dependency to @e965/xlsx and implement lazy loading for Excel export

## [v5.3.0](https://github.com/Xeyos88/HyVueGantt/tree/v5.3.0) (2026-07-08)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.2.1...v5.3.0)



**✨ New Features:**

- configurable time precision, go-to-date navigation, and timeaxis alignment fixes

**♻️ Refactoring:**

- standardize time-to-pixel mapping using sub-pixel precision and nominal unit durations

**🐛 Fix:**

- add fixed precision prop, update docs, fixed github bugs

## [v5.2.1](https://github.com/Xeyos88/HyVueGantt/tree/v5.2.1) (2026-06-11)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.2.0...v5.2.1)



**📚 Documentation:**

- update docs

**🐛 Fix:**

- update dependencies, fix vulnerabilities, and add min and max zoom limits

## [v5.2.0](https://github.com/Xeyos88/HyVueGantt/tree/v5.2.0) (2026-04-09)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.1.0...v5.2.0)



**✨ New Features:**

- expose group expansion state and chart restoration methods via component API

## [v5.1.0](https://github.com/Xeyos88/HyVueGantt/tree/v5.1.0) (2026-03-19)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.5...v5.1.0)



**✨ New Features:**

- **gantt:** implement explicit start/end dates for group rows

## [v5.0.5](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.5) (2026-03-17)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.4...v5.0.5)



**♻️ Refactoring:**

- `hasAnyGroup` now correctly identifies groups by checking for non-empty child arrays.

**🐛 Fix:**

- **groups:** improve handling of empty child arrays in group rows

## [v5.0.4](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.4) (2026-03-10)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.3...v5.0.4)

**🐛 Fix:**

- emit click-timeaxis-event when a timeaxis event is clicked and adjust chart layout.

## [v5.0.3](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.3) (2026-03-06)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.2...v5.0.3)

**✨ New Features:**

- **highlighting:** add custom date range highlighting

## [v5.0.2](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.2) (2026-03-05)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.1...v5.0.2)

**♻️ Refactoring:**

- **dom:** add optional chaining for safer element access

**📚 Documentation:**

- update documentation for canZoomIn and canZoomOut capabilities

**🐛 Fix:**

- constrain `baseUnitWidth` to a range between 20 and 50.
- **zoom:** expose canZoomIn/canZoomOut and fix precision bounds

## [v5.0.1](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.1) (2026-02-23)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v5.0.0...v5.0.1)

**🐛 Fix:**

- horizontal scroll while scrolling in the Y axis
- Streamline slot rendering logic across components, improve label column title handling, and update terser configuration.
- **slots:** conditionally forward slots inside v-for loops to prevent Vue non-function slot warnings
- **slots:** conditionally render slots to resolve vue non-function value warnings

## [v5.0.0](https://github.com/Xeyos88/HyVueGantt/tree/v5.0.0) (2026-02-09)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v4.2.1...v5.0.0)

**✨ New Features:**

- upgrade dependencies to latest major versions

### Note

#### BREAKING CHANGES

- upgrade dependencies to latest major versions

## [v4.2.1](https://github.com/Xeyos88/HyVueGantt/tree/v4.2.1) (2025-09-28)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v4.2.0...v4.2.1)

**🐛 Fix:**

- Fixed warning in gantt bar for multiple root elements

## [v4.2.0](https://github.com/Xeyos88/HyVueGantt/tree/v4.2.0) (2025-09-12)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v4.1.0...v4.2.0)

**♻️ Refactoring:**

- 30% reduction in package size

**✨ New Features:**

- Added label for group bars
- Planned bars
- Status on group expansion made accessible

**🐛 Fix:**

- ensure closeImporter method emits to parent for proper two-way binding
- Export with custom commands slot

## [v4.1.0](https://github.com/Xeyos88/HyVueGantt/tree/v4.1.0) (2025-08-28)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v4.0.0...v4.1.0)

**✨ New Features:**

- Auto scroll in current day

## [v4.0.0](https://github.com/Xeyos88/HyVueGantt/tree/v4.0.0) (2025-07-23)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.9.0...v4.0.0)

**⚠ BREAKING CHANGES:**

- The pointer-marker-tooltips slot now provides a hitBars object that does not contain the properties of style

**♻️ Refactoring:**

- Package size reduced by 80%!!!

### Note

#### BREAKING CHANGES

- Package size reduced by 80%!!!

## [v3.9.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.9.0) (2025-07-13)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.8.1...v3.9.0)

**✨ New Features:**

- Tick for range selection and tooltip

## [v3.8.1](https://github.com/Xeyos88/HyVueGantt/tree/v3.8.1) (2025-06-11)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.8.0...v3.8.1)

**🐛 Fix:**

- Dayjs plugins initialization

## [v3.8.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.8.0) (2025-06-04)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.7.0...v3.8.0)

**✨ New Features:**

- Bar definition event
- Connection label
- Different relation type for connections FS, FF, SS, SF

**📚 Documentation:**

- Update documentations

## [v3.7.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.7.0) (2025-05-16)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.6.0...v3.7.0)

**✨ New Features:**

- Added holiday and event tooltip slots
- Base unit width for lower unit in timeaxis and default zoom level added as props
- Slot dedicated for bar in row group
- Slot dedicated for label in row group

**📚 Documentation:**

- Demo slots updated
- Slots documentation update

**🐛 Fix:**

- Timeaxis event slot

## [v3.6.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.6.0) (2025-05-01)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.5.0...v3.6.0)

**✨ New Features:**

- Import data from file

## [v3.5.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.5.0) (2025-04-03)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.4.0...v3.5.0)

**✨ New Features:**

- Export Gantt in: pdf, png, svg and excel

**📚 Documentation:**

- Update documentation

## [v3.4.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.4.0) (2025-03-14)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.3.0...v3.4.0)

**✨ New Features:**

- change tooltip position depending on chart position on page
- Events time axis
- MVP pointer marker

**🐛 Fix:**

- Mismatched variable name

## [v3.3.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.3.0) (2025-02-26)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.1.2...v3.3.0)

**✨ New Features:**

- Bar label editable

**🐛 Fix:**

- conflict when using uuid with, the ID is sanitized without harming the data

## [v3.1.2](https://github.com/Xeyos88/HyVueGantt/tree/v3.1.2) (2025-02-24)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.1.1...v3.1.2)

**🐛 Fix:**

- Creation connection with group bars

## [v3.1.1](https://github.com/Xeyos88/HyVueGantt/tree/v3.1.1) (2025-02-17)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.1.0...v3.1.1)

**🐛 Fix:**

- Interaction with progress with active connection drawing

## [v3.1.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.1.0) (2025-02-15)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v3.0.0...v3.1.0)

**✨ New Features:**

- Deletion of connetions
- Percentage progress for bar
- Runtime connection creation
- UTC support for current time

## [v3.0.0](https://github.com/Xeyos88/HyVueGantt/tree/v3.0.0) (2025-01-31)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v2.2.0...v3.0.0)

**📚 Documentation:**

- Advanced demo slots
- Advanced Gantt Demo
- fix some docs
- Update changelog

**⚠ BREAKING CHANGES:**

- The commands slot now totally replaces the command area, exposing all useful methods

**🐛 Fix:**

- Chart and label misalignment with timeaxis hide
- Expand and Collapse all buttons disabled status
- Reactivity of defaultConnections props
- Reactivity of enableMinutes prop
- Reactivity of enableRowDragAndDrop prop
- Reactivity of labelResizable prop
- Reactivity of locale and holiday props
- Reactivity of precision prop
- Reactivity of sortable prop

**✨ New Features:**

- History managment by keyboard
- History mode, undo and redo of actions
- Label column section resizable
- With grouped rows the commands now contain the functions expand all or collapse all

## [v2.2.0](https://github.com/Xeyos88/HyVueGantt/tree/v2.2.0) (2025-01-25)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v2.1.0...v2.2.0)

**🐛 Fix:**

- added uuid package for cryopto replacement
- Bundle movement for bars in groups
- pushOnOverlap and pushOnConnect for bars in group

**✨ New Features:**

- Gantt connections with bar groups
- Marker connection definition. 3 types none, bidirectional and forward
- Mobile event support

## [v2.1.0](https://github.com/Xeyos88/HyVueGantt/tree/v2.1.0) (2025-01-21)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v2.0.0...v2.1.0)

**✨ New Features:**

- Drag and drop rows

## [v2.0.0](https://github.com/Xeyos88/HyVueGantt/tree/v2.0.0) (2025-01-15)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.6.0...v2.0.0)

**Features:**

- Added slot for column label row value

**Bug Fixes:**

- border, interaction between grid and hover on highlight
- Exposed event interface
- Slot label-column-title
- Update positions of bar connections with groups

## [v1.6.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.6.0) (2025-01-11)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.5.0...v1.6.0)

**Features:**

- Row grouping

**Bug Fixes:**

- sort for rows children
- Sorting problem

## [v1.5.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.5.0) (2025-01-02)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.4.0...v1.5.0)

**New Features:**

- added different modes to highlight different vertical grid units
- Added localization for timeaxis

**Bug Fixes:**

- Corrected bar management in case of multiple Gantt
- Corrected the functionality of the initial sorting property
- **grid:** Grid visualization with minutes

## [v1.4.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.4.0) (2024-12-31)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.3.0...v1.4.0)

**New Features:**

- release/1.4.0 - Refactoring release process and added test

## [v1.3.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.3.0) (2024-12-29)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.2.0...v1.3.0)

**New Features:**

- Added milestone slots support. #milestone for all milestones, #milestone-${milestoneId} for specific milestone
- Added milestone definition per bar. Bars cannot exceed the milestone
- Added rowClass and rowLabelClass props. Custom methods to add classes in the data row and label row
- Added dayOptionLabel prop. Define different ways to visualize the day time unit (number, day, doy or name)

**Updates:**

- Added id field in Milestone type

**Fixed:**

- Fixed bar slot propagation
- Fixed sort event emit
- User precision is now the best displayed precision

## [v1.2.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.2.0) (2024-12-25)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.1.0...v1.2.0)

**New Features:**

- Milestone definition with tooltip and color schema
- Enable holiday highlight with tooltip and color schema

**Updates:**

- Auto change of precision if lower cells become too small for proper display
- Improved zoom feature

**Fixed:**

- Fixed bar connection after zoom

## [v1.1.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.1.0) (2024-12-22)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.0.1...v1.1.0)

**New Features:**

- Use multiple label columns pre-defined
- Sort rows based on label column
- Resizable label columns
- Define custom label columns

**Note:**

All features above are enabled with `labelColumnTitle` prop defined

## [v1.0.1](https://github.com/Xeyos88/HyVueGantt/tree/v1.0.1) (2024-12-19)

[Full Changelog](https://github.com/Xeyos88/HyVueGantt/compare/v1.00...v1.0.1)

**Fixed bugs:**

- Update bar connection position with hidden rows

## [v1.0.0](https://github.com/Xeyos88/HyVueGantt/tree/v1.0.0) (2024-12-19)

**First version**

- Feature: Complete TypeScript support with enhanced type definitions and inference
- Feature: Bars support connections with multiple styles ('bezier', 'straight', 'squared') and patterns ('solid', 'dot', 'dash', 'dashdot')
- Feature: Built-in keyboard navigation with arrow keys for bar movement and resizing
- Feature: 11 pre-built color schemes with consistent theming across components
- Feature: `pushOnConnect` props for controlling bar behavior during drag operations
- Feature: Responsive zoom controls with customizable steps and limits
- Feature: Support for bar bundles to group and move related bars together
- Fix: Bar position calculation improved for better accuracy
- Fix: Memory leak in resize observer properly handled
- Fix: Edge cases in bar overlap detection resolved
- Fix: Time axis rendering optimization for large datasets
