__d(
  "GeoPrivateActiveDescendantFocusManager",
  ["promiseDone", "react", "scrollNodeIntoView", "useStable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useMemo,
      d = s.useRef;
    function m(e, t, n, o) {
      function a(e) {
        return e.getUniqueID();
      }
      function i(e) {
        return document.getElementById(a(e));
      }
      function l(n) {
        var o = t().indexOf(n),
          a = e();
        if (!(o < 0 || a == null)) {
          var l = function () {
            var e = i(n);
            e != null && r("scrollNodeIntoView")(e);
          };
          (l(),
            r("promiseDone")(
              a.scrollToItemIfNeeded(o, { behavior: "instant" }).then(l),
            ));
        }
      }
      function s() {
        return -1;
      }
      function u(e, t) {
        return e.getTitle().toLowerCase().startsWith(t.toLowerCase());
      }
      function c() {
        return n()[0];
      }
      function d(e) {
        return o(e);
      }
      return {
        focus: l,
        getFirstSelectedOption: c,
        getFocusedIndex: s,
        getMatchesOption: u,
        getOptions: t,
        getUniqueID: a,
        getIsDisabled: d,
      };
    }
    function p(e) {
      var t = d(e),
        n = r("useStable")(function () {
          return function () {
            return t.current;
          };
        });
      return (
        u(
          function () {
            t.current = e;
          },
          [e],
        ),
        n
      );
    }
    function _(e, t, n) {
      var o = d(null),
        a = r("useStable")(function () {
          return function () {
            return o.current;
          };
        }),
        i = p(e),
        l = p(t),
        s = c(
          function () {
            return m(a, i, l, n);
          },
          [a, i, l, n],
        );
      return [o, s];
    }
    l.useGeoPrivateVirtualListActiveDescendantFocusManager = _;
  },
  98,
);
