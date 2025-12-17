# Installation Instructions

## Quick Start

The extension is already installed in your VS Code extensions directory!

### To activate it:

1. **Restart VS Code** or run the command:
   - Press `Ctrl+Shift+P`
   - Type: `Developer: Reload Window`
   - Press Enter

2. **Use the extension**:
   - Press `Ctrl+Shift+P`
   - Type: `Port Process Manager: Show Running Processes`
   - Press Enter

3. You'll see a table showing all processes listening on ports with Kill buttons!

## What the Extension Does

- Scans your system for all processes listening on TCP and UDP ports
- Shows detailed information: port number, PID, process name, command line, working directory
- Provides a "Kill" button next to each process for easy termination
- Includes a "Refresh" button to update the list

## Testing It Right Now

Let's verify it works by checking your current processes. You should see processes like:
- MinIO (port 9000, 9001)
- PostgreSQL (port 5432)
- Any Go applications you're running
- Any other services listening on ports

## Location

The extension files are located at:
```
~/.vscode-extensions/port-process-manager/
├── package.json      # Extension manifest
├── extension.js      # Main extension code
├── README.md         # Documentation
└── INSTALL.md        # This file
```

## Troubleshooting

If the extension doesn't appear after reloading:

1. Check that VS Code recognizes the extension:
   ```bash
   ls -la ~/.vscode-extensions/port-process-manager/
   ```

2. Verify the package.json is valid:
   ```bash
   cat ~/.vscode-extensions/port-process-manager/package.json
   ```

3. Check VS Code's extension directory setting in your workspace settings

4. Try fully closing and reopening VS Code

## Requirements

- Linux OS (you're on Ubuntu 24.04, so you're good!)
- `ss` or `netstat` command (pre-installed on your system)
- VS Code 1.60.0 or higher
