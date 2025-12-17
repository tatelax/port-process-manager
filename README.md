# Port Process Manager

A VS Code extension for Linux that displays all processes listening on ports with the ability to quickly kill them.

## Features

- View all TCP and UDP processes listening on ports
- See process details: PID, port, protocol, command, working directory
- Kill processes with a single click
- Auto-refresh functionality
- Clean, native VS Code UI

## Usage

1. Open the Command Palette (`Ctrl+Shift+P`)
2. Type "Port Process Manager: Show Running Processes"
3. View all processes listening on ports
4. Click the "Kill" button next to any process to terminate it
5. Use the "Refresh" button to update the list

## Requirements

- Linux operating system
- `ss` or `netstat` command available (usually pre-installed)

## Installation

This extension is installed locally. To use it:

1. The extension is located at: `~/.vscode-extensions/port-process-manager`
2. Restart VS Code or run "Developer: Reload Window" from the Command Palette
3. The extension will be automatically loaded

## Keyboard Shortcut (Optional)

You can add a custom keyboard shortcut by adding this to your `keybindings.json`:

```json
{
  "key": "ctrl+shift+p",
  "command": "portProcessManager.showProcesses"
}
```

## Example

The extension shows processes in a table format with columns:
- **Protocol**: TCP or UDP
- **Port**: The port number the process is listening on
- **Address**: The network interface (Localhost, All Interfaces, or specific IP)
- **PID**: Process ID
- **Process**: Process name
- **Command**: Full command line
- **Working Dir**: Current working directory of the process
- **Action**: Kill button

## License

MIT
