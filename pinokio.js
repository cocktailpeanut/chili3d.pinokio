const { title, description, icon } = require("./pinokio.json")

module.exports = {
  version: "7.0",
  title,
  description,
  icon,
  menu: async (kernel, info) => {
    for (const [script, text] of [
      ["update.js", "Updating"],
      ["install.js", "Installing"],
      ["reset.js", "Resetting"]
    ]) {
      if (info.running(script)) {
        return [{ default: true, icon: "fa-solid fa-terminal", text, href: script }]
      }
    }

    if (info.running("start.js")) {
      const url = info.local("start.js")?.url
      const terminal = { icon: "fa-solid fa-terminal", text: "Terminal", href: "start.js" }
      if (url) {
        return [{ default: true, icon: "fa-solid fa-cube", text: "Open Web UI", href: url }, terminal]
      }
      return [{ ...terminal, default: true }]
    }

    const reset = {
      icon: "fa-solid fa-rotate-left",
      text: "Reset",
      href: "reset.js",
      confirm: "Remove the installed Chili3D checkout and its dependencies?"
    }
    if (!info.exists("app/dist/sw.js")) {
      const install = { default: true, icon: "fa-solid fa-download", text: "Install", href: "install.js" }
      return info.exists("app") ? [install, reset] : [install]
    }
    return [
      { default: true, icon: "fa-solid fa-play", text: "Start", href: "start.js" },
      { icon: "fa-solid fa-rotate", text: "Update", href: "update.js" },
      reset
    ]
  }
}
