__d(
  "AdsAutoDSPopoverPlacement",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 8,
      l = 8;
    function s(e) {
      return e === "top"
        ? "bottom"
        : e === "top-start"
          ? "bottom-start"
          : e === "top-end"
            ? "bottom-end"
            : e === "bottom"
              ? "top"
              : e === "bottom-start"
                ? "top-start"
                : e === "bottom-end"
                  ? "top-end"
                  : e === "left"
                    ? "right"
                    : e === "right"
                      ? "left"
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function u(t, n, r) {
      var o = t.left + t.width / 2 - n.width / 2,
        a = t.top + t.height / 2 - n.height / 2,
        i = t.top - e - n.height,
        l = t.bottom + e;
      return r === "top"
        ? { left: o, top: i }
        : r === "top-start"
          ? { left: t.left, top: i }
          : r === "top-end"
            ? { left: t.right - n.width, top: i }
            : r === "bottom"
              ? { left: o, top: l }
              : r === "bottom-start"
                ? { left: t.left, top: l }
                : r === "bottom-end"
                  ? { left: t.right - n.width, top: l }
                  : r === "left"
                    ? { left: t.left - e - n.width, top: a }
                    : r === "right"
                      ? { left: t.right + e, top: a }
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              r,
                          );
                        })();
    }
    function c(e, t, n, r) {
      var o = r === "left" || r === "right",
        a = o ? e.left : e.top,
        i = o ? t.width : t.height,
        s = o ? n.width : n.height;
      return Math.max(0, l - a) + Math.max(0, a + i - (s - l));
    }
    function d(e, t, n) {
      var r = n - l - t;
      return r < l ? l : Math.min(Math.max(e, l), r);
    }
    function m(e, t, n, r) {
      var o = u(e, t, r),
        a = c(o, t, n, r),
        i = o;
      if (a > 0) {
        var l = s(r),
          m = u(e, t, l);
        c(m, t, n, l) < a && (i = m);
      }
      return {
        left: d(i.left, t.width, n.width),
        top: d(i.top, t.height, n.height),
      };
    }
    i.getAdsAutoDSPopoverPortalOrigin = m;
  },
  66,
);
