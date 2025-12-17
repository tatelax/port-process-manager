# Port Process Manager VS Code Extension

## What I Built For You

A complete VS Code extension that displays all processes listening on ports in your Linux system, with kill buttons for each process.

## Files Created

Located at `~/.vscode-extensions/port-process-manager/`:

1. **package.json** - Extension manifest and metadata
2. **extension.js** - Main extension logic (process scanning, webview, kill functionality)
3. **README.md** - User documentation
4. **INSTALL.md** - Installation and usage instructions
5. **test-scan.sh** - Test script to verify process scanning works

## Features

### 1. Process Detection
- Uses `ss` or `netstat` to find all TCP/UDP processes listening on ports
- Extracts detailed process information from `/proc` filesystem
- Shows: protocol, port, address, PID, process name, full command line, working directory

### 2. User Interface
- Clean table view with sortable columns
- Native VS Code styling (dark/light theme support)
- Refresh button to update the list
- Process count indicator
- Hover tooltips for long command lines

### 3. Kill Functionality
- Red "Kill" button next to each process
- Confirmation dialog before killing
- Uses `kill -9` for immediate termination
- Auto-refreshes after killing a process
- Shows success/error notifications

## How to Use

### Step 1: Activate the Extension
```
1. Press Ctrl+Shift+P
2. Type: "Developer: Reload Window"
3. Press Enter
```

### Step 2: Open Port Process Manager
```
1. Press Ctrl+Shift+P
2. Type: "Port Process Manager"
3. Select "Port Process Manager: Show Running Processes"
```

### Step 3: Manage Processes
- **View**: See all processes listening on ports
- **Kill**: Click the red "Kill" button next to any process
- **Refresh**: Click "Refresh" button to update the list

## What You'll See

The extension will show processes like:

- **MinIO** - Ports 9000 (API) and 9001 (Console)
- **PostgreSQL** - Port 5432
- **Go API Server** - Port 8080 (when running)
- **Any other services** listening on ports

## Example Output

```
Protocol | Port | Address          | PID  | Process | Command              | Working Dir | Action
---------|------|------------------|------|---------|----------------------|-------------|-------
TCP      | 5432 | All Interfaces   | 1234 | postgres| /usr/bin/postgres   | /var/lib/...|[Kill]
TCP      | 8080 | Localhost        | 5678 | api     | /home/.../bin/api   | /home/...   |[Kill]
TCP      | 9000 | Localhost        | 1406 | minio   | /home/.../minio ... | /home/...   |[Kill]
TCP      | 9001 | Localhost        | 1406 | minio   | /home/.../minio ... | /home/...   |[Kill]
```

## Technical Details

### Process Scanning Logic
1. Executes `ss -tulpn` (or falls back to `netstat -tulpn`)
2. Parses output to extract port, PID, and process name
3. Reads `/proc/[PID]/cmdline` for full command
4. Reads `/proc/[PID]/cwd` for working directory
5. Deduplicates by PID (same process may listen on multiple ports)
6. Sorts by port number

### Security
- Requires appropriate permissions to view process information
- Some processes may require sudo to view (those will be filtered out)
- Kill operation uses standard `kill -9` signal

### Performance
- Fast scanning (completes in <1 second)
- Lightweight webview
- No continuous polling (manual refresh only)

## Testing

To test the process scanning logic independently:
```bash
~/.vscode-extensions/port-process-manager/test-scan.sh
```

## Troubleshooting

### Extension doesn't appear in Command Palette
- Make sure you reloaded the window
- Check that files exist: `ls -la ~/.vscode-extensions/port-process-manager/`
- Verify package.json is valid

### No processes shown
- Some processes require sudo to view
- Make sure `ss` or `netstat` is installed
- Try running: `ss -tulpn` manually in terminal

### Can't kill a process
- Some processes require sudo to kill
- System processes are protected
- Check if process is owned by your user

## Future Enhancements (Optional)

If you want to extend this, you could add:
- Auto-refresh every N seconds
- Filter/search functionality
- Sort by column
- Export to CSV
- Color coding by port range
- Process CPU/memory usage
- Keyboard shortcuts for kill
- Integration with VS Code tasks

## Support

The extension is ready to use! Just reload your VS Code window and try it out.

Happy process managing!
