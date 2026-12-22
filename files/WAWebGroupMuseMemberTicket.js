__d(
  "WAWebGroupMuseMemberTicket",
  [],
  function (t, n, r, o, a, i) {
    var e = "GroupMuseMemberTicket(<redacted>)",
      l = (function () {
        function t(e) {
          var t = e.authToken,
            n = e.expiresInSeconds,
            r = e.sessionExpiresInSeconds,
            o = e.vmId;
          ((this.$1 = t), (this.$2 = n), (this.$3 = r), (this.$4 = o));
        }
        var n = t.prototype;
        return (
          (n.authToken = function () {
            return this.$1;
          }),
          (n.expiresInSeconds = function () {
            return this.$2;
          }),
          (n.sessionExpiresInSeconds = function () {
            return this.$3;
          }),
          (n.vmId = function () {
            return this.$4;
          }),
          (n.toJSON = function () {
            return e;
          }),
          (n.toString = function () {
            return e;
          }),
          t
        );
      })();
    i.GroupMuseMemberTicket = l;
  },
  66,
);
