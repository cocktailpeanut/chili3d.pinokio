module.exports = {
  daemon: true,
  run: [{
    method: "shell.run",
    params: {
      path: "app/dist",
      message: "python -u -m http.server {{port}} --bind 127.0.0.1",
      on: [{
        event: "/(http:\\/\\/[0-9.:]+)/",
        done: true
      }]
    }
  }, {
    method: "local.set",
    params: {
      url: "{{input.event[1]}}"
    }
  }]
}
