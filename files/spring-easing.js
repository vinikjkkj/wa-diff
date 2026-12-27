__d(
  "spring-easing",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return -e.tension * e.x - e.friction * e.v;
    }
    function l(t, n, r) {
      var o = {
        x: t.x + r.dx * n,
        v: t.v + r.dv * n,
        tension: t.tension,
        friction: t.friction,
      };
      return { dx: o.v, dv: e(o) };
    }
    function s(t, n) {
      var r = { dx: t.v, dv: e(t) },
        o = l(t, n * 0.5, r),
        a = l(t, n * 0.5, o),
        i = l(t, n, a),
        s = (1 / 6) * (r.dx + 2 * (o.dx + a.dx) + i.dx),
        u = (1 / 6) * (r.dv + 2 * (o.dv + a.dv) + i.dv);
      return ((t.x = t.x + s * n), (t.v = t.v + u * n), t);
    }
    function u(e, t, n) {
      var r = { x: -1, v: 0, tension: null, friction: null },
        o = [0],
        a = 0,
        i = 1 / 1e4,
        l = 16 / 1e3,
        c,
        d,
        m;
      for (
        e = parseFloat(e) || 500,
          t = parseFloat(t) || 20,
          n = n || null,
          r.tension = e,
          r.friction = t,
          c = n !== null,
          c ? ((a = u(e, t)), (d = (a / n) * l)) : (d = l);
        (m = s(m || r, d)),
          o.push(1 + m.x),
          (a += 16),
          Math.abs(m.x) > i && Math.abs(m.v) > i;
      );
      return c
        ? function (e) {
            return o[(e * (o.length - 1)) | 0];
          }
        : a;
    }
    a.exports = u;
  },
  null,
);
