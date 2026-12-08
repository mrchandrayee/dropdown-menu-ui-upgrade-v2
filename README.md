# Dropdown Menu UI Upgrade V2

A responsive, dependency-free HTML/CSS/JavaScript recreation of the uploaded 11.6-second video.

## UI elements visible in the video

### Basic Dropdown Menu
- Trigger label: **Quick Navigation**
- Items: Overview, My Activity, Notifications, Sign Out
- Blue navigation icon, chevron, white rounded dropdown panel
- Selected/hovered row highlight

### Premium Dropdown Menu
- Brand header: **Creative Studio**
- Subtitle: **Your digital workspace**
- Menu items:
  - Dashboard — Workspace overview
  - Projects — Manage your projects
  - Analytics — Track performance
  - Preferences — Customize your space
  - Sign Out — End your session
- Purple gradient app icon, expandable chevron, icon tiles, subtle shadows, active row and arrow affordance.

## Functionality
- Basic and Premium dropdowns open/close independently.
- Selecting an item marks it active and updates the status text.
- Click outside closes the open menu.
- Escape closes both dropdowns.
- Accessible expanded state and keyboard-focusable buttons.
- Responsive mobile layout.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
dropdown-menu-ui-upgrade-v2/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The video clearly shows the menu names, labels and visual behavior. The code panels are too small to transcribe character-for-character. This is a complete runnable reconstruction of the visible design and interactions, not a byte-for-byte extraction of the original source code. Navigation selections and Sign Out are demo UI states; they are not connected to an application router or authentication session.
