__d(
  "WAWebContactsAndGroupsSession",
  ["WAWebCmd"],
  function (t, n, r, o, a, i, l) {
    var e = [],
      s = !1;
    function u(e) {
      var t = e;
      return (
        c(function () {
          t = e;
        }),
        {
          get: function () {
            return t;
          },
          set: function (n) {
            t = n;
          },
        }
      );
    }
    function c(t) {
      (e.push(t),
        s || ((s = !0), o("WAWebCmd").Cmd.on("logout_from_bridge", d)));
    }
    function d() {
      e.forEach(function (e) {
        return e();
      });
    }
    ((l.createContactsAndGroupsSessionValue = u),
      (l.addContactsAndGroupsSessionReset = c),
      (l.clearContactsAndGroupsSession = d));
  },
  98,
);
