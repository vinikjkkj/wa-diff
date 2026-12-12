__d(
  "WAWebHatchDeliveryStops",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2,
      s = 23,
      u = 60,
      c = 60 * 1e3,
      d =
        /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/,
      m = /^([+-])(\d{2}):(\d{2})$/,
      p = /^[+-]/,
      _ = /^[A-Z]/,
      f = "pickup",
      g = "dropoff",
      h = "estimated",
      y = ["short", "line1", "locality", "region", "postal_code", "country"];
    function C(t) {
      var n = o("WAWebHatchJsonReaders").readField(t, "stops");
      if (!Array.isArray(n) || n.length !== e)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var r = n.map(function (e) {
          return b(e);
        }),
        a = r[0],
        i = r[1];
      if (a.role === i.role || a.stop.id === i.stop.id)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var l = r.find(function (e) {
          return e.role === f;
        }),
        s = r.find(function (e) {
          return e.role === g;
        });
      if (l == null || s == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { pickup: l.stop, dropoff: s.stop };
    }
    function b(e) {
      var t = o("WAWebHatchJsonReaders").requireText(e, "role");
      if (t !== f && t !== g)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = o("WAWebHatchJsonReaders").requireText(e, "id"),
        r = o("WAWebHatchJsonReaders").optObject(e, "address"),
        a = o("WAWebHatchJsonReaders").requireText(r, "formatted"),
        i = o("WAWebHatchJsonReaders").optText(e, "instructions");
      for (var l of y) o("WAWebHatchJsonReaders").optString(r, l);
      var s = o("WAWebHatchJsonReaders").optObject(e, "contact"),
        u =
          s != null ? o("WAWebHatchJsonReaders").requireText(s, "name") : null;
      s != null && o("WAWebHatchJsonReaders").optString(s, "phone_number");
      var c = o("WAWebHatchJsonReaders").optObject(e, "time");
      return {
        role: t,
        stop: {
          id: n,
          formattedAddress: a,
          shortAddress: o("WAWebHatchJsonReaders").optText(r, "short"),
          contactName: u,
          time: c != null ? R(c) : null,
          handoff: v(e),
          instructions: i,
        },
      };
    }
    function v(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "handoff");
      return (function (e) {
        if (
          e === "meet_at_door" ||
          e === "leave_at_door" ||
          e === "curbside" ||
          e === "leave_in_lobby"
        ) {
          var t = e;
          return t;
        }
        return null;
      })(t);
    }
    function S(e) {
      if (
        e !== "estimated" &&
        e !== "estimated_window" &&
        e !== "scheduled_window"
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e;
    }
    function R(e) {
      var t = S(o("WAWebHatchJsonReaders").requireText(e, "kind")),
        n = L(o("WAWebHatchJsonReaders").requireString(e, "start_at")),
        r = o("WAWebHatchJsonReaders").requireText(e, "time_zone");
      if (!k(r))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var a = o("WAWebHatchJsonReaders").readField(e, "end_at");
      if (t === h) {
        if (a != null)
          throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return { kind: t, startAtMs: n, endAtMs: null, timeZone: r };
      }
      var i = L(o("WAWebHatchJsonReaders").requireString(e, "end_at"));
      if (i < n)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { kind: t, startAtMs: n, endAtMs: i, timeZone: r };
    }
    function L(e) {
      var t = d.exec(e);
      if (t == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = t[1],
        r = t[2],
        a = t[3],
        i = t[4],
        l = t[5],
        s = t[6],
        u = t[7],
        m = Date.UTC(
          Number(n),
          Number(r) - 1,
          Number(a),
          Number(i),
          Number(l),
          Number(s),
        ),
        p = new Date(m);
      if (
        p.getUTCFullYear() !== Number(n) ||
        p.getUTCMonth() !== Number(r) - 1 ||
        p.getUTCDate() !== Number(a) ||
        p.getUTCHours() !== Number(i) ||
        p.getUTCMinutes() !== Number(l) ||
        p.getUTCSeconds() !== Number(s)
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return m - E(u) * c;
    }
    function E(e) {
      if (e === "Z") return 0;
      var t = m.exec(e);
      if (t == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = t[1],
        r = t[2],
        a = t[3];
      if (Number(r) > s || Number(a) >= u)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var i = Number(r) * u + Number(a);
      return n === "-" ? -i : i;
    }
    function k(e) {
      if (
        p.test(e) ||
        !e.split("/").every(function (e) {
          return _.test(e);
        })
      )
        return !1;
      var t;
      try {
        t = new Intl.DateTimeFormat(void 0, { timeZone: e }).resolvedOptions()
          .timeZone;
      } catch (e) {
        return !1;
      }
      return t == null ? !1 : t === e || t.toLowerCase() !== e.toLowerCase();
    }
    l.decodeHatchDeliveryStops = C;
  },
  98,
);
