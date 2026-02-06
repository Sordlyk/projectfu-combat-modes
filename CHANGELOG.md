# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-02-06

Initial stable release of ProjectFU Combat Modes. All core functionality complete, tested, and documented. Production-ready for FoundryVTT v12-v13 with ProjectFU system.

### Added

- **Combat Mode Toggle**: Switch between ProjectFU's alternating turn structure (default, toggle OFF) and FoundryVTT's standard initiative-based combat mode (toggle ON). Toggle accessible in Game Settings (GM-only, world scope).
- **Automatic Mode Persistence**: Combat modes stored per-encounter using FoundryVTT's flag system. Each combat retains its mode across page reloads and setting changes. Mode flag (`combatMode`) is automatically injected when combat is created.
- **Backward Compatibility**: Combats created before this module was installed automatically use fallback mechanism in `_getCombatMode()`, ensuring zero breakage for existing worlds. Pre-flag combats inherit current setting transparently.
- **ProjectFU Alternating Mode**: Implements Fabula Ultima's side-based turn structure. Turn order alternates between allies and enemies: first ally takes turn, first enemy takes turn, second ally, second enemy, etc. Continues until all allies and enemies have taken turns in the round.
- **FoundryVTT Standard Mode**: Initiative-based turn order following FoundryVTT's standard combat system. Combatants sorted by initiative value (highest first). Initiative values calculated per ProjectFU's existing rules.
- **Zero Configuration**: Works immediately after enabling module. Optional world setting for GMs to change default behavior. No manual setup required.
- **Full Type Annotations**: All public functions documented with JSDoc types for IDE autocomplete and type safety. 100% of exported functions have complete `@param` and `@returns` documentation with specific types.
- **Comprehensive Documentation**: README.md with combat mode descriptions, installation instructions, configuration guide, persistence explanation, compatibility matrix, and troubleshooting FAQ.
- **Integration Tests**: Quench test batch (`projectfu-combat-modes.persistence`) with 4 integration tests verifying flag persistence, fallback logic, sorting behavior, and multiple combat modes.

### Fixed

- Ensured backward compatibility with combats lacking mode flags through automatic fallback to current setting. Pre-Phase 3 combats work without errors.

### Verified Compatibility

- **FoundryVTT**: Tested on v12.x (minimum) and v13.x (verified)
- **ProjectFU System**: v1.0.0 or later required
- **Compatible Modules**: libWrapper, SocketLib, Simple Calendar, Module Credits (all tested and confirmed compatible)

### Technical Details

- **Module ID**: projectfu-combat-modes
- **License**: MIT
- **Repository**: https://github.com/[your-username]/projectfu-combat-modes
- **System Dependency**: ProjectFU only (will not load in other systems)
- **Code Quality**: ESLint 9 + Prettier 3 compliant, 0 errors/warnings
- **API Exports**: MODULE_ID, MODULE_TITLE, log(), isUsingStandardCombat()

---

## [Unreleased]

Planned for future releases:

- Per-player initiative calculation preference (v1.1.0)
- Combat mode preview UI in combat tracker (v1.1.0)
- Support for custom turn order formulas (v1.2.0)
- Combat mode history and audit trail (v2.0.0)
- Per-user UI preference for mode indicators (v2.0.0)
- Programmatic API for other modules to set combat mode (v2.0.0)

---

**For more information, see the [README.md](README.md) file.**

For installation, usage instructions, and troubleshooting, please refer to the comprehensive README.md included with this module.
