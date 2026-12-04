__d(
  "asMAIBAOptionEngagement",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return typeof e == "number" && Number.isSafeInteger(e) && e >= 0
        ? e
        : null;
    }
    var l = ["like", "love", "care", "haha", "wow"];
    function s(t) {
      if (t == null || typeof t != "object" || Array.isArray(t)) return null;
      var n = {},
        r = function () {
          var t = a[0],
            r = a[1],
            o = l.find(function (e) {
              return e === t;
            }),
            i = e(r);
          if (o == null || i == null) return { v: null };
          n[o] = i;
        },
        o;
      for (var a of Object.entries(t)) if (((o = r()), o)) return o.v;
      return n;
    }
    function u(e) {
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
    function c(e) {
      if (e == null || typeof e != "object") return null;
      var t = e,
        n = d(t),
        r = d(t.also);
      return n == null
        ? r
        : r != null && r.platform !== n.platform
          ? babelHelpers.extends({}, n, { also: r })
          : n;
    }
    function d(t) {
      if (t == null || typeof t != "object") return null;
      var n = t,
        r = n.platform,
        o = { comments: e(n.comments), likes: e(n.likes), shares: e(n.shares) },
        a = n.since_posted === !0,
        i = u(n.start),
        l = u(n.end),
        c = i != null && l != null && i <= l;
      if (
        (r !== "facebook" && r !== "instagram") ||
        Object.values(o).every(function (e) {
          return e == null;
        }) ||
        (r === "instagram" && !a) ||
        (!a && !c)
      )
        return null;
      var d = r === "facebook" ? s(n.reaction_types) : null,
        m = r === "facebook" && n.post_only === !0,
        p = babelHelpers.extends(
          {},
          o,
          d == null ? null : { reaction_types: d },
          {
            boosted: n.boosted === !0,
            end: a ? null : l,
            photo: r === "facebook" && a && n.photo === !0 && !m,
            platform: r,
            since_posted: a,
            start: a ? null : i,
          },
        );
      return m ? babelHelpers.extends({}, p, { post_only: !0 }) : p;
    }
    i.default = c;
  },
  66,
);
