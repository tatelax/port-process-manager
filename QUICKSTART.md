# Quick Start Guide

## Activate the Extension RIGHT NOW

### Option 1: Using Command Palette (Recommended)
1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type: `reload`
3. Select: **"Developer: Reload Window"**
4. Wait for VS Code to reload (takes 2-3 seconds)

### Option 2: Restart VS Code
- Close VS Code completely
- Reopen it

## Use the Extension

After reloading:

1. Press `Ctrl+Shift+P`
2. Type: `port process`
3. Select: **"Port Process Manager: Show Running Processes"**

You'll see a beautiful table showing all your processes!

## What You'll See

The extension will show you processes like:

- **MinIO** on ports 9000 and 9001 (currently running!)
- **PostgreSQL** on port 5432
- **Your Go API** on port 8080 (if running)
- Any other processes listening on ports

Each process has a red **[Kill]** button next to it.

## Try It Right Now!

1. **Reload window**: `Ctrl+Shift+P` → type `reload` → Enter
2. **Open the extension**: `Ctrl+Shift+P` → type `port process` → Enter
3. **See your processes**: You should see at least MinIO (PID 1406)
4. **Click Refresh**: Updates the list
5. **Click Kill** (optional): Terminates the process (with confirmation)

## Your Currently Running Processes

Based on what I detected:
- **MinIO** (PID: 1406) - Listening on 127.0.0.1:9000 and 127.0.0.1:9001

## Screenshots (What to Expect)

The UI will look like this:

```
┌─────────────────────────────────────────────────────────────────┐
│ Port Process Manager                          [Refresh]          │
│ 2 processes listening on ports                                   │
├─────────┬──────┬──────────┬──────┬─────────┬──────────┬─────────┤
│Protocol │ Port │ Address  │ PID  │ Process │ Command  │ Action  │
├─────────┼──────┼──────────┼──────┼─────────┼──────────┼─────────┤
│ TCP     │ 9000 │Localhost │ 1406 │ minio   │ /home... │ [Kill]  │
│ TCP     │ 9001 │Localhost │ 1406 │ minio   │ /home... │ [Kill]  │
└─────────┴──────┴──────────┴──────┴─────────┴──────────┴─────────┘
```

## Need Help?

If the extension doesn't appear after reloading:
1. Check the extension is installed: `ls ~/.vscode-extensions/port-process-manager/`
2. Look at VS Code's Output panel (View → Output → Select "Extensions")
3. Try opening VS Code's Developer Tools (Help → Toggle Developer Tools)

## Enjoy!

You now have a powerful tool to manage all processes on ports. No more hunting through terminal commands!
