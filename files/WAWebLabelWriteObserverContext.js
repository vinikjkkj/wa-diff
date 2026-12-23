__d(
  "WAWebLabelWriteObserverContext",
  ["WALogger", "WAWebNullFunc", "getErrorSafe", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = (c || (c = o("react"))).createContext,
      m = d(null);
    function p(t, n) {
      try {
        t == null ||
          t.onLabelCreate == null ||
          t.onLabelCreate(
            n.then(function (e) {
              return e == null ? null : String(e);
            }, o("WAWebNullFunc").returnNull),
          );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[lists] label create observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("lists-label-create-observer-failed");
      }
    }
    function _(e, t) {
      try {
        e == null || e.onMembershipWrite == null || e.onMembershipWrite(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[lists] label write observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("lists-label-write-observer-failed");
      }
    }
    function f(e, t) {
      try {
        return (
          e == null || e.onMembershipCommit == null || e.onMembershipCommit(t),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[lists] membership commit observer failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("lists-membership-commit-observer-failed"),
          !1
        );
      }
    }
    ((l.LabelWriteObserverContext = m),
      (l.notifyLabelCreate = p),
      (l.notifyLabelMembershipWrite = _),
      (l.notifyLabelMembershipCommit = f));
  },
  98,
);
