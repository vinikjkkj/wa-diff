__d(
  "WAWebHatchSpaceRoute",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 2048,
      l = 32,
      s = 3,
      u = /^[A-Za-z0-9._-]{1,128}$/,
      c = [
        ["spaces", "cvm"],
        ["api", "group-member"],
      ],
      d = "_viewer/",
      m = /^(?:\.?\/)+/,
      p = 32,
      _ = 127,
      f = Object.freeze({
        method: "GET",
        query: null,
        route: "bundle",
        subpath: "",
      });
    function g(e) {
      return u.test(e) && !e.startsWith(".") ? e : null;
    }
    function h(t, n, r) {
      if ((r === void 0 && (r = "own"), t.length > e)) return null;
      var o = b(t),
        a = o[0],
        i = o[1];
      if (!v(a, i) || !S(a)) return null;
      var l = R(a);
      if (!L(l)) return null;
      var s = M(l);
      return s == null || s.method !== n.toUpperCase() || !y(r, s.route)
        ? null
        : babelHelpers.extends({}, s, { query: C(r, s.route, i), subpath: l });
    }
    function y(e, t) {
      return t === "actions" ||
        t === "asset" ||
        t === "blob" ||
        t === "bundle" ||
        t === "icon"
        ? !0
        : t === "actions_stream"
          ? e === "own"
          : t === "viewer"
            ? e === "group_member"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function C(e, t, n) {
      return e === "own"
        ? n
        : e === "group_member"
          ? t === "actions"
            ? null
            : n
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function b(e) {
      var t = e.split("#", 1)[0],
        n = t.indexOf("?");
      if (n < 0) return [t, null];
      var r = t.slice(n + 1);
      return [t.slice(0, n), r === "" ? null : r];
    }
    function v(e, t) {
      return !$(e, N) && (t == null || (!$(t, N) && !T(t)));
    }
    function S(e) {
      return !e.includes("\\") && !e.includes("://") && !e.startsWith("//");
    }
    function R(e) {
      var t = e.replace(m, ""),
        n = t
          .split("/")
          .filter(function (e) {
            return e !== "";
          })
          .join("/");
      return t.endsWith("/") && n !== "" ? n + "/" : n;
    }
    function L(e) {
      var t = E(e);
      if (t == null) return !1;
      var n = k(e, t);
      return (
        n != null &&
        !n.some(D) &&
        n.every(function (e) {
          return (
            e.split("/").filter(function (e) {
              return e !== "";
            }).length <= l
          );
        })
      );
    }
    function E(e) {
      try {
        return decodeURIComponent(e);
      } catch (e) {
        return null;
      }
    }
    function k(e, t) {
      for (var n = [e, t], r = I(t); r !== n[n.length - 1]; ) {
        if (n.length > s) return null;
        (n.push(r), (r = I(r)));
      }
      return n;
    }
    function I(e) {
      return e.replace(/%([0-9A-Fa-f]{2})/g, function (e, t) {
        return String.fromCharCode(parseInt(t, 16));
      });
    }
    function T(e) {
      var t = E(e),
        n = t == null ? null : k(e, t);
      return (
        n == null ||
        n.some(function (e) {
          return $(e, P);
        })
      );
    }
    function D(e) {
      return (
        e.includes("\\") ||
        $(e, P) ||
        e.split("/").some(function (e) {
          return e === "." || e === "..";
        }) ||
        x(e)
      );
    }
    function x(e) {
      var t = e
        .toLowerCase()
        .split("/")
        .filter(function (e) {
          return e !== "";
        });
      return t.some(function (e, n) {
        return c.some(function (r) {
          var o = r[0],
            a = r[1];
          return e === o && t[n + 1] === a;
        });
      });
    }
    function $(e, t) {
      for (var n = 0; n < e.length; n++) if (t(e.charCodeAt(n))) return !0;
      return !1;
    }
    function P(e) {
      return e < p || e === _;
    }
    function N(e) {
      return e <= p || e === _;
    }
    function M(e) {
      var t;
      return e === ""
        ? { method: "GET", route: "bundle" }
        : e === "icon.jpg" || e === "icon.png"
          ? { method: "GET", route: "icon" }
          : e === "actions"
            ? { method: "POST", route: "actions" }
            : e === "actions_stream"
              ? { method: "POST", route: "actions_stream" }
              : e === "_viewer"
                ? { method: "GET", route: "viewer" }
                : (t = w(e)) != null
                  ? t
                  : A(e);
    }
    function w(e) {
      return F(e, "assets/")
        ? { method: "GET", route: "asset" }
        : F(e, "blobs/")
          ? { method: "GET", route: "blob" }
          : null;
    }
    function A(e) {
      return F(e, d) && !e.slice(d.length).includes("/")
        ? { method: "GET", route: "viewer" }
        : null;
    }
    function F(e, t) {
      return e.length > t.length && e.startsWith(t);
    }
    ((i.HATCH_SPACE_BUNDLE_PATH = f),
      (i.toHatchSpaceSlug = g),
      (i.resolveHatchSpacePath = h));
  },
  66,
);
