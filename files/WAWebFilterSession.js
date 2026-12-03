__d(
  "WAWebFilterSession",
  ["InsecureRandom"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e() {
        this.initSessionId();
      }
      var t = e.prototype;
      return (
        (t.initSessionId = function () {
          this.sessionId = this.newSessionId();
        }),
        (t.newSessionId = function () {
          return (
            (this.sessionId = Math.floor(
              2147483648 * r("InsecureRandom").random(),
            )),
            this.sessionId
          );
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
