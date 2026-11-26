module.exports = {
  run: [{
    when: "{{!exists('app/.git')}}",
    method: "shell.run",
    params: {
      message: "git clone --depth 1 https://github.com/xiangechen/chili3d.git app"
    }
  }, {
    method: "shell.run",
    params: {
      path: "app",
      message: "npm ci --include=dev && npm run build"
    }
  }]
}
