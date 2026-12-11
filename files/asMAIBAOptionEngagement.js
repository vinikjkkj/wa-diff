__d(
  "asMAIBAOptionEngagement",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["notable"];
    function l(e) {
      return typeof e == "number" && Number.isSafeInteger(e) && e >= 0
        ? e
        : null;
    }
    var s = ["like", "love", "care", "haha", "wow"];
    function u(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var t = {},
        n = function () {
          var e = o[0],
            n = o[1],
            r = s.find(function (t) {
              return t === e;
            }),
            a = l(n);
          if (r == null || a == null) return { v: null };
          t[r] = a;
        },
        r;
      for (var o of Object.entries(e)) if (((r = n()), r)) return r.v;
      return t;
    }
    function c(e) {
      if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e)) return null;
      var t = e.split("-").map(Number),
        n = t[0],
        r = t[1],
        o = t[2],
        a = new Date(Date.UTC(n, r - 1, o));
      return a.getUTCFullYear() === n &&
        a.getUTCMonth() === r - 1 &&
        a.getUTCDate() === o
        ? e
        : null;
    }
    function d(t) {
      if (t == null || typeof t != "object") return null;
      var n = t,
        r = m(n),
        o = m(n.also);
      if (r == null) {
        if (o == null) return null;
        var a = o.notable,
          i = babelHelpers.objectWithoutPropertiesLoose(o, e);
        return i;
      }
      return o != null && o.platform !== r.platform
        ? babelHelpers.extends({}, r, { also: o })
        : r;
    }
    function m(e) {
      if (e == null || typeof e != "object") return null;
      var t = e,
        n = t.platform,
        r = { comments: l(t.comments), likes: l(t.likes), shares: l(t.shares) },
        o = t.since_posted === !0,
        a = c(t.start),
        i = c(t.end),
        s = a != null && i != null && a <= i;
      if (
        (n !== "facebook" && n !== "instagram") ||
        Object.values(r).every(function (e) {
          return e == null;
        }) ||
        (n === "instagram" && !o) ||
        (!o && !s)
      )
        return null;
      var d = n === "facebook" ? u(t.reaction_types) : null,
        m = n === "facebook" && t.post_only === !0,
        p = babelHelpers.extends(
          {},
          r,
          d == null ? null : { reaction_types: d },
          {
            boosted: t.boosted === !0,
            end: o ? null : i,
            photo: n === "facebook" && o && t.photo === !0 && !m,
            platform: n,
            since_posted: o,
            start: o ? null : a,
          },
        ),
        _ = t.notable === !0 ? babelHelpers.extends({}, p, { notable: !0 }) : p;
      return m ? babelHelpers.extends({}, _, { post_only: !0 }) : _;
    }
    i.default = d;
  },
  66,
);
