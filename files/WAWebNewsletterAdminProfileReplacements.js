__d(
  "WAWebNewsletterAdminProfileReplacements",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map(),
      u = new Set();
    function c(e, t) {
      return s.get(_(e, t));
    }
    function d(t, n) {
      var a = n.id;
      a == null ||
        a === "" ||
        a === "0" ||
        (s.set(_(t, a), n),
        u.forEach(function (a) {
          try {
            a(t, [n]);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter][admin-profiles] replacement listener failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("newsletter-admin-profile-replacement-listener-failed");
          }
        }));
    }
    function m(e, t) {
      var n = t.id;
      n != null && c(e, n) == null && d(e, t);
    }
    function p(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function _(e, t) {
      return e + ":" + t;
    }
    ((l.getNewsletterAdminProfileReplacement = c),
      (l.applyNewsletterAdminProfileReplacement = d),
      (l.applyStoredNewsletterAdminProfileReplacement = m),
      (l.subscribeToNewsletterAdminProfileReplacements = p));
  },
  98,
);
