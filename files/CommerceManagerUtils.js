__d(
  "CommerceManagerUtils",
  [
    "CommerceManagerUtils_account.graphql",
    "CommerceMerchantStatus",
    "URI",
    "UserAgent",
    "XCommerceManagerLaunchpadPageControllerRouteBuilder",
    "debounce",
    "keyMirror",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = c.useEffect,
      m = c.useState,
      p = r("keyMirror")(r("CommerceMerchantStatus")),
      _ = function (t, n) {
        var e =
          (t == null ? void 0 : t.status) === p.ENABLED ||
          ((t == null ? void 0 : t.status) ===
            p.PENDING_ONBOARDING_COMPLETION &&
            n === !0);
        return !!e;
      },
      f = function (t) {
        var e;
        return (
          (t == null || (e = t.permission) == null
            ? void 0
            : e.hasPermission) === !0
        );
      },
      g = function () {
        var e = r("XCommerceManagerLaunchpadPageControllerRouteBuilder")
          .buildUri({})
          .getPath();
        return (s || (s = r("URI"))).getRequestURI(!1).getPath().startsWith(e);
      };
    e !== void 0 || (e = n("CommerceManagerUtils_account.graphql"));
    var h = 768;
    function y() {
      var e = m(screen.availWidth),
        t = e[0],
        n = e[1],
        o = function () {
          n(window.innerWidth);
        },
        a = r("debounce")(o, 500);
      return (
        d(
          function () {
            return (
              window.addEventListener("resize", a),
              function () {
                window.removeEventListener("resize", a);
              }
            );
          },
          [a],
        ),
        t <= h
      );
    }
    var C = function (t, n) {
      if (!t) return !1;
      var e =
        r("UserAgent").isPlatform("iOS") ||
        r("UserAgent").isPlatform("Android");
      if (!e) return !1;
      var o = n === "questions_and_answers";
      return !!o;
    };
    function b(e) {
      d(
        function () {
          if (e) {
            var t = document.querySelector("meta[name=viewport]"),
              n =
                "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=0";
            if (t === null) {
              var r = document.getElementsByTagName("head")[0];
              ((t = document.createElement("meta")),
                t.setAttribute("name", "viewport"),
                r.appendChild(t));
            }
            t.setAttribute("content", n);
          }
        },
        [e],
      );
    }
    function v() {
      var e = window,
        t = e.innerHeight,
        n = e.innerWidth;
      return { windowHeight: t, windowWidth: n };
    }
    function S() {
      var e = m(v()),
        t = e[0],
        n = e[1];
      return (
        d(function () {
          function e() {
            n(v());
          }
          return (
            window.addEventListener("resize", e),
            function () {
              return window.removeEventListener("resize", e);
            }
          );
        }, []),
        t
      );
    }
    ((l.isAccountEnabled = _),
      (l.hasPermissionOnAccount = f),
      (l.isCommerceManager = g),
      (l.useIsOnSmallViewport = y),
      (l.shouldBeMobileResponsive = C),
      (l.useViewportMetatag = b),
      (l.useWindowDimensions = S));
  },
  98,
);
