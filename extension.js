const vscode = require('vscode');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

class PortProcessProvider {
    constructor(extensionUri) {
        this._extensionUri = extensionUri;
        this._view = undefined;
        this._refreshInterval = undefined;
    }

    resolveWebviewView(webviewView) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        // Initial load
        this._update();

        // Auto-refresh every 5 seconds
        this._refreshInterval = setInterval(() => {
            if (this._view) {
                this._update();
            }
        }, 5000);

        // Handle messages from webview
        webviewView.webview.onDidReceiveMessage(async (message) => {
            console.log('Received message from webview:', message);
            switch (message.command) {
                case 'kill':
                    console.log('Handling kill command for PID:', message.pid);
                    await this._killProcess(message.pid);
                    break;
            }
        });

        // Clear interval when view is disposed
        webviewView.onDidDispose(() => {
            if (this._refreshInterval) {
                clearInterval(this._refreshInterval);
                this._refreshInterval = undefined;
            }
        });
    }

    async _update() {
        if (this._view) {
            const processes = await getProcesses();
            this._view.webview.html = this._getHtmlContent(processes);
        }
    }

    async _killProcess(pid) {
        try {
            console.log(`Attempting to kill process ${pid}`);
            await execAsync(`kill -9 ${pid}`);
            console.log(`Process ${pid} killed successfully`);
            vscode.window.showInformationMessage(`Process ${pid} killed`);
            // Immediate refresh after kill
            setTimeout(() => this._update(), 300);
        } catch (error) {
            console.error(`Error killing process ${pid}:`, error);
            vscode.window.showErrorMessage(`Failed to kill process ${pid}: ${error.message}`);
        }
    }

    _getHtmlContent(processes) {
        const processRows = processes.map(p => `
            <div class="process-item">
                <div class="process-header">
                    <span class="port">${p.port}</span>
                    <span class="protocol">${p.protocol.toUpperCase()}</span>
                    <button class="kill-btn" onclick="killProcess(${p.pid}, event)" title="Kill process ${p.pid}">×</button>
                </div>
                <div class="process-info">
                    <div class="info-row">
                        <span class="label">Process:</span>
                        <span class="value" title="${escapeHtml(p.cmdline)}">${escapeHtml(p.processName)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">PID:</span>
                        <span class="value">${p.pid}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Address:</span>
                        <span class="value">${p.address}</span>
                    </div>
                </div>
            </div>
        `).join('');

        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: var(--vscode-font-family);
                    font-size: 12px;
                    color: var(--vscode-foreground);
                    background-color: var(--vscode-sideBar-background);
                    padding: 8px;
                }
                .header {
                    padding: 8px 0;
                    margin-bottom: 8px;
                    border-bottom: 1px solid var(--vscode-panel-border);
                }
                .count {
                    font-size: 11px;
                    color: var(--vscode-descriptionForeground);
                }
                .process-item {
                    background-color: var(--vscode-editor-background);
                    border: 1px solid var(--vscode-panel-border);
                    border-radius: 4px;
                    margin-bottom: 8px;
                    padding: 8px;
                    transition: background-color 0.1s;
                }
                .process-item:hover {
                    background-color: var(--vscode-list-hoverBackground);
                }
                .process-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 6px;
                }
                .port {
                    font-size: 16px;
                    font-weight: 600;
                    color: var(--vscode-textLink-foreground);
                }
                .protocol {
                    font-size: 10px;
                    padding: 2px 6px;
                    background-color: var(--vscode-badge-background);
                    color: var(--vscode-badge-foreground);
                    border-radius: 3px;
                    margin-left: auto;
                    margin-right: 8px;
                }
                .kill-btn {
                    background-color: var(--vscode-statusBarItem-errorBackground, #f44336);
                    color: white;
                    border: none;
                    width: 22px;
                    height: 22px;
                    border-radius: 3px;
                    cursor: pointer;
                    font-size: 18px;
                    line-height: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                    transition: opacity 0.2s;
                }
                .kill-btn:hover {
                    opacity: 0.8;
                }
                .kill-btn:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                }
                .process-info {
                    font-size: 11px;
                }
                .info-row {
                    display: flex;
                    padding: 2px 0;
                }
                .label {
                    color: var(--vscode-descriptionForeground);
                    min-width: 55px;
                    flex-shrink: 0;
                }
                .value {
                    color: var(--vscode-foreground);
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .empty-state {
                    text-align: center;
                    padding: 40px 20px;
                    color: var(--vscode-descriptionForeground);
                    font-size: 11px;
                }
                .auto-refresh {
                    font-size: 10px;
                    color: var(--vscode-descriptionForeground);
                    margin-top: 4px;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="count">${processes.length} process${processes.length !== 1 ? 'es' : ''}</div>
                <div class="auto-refresh">Auto-refresh: 5s</div>
            </div>

            ${processes.length > 0 ? processRows : `
                <div class="empty-state">
                    <p>No processes listening on ports</p>
                </div>
            `}

            <script>
                const vscode = acquireVsCodeApi();

                function killProcess(pid, event) {
                    console.log('Kill button clicked for PID:', pid);
                    const button = event.target;
                    button.disabled = true;
                    button.textContent = '⋯';

                    console.log('Sending kill command to extension');
                    vscode.postMessage({
                        command: 'kill',
                        pid: pid
                    });
                }
            </script>
        </body>
        </html>`;
    }
}

async function getProcesses() {
    try {
        let stdout;
        try {
            const result = await execAsync('ss -tulpn 2>&1');
            stdout = result.stdout;
        } catch (e) {
            try {
                const result = await execAsync('netstat -tulpn 2>&1');
                stdout = result.stdout;
            } catch (e2) {
                throw new Error('Neither ss nor netstat commands are available.');
            }
        }

        const lines = stdout.split('\n');
        const processes = [];
        const seenPids = new Set();

        for (const line of lines) {
            if (!line || line.startsWith('Netid') || line.startsWith('Active') || line.startsWith('Proto')) {
                continue;
            }

            const ssMatch = line.match(/LISTEN\s+\d+\s+\d+\s+([^:]+):(\d+)\s+.*users:\(\("([^"]+)",pid=(\d+)/);
            const netstatMatch = line.match(/^(tcp|udp)\s+\d+\s+\d+\s+([^:]+):(\d+)\s+.*\s+(\d+)\/(.+)$/);

            let protocol, address, port, pid, processName;

            if (ssMatch) {
                [, address, port, processName, pid] = ssMatch;
                protocol = line.startsWith('tcp') ? 'tcp' : 'udp';
            } else if (netstatMatch) {
                [, protocol, address, port, pid, processName] = netstatMatch;
            } else {
                continue;
            }

            if (seenPids.has(pid)) {
                continue;
            }
            seenPids.add(pid);

            let cmdline = '';
            let cwd = '';
            try {
                const { stdout: cmdlineOut } = await execAsync(`cat /proc/${pid}/cmdline 2>/dev/null | tr '\\0' ' '`);
                cmdline = cmdlineOut.trim() || processName;
            } catch (e) {
                cmdline = processName;
            }

            try {
                const { stdout: cwdOut } = await execAsync(`readlink /proc/${pid}/cwd 2>/dev/null`);
                cwd = cwdOut.trim();
            } catch (e) {
                cwd = '';
            }

            processes.push({
                protocol,
                address: address === '0.0.0.0' ? 'All' : address === '127.0.0.1' ? 'Local' : address === '*' ? 'All' : address.includes('::') ? 'IPv6' : address,
                port,
                pid,
                processName,
                cmdline,
                cwd
            });
        }

        processes.sort((a, b) => parseInt(a.port) - parseInt(b.port));
        return processes;
    } catch (error) {
        console.error('Error getting processes:', error);
        return [];
    }
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function activate(context) {
    const provider = new PortProcessProvider(context.extensionUri);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider('portProcessManager.sidebar', provider)
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('portProcessManager.refresh', () => {
            provider._update();
        })
    );
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
