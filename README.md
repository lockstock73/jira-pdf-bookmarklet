# Jira PDF Export Bookmarklet

Export Jira Cloud issues to PDF via your browser's print dialog.

## What It Does

- Extracts the main issue content (title, description, comments)
- Excludes sidebar clutter (fields, attachments panel, etc.)
- Opens print dialog - save as PDF or print directly
- Cleans up after itself

## Installation

### Option 1: Drag and Drop

1. Show your bookmarks bar (Ctrl+Shift+B / Cmd+Shift+B)
2. Drag this link to your bookmarks bar:

```
javascript:(function(){if(!location.hostname.includes('atlassian.net'))return alert('Only works on Jira Cloud');var el=document.querySelector('[data-testid="issue.views.issue-details.issue-layout.left-most-column"]');if(!el)el=document.querySelector('[data-testid="issue.views.issue-details.issue-layout.container-left"]');if(!el)return alert('Could not find Jira issue content.');var temp=document.createElement('div');temp.id='jira-pdf-export';temp.appendChild(el.cloneNode(true));var style=document.createElement('style');style.textContent='@media print{body>*{display:none!important}#jira-pdf-export{display:block!important;width:100%;max-width:800px;padding:20px}#jira-pdf-export img{max-width:100%;height:auto}#jira-pdf-export [data-testid*="sticky"]{display:none!important}#jira-pdf-export [data-testid*="toolbar"]{display:none!important}}';document.head.appendChild(style);document.body.appendChild(temp);print();setTimeout(function(){document.head.removeChild(style);document.body.removeChild(temp)},1000)})();
```

### Option 2: Manual

1. Right-click bookmarks bar → Add bookmark
2. Name: `Jira PDF Export`
3. URL: Copy contents of `bookmarklet.txt`

## Usage

1. Open any Jira issue on `*.atlassian.net`
2. Click the bookmarklet
3. In print dialog, select "Save as PDF" or your printer
4. Done

## Troubleshooting

### "Could not find Jira issue content"

Jira's UI changes occasionally. The bookmarklet looks for these selectors:

```
[data-testid="issue.views.issue-details.issue-layout.left-most-column"]
[data-testid="issue.views.issue-details.issue-layout.container-left"]
```

If neither exists, open DevTools (F12), find the issue content container, and update the selector in `jira-pdf-export.js`.

### "Only works on Jira Cloud"

This bookmarklet only works on `*.atlassian.net` domains. Jira Server/Data Center have different DOM structures.

### Print dialog doesn't appear

Some browsers block `print()` calls. Try:
- Disable popup blocker for the Jira domain
- Use a different browser

## Files

| File | Purpose |
|------|---------|
| `jira-pdf-export.js` | Readable source with comments |
| `bookmarklet.txt` | Minified one-liner for bookmarks |

## License

MIT
