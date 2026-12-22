__d(
  "WAWebHatchGroupMemberBrowserChrome",
  ["fbt", "WAWebHatchGroupMemberBrowserCard"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = h(e.phase),
        n = g(e.phase) ? e.card : null;
      if (n == null)
        return {
          isTakeControlEnabled: !1,
          message: t,
          notice: null,
          showsSpinner: t == null,
          showsTakeControl: !1,
        };
      var r = o("WAWebHatchGroupMemberBrowserCard").isControlledByAnotherMember(
        n,
      );
      return {
        isTakeControlEnabled: !r && !e.isDriving && _(e.takeover),
        message: null,
        notice: r ? C(n.controllerName) : f(e.takeover, t),
        showsSpinner: !1,
        showsTakeControl: !0,
      };
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d() {
      return s._(/*BTDS*/ "");
    }
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      return (
        (e == null ? void 0 : e.kind) !== "heldBy" &&
        (e == null ? void 0 : e.kind) !== "requesting"
      );
    }
    function f(e, t) {
      return e == null
        ? t != null
          ? t
          : y()
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "requesting"
            )
              return s._(/*BTDS*/ "");
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "heldBy" &&
              "controllerName" in e
            ) {
              var n = e.controllerName;
              return C(n);
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "notControllable"
            )
              return s._(/*BTDS*/ "");
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "expired"
            )
              return t != null ? t : s._(/*BTDS*/ "");
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(e);
    }
    function g(e) {
      return e === "failed" ||
        e === "loading" ||
        e === "waking" ||
        e === "watching"
        ? !0
        : e === "dialsFailed" ||
            e === "ended" ||
            e === "notAvailable" ||
            e === "notMember"
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function h(e) {
      return e === "loading" || e === "watching"
        ? null
        : e === "waking"
          ? s._(/*BTDS*/ "")
          : e === "dialsFailed" || e === "failed"
            ? s._(/*BTDS*/ "")
            : e === "notMember"
              ? s._(/*BTDS*/ "")
              : e === "notAvailable"
                ? p()
                : e === "ended"
                  ? s._(/*BTDS*/ "")
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("member name", e)]);
    }
    ((l.groupMemberBrowserChrome = e),
      (l.groupMemberBrowserTitle = u),
      (l.groupMemberTakeControlLabel = c),
      (l.groupMemberScreenshotLabel = d),
      (l.groupMemberConnectingLabel = m),
      (l.groupMemberBrowserNotAvailableLine = p));
  },
  226,
);
