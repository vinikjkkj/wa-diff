__d(
  "WAWebHatchLinkedAccountIdentity",
  [
    "WALogger",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedStatusManager",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = !1,
      c = new Set();
    function d(e) {
      m();
      var t = function () {
        return e();
      };
      return (
        c.add(t),
        function () {
          c.delete(t);
        }
      );
    }
    function m() {
      u ||
        ((u = !0),
        (s = _()),
        r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(function () {
          var e = _();
          if (!(e == null || e === s)) {
            var t = s;
            ((s = e),
              t != null &&
                (o(
                  "WAWebHatchLinkedAccountEpoch",
                ).advanceHatchLinkedAccountEpoch(),
                Array.from(c).forEach(p)));
          }
        }));
    }
    function p(t) {
      try {
        t();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-linked-account/change-listener-failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("hatch-linked-account-change-listener-failed");
      }
    }
    function _() {
      var e,
        t =
          (e = r("WAWebHatchLinkedStatusManager").getLinkedStatus()) == null
            ? void 0
            : e.channelFbid;
      return (function (e) {
        return e === "linked"
          ? t == null
            ? null
            : "linked:" + t
          : e === "unlinked"
            ? "unlinked"
            : null;
      })(r("WAWebHatchLinkedStatusManager").getLinkedStatusState());
    }
    ((l.subscribeToHatchLinkedAccountChange = d),
      (l.watchHatchLinkedAccountChanges = m));
  },
  98,
);
