__d(
  "WAWebPowerAdminHubNewEventSteps",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === "cover" || e === "location";
    }
    function u(e, t, n) {
      return e === "cover"
        ? !0
        : e === "guests"
          ? !t && n == null
          : e === "details" || e === "location"
            ? !1
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function c(e, t) {
      return e === "details" || e === "location"
        ? s._(/*BTDS*/ "")
        : e === "cover"
          ? s._(/*BTDS*/ "")
          : e === "guests"
            ? t
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function d(e, t) {
      return t
        ? null
        : e === "details"
          ? s._(/*BTDS*/ "")
          : e === "guests"
            ? s._(/*BTDS*/ "")
            : e === "cover" || e === "location"
              ? null
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.isSubPage = e),
      (l.canGoBack = u),
      (l.getTitle = c),
      (l.getStepCounter = d));
  },
  226,
);
