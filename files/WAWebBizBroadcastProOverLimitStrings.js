__d(
  "WAWebBizBroadcastProOverLimitStrings",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c() {
      return s._(/*BTDS*/ "");
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e, t) {
      var n;
      return t === "START" || t === "CONTINUE"
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : t === "IN_REVIEW"
          ? ((n = s._plural(e, "number")),
            s._(/*BTDS*/ "", [
              n,
              s._implicitParam(
                "=m6",
                u.jsx("strong", { children: s._(/*BTDS*/ "", [n]) }),
              ),
            ]))
          : t === "NONE"
            ? s._(/*BTDS*/ "", [s._plural(e, "number")])
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function m() {
      return s._(/*BTDS*/ "");
    }
    ((l.getOverLimitBannerTitle = c),
      (l.getOverLimitBannerBody = d),
      (l.getOverLimitVerifyBusinessLabel = m));
  },
  226,
);
