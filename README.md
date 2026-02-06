# ProjectFU Combat Modes

A FoundryVTT module that toggles between ProjectFU's alternating turn structure and FoundryVTT's standard initiative-based combat system, with automatic persistence of combat mode settings.

## Features

- **Combat Mode Toggle**: Switch between ProjectFU's alternating side-based turns and standard initiative-based combat
- **Automatic Mode Persistence**: Combat modes are stored with each encounter and persist across page reloads
- **Backward Compatible**: Existing combats created before this module work seamlessly with fallback logic
- **FoundryVTT v12+ Support**: Verified compatible with FoundryVTT v12 and v13
- **Zero Configuration**: Works immediately after enabling; optional world-scoped setting for GMs

## Installation

### Using Manifest URL

1. In FoundryVTT, navigate to **Add-on Modules** in the Setup screen
2. Click **Install Module**
3. Paste the manifest URL (available upon first release)
4. Click **Install** and then **Enable Module** in your world

### Manual Installation

1. Download the latest release
2. Extract into your `Data/modules` directory
3. Restart FoundryVTT
4. Enable the module in your world's module settings

### System Requirements

- **FoundryVTT**: v12 or higher (v13 recommended)
- **ProjectFU System**: Required; module will not load with other systems

## Combat Modes

This module supports two distinct combat mode systems:

### ProjectFU Mode (Default, Toggle OFF)

**Description**: Uses Fabula Ultima's alternating side-based turn structure.

**Turn Order**: Allies and enemies take turns in rotation:

- Round 1: Ally 1 → Enemy 1 → Ally 2 → Enemy 2 → ... → Ally N → Enemy M
- Round 2: (repeats with same order)

**When to Use**: You're playing a ProjectFU/Fabula Ultima campaign and want the traditional alternating combat flow.

**Initiative**: Calculated from character stats per ProjectFU rules.

### FoundryVTT Standard Mode (Toggle ON)

**Description**: Uses FoundryVTT's industry-standard initiative-based turn order.

**Turn Order**: Sorted by initiative value (highest first):

- Initiative 20: Character A
- Initiative 15: Enemy 1
- Initiative 12: Enemy 2
- Initiative 10: Character B

**When to Use**: You prefer standard FoundryVTT-style combat or are adapting this module for a different game system.

**Initiative**: Calculated from FoundryVTT initiative values.

## Configuration

### Changing Combat Mode

1. Open **Game Settings** (available to GMs only)
2. Navigate to **Module Settings**
3. Find **ProjectFU Combat Modes** section
4. Toggle **Use FoundryVTT Standard Combat Mode**
5. **Reload the page** for the setting to take effect

### Scope

- **Setting Scope**: World (affects all combats in the current world)
- **Permission**: GM only
- **Effect**: Applies to new combats created after page reload
- **Existing Combats**: Maintain their original mode regardless of setting changes

## Persistence & Behavior

### How Persistence Works

Each combat is "tagged" with its mode when created using FoundryVTT's flag system. This ensures:

- **New Combats**: Use the current mode setting at time of creation
- **Existing Combats**: Keep their original mode indefinitely
- **Page Reload**: Mode information persists in the FoundryVTT database
- **Per-Combat**: Each encounter has independent mode selection

### Toggling the Setting

When you toggle the combat mode setting:

1. The setting changes immediately
2. **Existing combats** continue using their stored mode
3. **New combats** created after reload use the new mode
4. **Page reload required** for new combats to apply the setting

### Backward Compatibility

Combats created before this module was installed automatically use a fallback mechanism:

- The combat checks for a stored mode flag
- If no flag exists (pre-Phase-3 combats), the current setting is used
- This ensures old combats work correctly without manual intervention

## Compatibility

### FoundryVTT Versions

| Version | Status     |
| ------- | ---------- |
| v12     | Compatible |
| v13     | Verified   |

### Modules

| Module          | Compatibility | Notes                                       |
| --------------- | ------------- | ------------------------------------------- |
| libWrapper      | Compatible    | Safe to use together; no conflicts detected |
| SocketLib       | Compatible    | Handles data sync without interfering       |
| Simple Calendar | Compatible    | Combat-agnostic time integration            |
| Module Credits  | Compatible    | Standard UI module                          |

### Known Incompatibilities

None currently identified. If you encounter issues with a specific module, please report it.

## Troubleshooting

### Q: Combat shows the wrong turn order

**A**: Verify:

1. Module is enabled in your world
2. Setting toggle is set to your desired mode
3. You reloaded the page after changing the setting
4. The combat was created _after_ the reload
5. Check browser console (F12) for any error messages

### Q: Setting toggle doesn't seem to work

**A**: The setting requires a page reload to take effect. After toggling:

1. Save your work if needed
2. Reload the page (F5 or Ctrl+R)
3. Create a new combat to test the new mode

### Q: Old combats show different turn order than expected

**A**: This shouldn't happen - old combats maintain their original mode. However:

1. Check if you recently updated the module
2. Verify the toggle setting matches what you expect for new combats
3. Old combats use fallback logic automatically

### Q: Module won't load or shows errors

**A**: The module requires ProjectFU system:

1. Verify ProjectFU is installed and active
2. Check your browser console for error details
3. Try disabling and re-enabling the module
4. Check that module.json is intact in the module folder

### Q: Can I change a single combat's mode without affecting others?

**A**: Currently, combat modes are determined by the setting at creation time. To use a different mode:

1. Toggle the setting
2. Reload the page
3. Create the new combat with the desired mode
4. The old combat remains in its original mode

## Development

### Local Setup

```bash
npm install
```

### Code Quality

```bash
# Check for linting errors
npm run lint

# Auto-fix formatting issues
npm run lint:fix

# Format code with Prettier
npm run format

# Verify code formatting
npm run format:check
```

### Code Standards

- **Language**: JavaScript (ES6+)
- **Linting**: ESLint 9
- **Formatting**: Prettier 3
- **Type Safety**: JSDoc annotations for IDE support
- **Documentation**: Complete JSDoc on all public functions

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Contributing

Contributions are welcome! Please:

1. Report issues on the [GitHub repository](../../issues)
2. Submit pull requests for improvements
3. Include tests for new functionality
4. Follow the existing code style

## Support

For issues, feature requests, or questions:

- Open an issue on [GitHub](../../issues)
- Check existing issues for solutions
- See the Troubleshooting section above

## Version History

### v0.1.0 (Current)

- Initial release
- Combat mode toggle between ProjectFU and standard FoundryVTT
- Flag-based persistence with fallback support
- Full JSDoc type annotations
- ESLint and Prettier compliance
