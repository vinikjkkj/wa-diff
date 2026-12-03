__d(
  "WAWebCompanionLogoutReminderLogging",
  [
    "WACyrb53Hash",
    "WALogger",
    "WARandomHex",
    "WAWebFalcoCanonicalMdId",
    "WaWebCompanionLogoutReminderFalcoEvent",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 16,
      d = 16,
      m = o("WARandomHex").randomHex(c),
      p = "WebcMinorEventLog",
      _ = "sw-companion-logout-reminder",
      f = new Set([
        "shown",
        "permission_skipped",
        "show_failed",
        "clicked",
        "duplicate_kept",
        "duplicate_replaced",
        "dismissed",
      ]);
    function g(e) {
      b({ action: "opened", open_type: e, logged_by: "page" }, function () {
        return o("WARandomHex").randomHex(c).toLowerCase();
      });
    }
    function h(t, n) {
      try {
        var a = n.logContext;
        if (
          t.name !== p ||
          n.logReason !== _ ||
          typeof a != "string" ||
          !f.has(a)
        )
          return;
        b({ action: a, logged_by: "sw_replay" }, function () {
          return y(t);
        });
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "replayed companion logout reminder step not logged",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    function y(e) {
      var t,
        n =
          m +
          ":" +
          ((t = e.id) != null ? t : "") +
          ":" +
          e.name +
          ":" +
          e.payload;
      return "" + C(r("WACyrb53Hash")(n, 0)) + C(r("WACyrb53Hash")(n, 1));
    }
    function C(e) {
      return e.toString(16).padStart(d, "0");
    }
    function b(e, t) {
      try {
        if (!v()) return;
        var n = r("WAWebFalcoCanonicalMdId")(),
          a = t();
        r("WaWebCompanionLogoutReminderFalcoEvent").log(function () {
          return babelHelpers.extends({}, e, {
            record_id: a,
            md_id: n != null ? String(n) : null,
          });
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "companion logout reminder step not logged",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function v() {
      try {
        return r("justknobx")._("7828") === !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "companion logout reminder logging knob read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.logCompanionLogoutReminderOpened = g),
      (l.logReplayedCompanionLogoutReminderStep = h));
  },
  98,
);
