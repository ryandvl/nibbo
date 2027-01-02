# Nibbo

> [!WARNING]
> This project is currently under development.

A lightweight Markdown editor for your desktop. Open, write and save your notes, fast and simple!

[![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)](https://shields.io)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## 📑 Table of Contents

- [About](#-about)
- [Tech Stack](#-tech-stack)
- [Download](#-download)
- [Development](#-development)
- [Author](#-author)
- [License](#-license)

---

## ❓ About

**Nibbo** is a lightweight desktop Markdown editor built with Tauri + React. The name comes from *nib*, the metal tip of a fountain pen.

---

## 🧰 Tech Stack

- [Tauri](https://tauri.app/) — lightweight desktop app framework
- [Rust](https://www.rust-lang.org/) — native backend
- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) — user interface
- [Vite](https://vite.dev/) — build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) + [Typography](https://github.com/tailwindlabs/tailwindcss-typography) — styling
- [react-markdown](https://github.com/remarkjs/react-markdown) + [remark-gfm](https://github.com/remarkjs/remark-gfm) — markdown preview
- [rehype-highlight](https://github.com/rehypejs/rehype-highlight) — syntax highlighting in code blocks
- [Lucide](https://lucide.dev/) — icons
- [Prettier](https://prettier.io/) — code formatting

---

## 📥 Download
 
> [!NOTE]
> No release is available yet. Installers will be published on the [Releases](https://github.com/ryandvl/nibbo/releases) page soon.
 
1. Go to the [latest release](https://github.com/ryandvl/nibbo/releases/latest).
2. Download the installer for your system:
 
| System | File |
| :--- | :--- |
| Windows | `.msi` or `.exe` |
| Linux | `.AppImage` or `.deb` |
| macOS | `.dmg` |
 
3. Install and open.
 
---

## 💻 Development
 
Want to run Nibbo from the source code or contribute? Follow the steps below.
 
> [!IMPORTANT]
> **Prerequisite**:
> Ensure you have [Node.js](https://nodejs.org/), [pnpm](https://pnpm.io/), [Rust](https://www.rust-lang.org/tools/install) and [Git](https://git-scm.com/) installed on your machine, along with the [Tauri system dependencies](https://tauri.app/start/prerequisites/) for your OS.
 
1. Clone this repository or Download ZIP and extract:
  ```bash
  git clone https://github.com/ryandvl/nibbo.git
  ```
2. Navigate to the project directory:
  ```bash
  cd nibbo
  ```
3. Install the dependencies:
  ```bash
  pnpm install
  ```
4. Run in development mode:
  ```bash
  pnpm tauri dev
  ```
5. To build the installer for your system:
  ```bash
  pnpm tauri build
  ```

---

## 👨‍💻 Author

| [![ryandvl's avatar](https://github.com/ryandvl.png?size=128)](https://github.com/ryandvl) |
| :---: |
| **[ryandvl](https://github.com/ryandvl)** |

---

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.
