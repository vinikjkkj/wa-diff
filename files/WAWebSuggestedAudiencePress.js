__d(
  "WAWebSuggestedAudiencePress",
  [
    "WALogger",
    "WAWebBizBroadcastStatusSuggestedAudienceCards",
    "WAWebBizBroadcastsAudienceStrings",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = new WeakSet();
    function m(t) {
      var n = t.card,
        a = t.isOpen,
        i = t.onPress,
        l = t.onUnavailable,
        u = t.press,
        m = t.session;
      if (!d.has(m)) {
        var f = n.resolvePress;
        if (f == null) {
          i(n, u);
          return;
        }
        (d.add(m),
          f(m)
            .catch(function (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "Suggested audience press for ",
                        " failed",
                      ])),
                    n.id,
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("bb-suggested-audience-press-failed", {
                    sampling: 0,
                    sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
                    skipFBLoggerReporting: !0,
                  }),
                { kind: "unavailable", reason: "out_of_bounds" }
              );
            })
            .then(function (e) {
              if (!(a != null && !a())) {
                if (e.kind === "available") {
                  i(
                    n,
                    babelHelpers.extends({}, u, {
                      heldRecipients: e.recipients,
                    }),
                  );
                  return;
                }
                (o("WAWebToastManager").ToastManager.open(
                  c.jsx(o("WAWebToast.react").Toast, { msg: p(e.reason) }),
                ),
                  l(_(n, e.reason)));
              }
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "Suggested audience press handler for ",
                      " failed",
                    ])),
                  n.id,
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("bb-suggested-audience-press-handler-failed", {
                  sampling: 0,
                  sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
                  skipFBLoggerReporting: !0,
                });
            })
            .finally(function () {
              d.delete(m);
            }));
      }
    }
    function p(e) {
      return e === "status_gone"
        ? o(
            "WAWebBizBroadcastsAudienceStrings",
          ).getStatusNoLongerAvailableToast()
        : e === "out_of_bounds"
          ? o(
              "WAWebBizBroadcastsAudienceStrings",
            ).getSuggestedAudienceNoLongerAvailableToast()
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function _(e, t) {
      return t === "status_gone"
        ? o(
            "WAWebBizBroadcastStatusSuggestedAudienceCards",
          ).STATUS_SUGGESTED_AUDIENCE_CARDS.map(function (e) {
            return e.id;
          })
        : t === "out_of_bounds"
          ? [e.id]
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })();
    }
    l.pressSuggestedAudienceCard = m;
  },
  98,
);
