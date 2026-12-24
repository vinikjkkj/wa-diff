__d(
  "WAWebHatchJarvisNodeCard",
  [
    "fbt",
    "WAWebClock",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchJsonReaders",
    "WAWebHatchScheduledTaskTime",
    "WAWebMapUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1,
      u = 864e5,
      c = 23,
      d = 59,
      m = 90,
      p = 180,
      _ = /^(\d{4})-(\d{2})-(\d{2})$/,
      f = { icon: "reminder", type: "icon" },
      g = { icon: "alarm", type: "icon" },
      h = { icon: "location", type: "icon" },
      y = new Map([
        ["calendar", S],
        ["clock", L],
        ["contacts", E],
        ["geofence", k],
        ["reminder", R],
      ]);
    function C(t) {
      var n,
        r,
        a = o("WAWebHatchJsonReaders").readField(t, "version");
      if ((a != null && a !== e) || b(t)) return null;
      var i = y.get(
          (n =
            (r = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(t, "type"),
            )) == null
              ? void 0
              : r.toLowerCase()) != null
            ? n
            : "",
        ),
        l = v(t);
      return i != null && l != null ? i(l) : null;
    }
    function b(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "supported_clients");
      return (
        Array.isArray(t) &&
        t.some(function (e) {
          return (
            typeof e == "string" && o("WAWebHatchJarvisWidgets").text(e) != null
          );
        })
      );
    }
    function v(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "data");
      if (typeof t != "string")
        return o("WAWebHatchJsonReaders").isObject(t) ? t : null;
      try {
        var n = JSON.parse(t);
        return o("WAWebHatchJsonReaders").isObject(n) ? n : null;
      } catch (e) {
        return null;
      }
    }
    function S(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : D(o("WAWebHatchJsonReaders").readObjects(e, "events").map($), null);
    }
    function R(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : D(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "reminders")
              .map(function (e) {
                return x(
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "label"),
                  ),
                  B(e),
                  f,
                );
              }),
            s._(/*BTDS*/ "").toString(),
          );
    }
    function L(e) {
      var t;
      return ((t = o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      )) == null
        ? void 0
        : t.toLowerCase()) !== "set"
        ? null
        : D(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "alarms")
              .map(function (e) {
                return x(
                  W(e),
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "label"),
                  ),
                  g,
                );
              }),
            s._(/*BTDS*/ "").toString(),
          );
    }
    function E(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : D(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "contacts")
              .map(function (e) {
                var t = o("WAWebHatchJarvisWidgets").text(
                  o("WAWebHatchJsonReaders").readString(e, "name"),
                );
                return x(
                  t,
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "number"),
                  ),
                  { name: t, type: "person" },
                );
              }),
            s._(/*BTDS*/ "").toString(),
          );
    }
    function k(e) {
      var t = o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "label"),
      );
      return t == null
        ? null
        : D(
            [
              babelHelpers.extends(
                {},
                w(
                  t,
                  T(
                    o("WAWebHatchJarvisWidgets").text(
                      o("WAWebHatchJsonReaders").readString(e, "trigger"),
                    ),
                  ),
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "address"),
                  ),
                  h,
                ),
                { action: I(e) },
              ),
            ],
            s._(/*BTDS*/ "").toString(),
          );
    }
    function I(e) {
      var t = o("WAWebHatchJsonReaders").readNumber(e, "latitude"),
        n = o("WAWebHatchJsonReaders").readNumber(e, "longitude");
      return t != null && n != null && Math.abs(t) <= m && Math.abs(n) <= p
        ? {
            label: s._(/*BTDS*/ "").toString(),
            url: o("WAWebMapUtils").getMapUrl({ lat: t, lng: n }),
          }
        : null;
    }
    function T(e) {
      return (function (e) {
        return e === "enter"
          ? s._(/*BTDS*/ "").toString()
          : e === "exit"
            ? s._(/*BTDS*/ "").toString()
            : e === "enter_or_exit"
              ? s._(/*BTDS*/ "").toString()
              : null;
      })(e == null ? void 0 : e.toLowerCase());
    }
    function D(e, t) {
      var n = e.filter(Boolean);
      return n.length > 0
        ? { moreRows: [], rows: n, subtitle: null, title: t }
        : null;
    }
    function x(e, t, n) {
      var r = e != null ? e : t;
      return r != null ? w(r, e != null ? t : null, null, n) : null;
    }
    function $(e) {
      var t,
        n = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "title"),
        ),
        r = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "location"),
        ),
        a = H(e, "start_time"),
        i = (t = n != null ? n : r) != null ? t : a != null ? M() : null;
      return i == null
        ? null
        : {
            body: n != null ? r : null,
            flight: null,
            imageUrl: null,
            linkUrl: null,
            metaText: null,
            section:
              a != null
                ? o("WAWebHatchScheduledTaskTime").formatDay(a, P(e, a))
                : null,
            title: i,
            trailing: a != null ? A(e, a) : null,
          };
    }
    function P(e, t) {
      return o("WAWebHatchJsonReaders").readBool(e, "all_day") === !0
        ? N(t)
        : void 0;
    }
    function N(e) {
      return e.getTime() % u === 0 ? "UTC" : void 0;
    }
    function M() {
      return s._(/*BTDS*/ "").toString();
    }
    function w(e, t, n, r) {
      return {
        body: t,
        flight: null,
        imageUrl: null,
        leading: r,
        linkUrl: null,
        metaText: n,
        title: e,
      };
    }
    function A(e, t) {
      if (o("WAWebHatchJsonReaders").readBool(e, "all_day") === !0)
        return { primary: s._(/*BTDS*/ "").toString(), secondary: null };
      var n = H(e, "end_time");
      return {
        primary: o("WAWebHatchScheduledTaskTime").formatTime(t, void 0),
        secondary: n != null && n > t ? F(t, n) : null,
      };
    }
    function F(e, t) {
      return O(e, t)
        ? o("WAWebHatchScheduledTaskTime").formatTime(t, void 0)
        : G().format(t);
    }
    function O(e, t) {
      return e.toDateString() === t.toDateString();
    }
    function B(e) {
      var t,
        n,
        r = H(e, "trigger_time_ms");
      return (t = (n = q(e)) != null ? n : r != null ? G().format(r) : null) !=
        null
        ? t
        : V(o("WAWebHatchJsonReaders").readString(e, "due_day"));
    }
    function W(e) {
      var t = H(e, "trigger_time_ms"),
        n = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "timezone"),
        );
      return t != null && n != null
        ? o("WAWebHatchScheduledTaskTime").formatTime(t, void 0)
        : q(e);
    }
    function q(e) {
      var t = o("WAWebHatchJsonReaders").readInteger(e, "hour"),
        n = o("WAWebHatchJsonReaders").readInteger(e, "minute");
      return t != null && n != null && U(t, c) && U(n, d)
        ? o("WAWebHatchScheduledTaskTime").formatTimeOfDay({
            hour: t,
            minute: n,
          })
        : null;
    }
    function U(e, t) {
      return e >= 0 && e <= t;
    }
    function V(e) {
      var t = _.exec(e != null ? e : "");
      if (t == null) return null;
      var n = t.slice(1).map(Number),
        r = n[0],
        a = n[1],
        i = n[2],
        l = new Date(r, a - 1, i);
      return l.getMonth() === a - 1 && l.getDate() === i
        ? o("WAWebHatchScheduledTaskTime").formatDay(l, void 0)
        : null;
    }
    function H(e, t) {
      var n = o("WAWebHatchJsonReaders").readNumber(e, t),
        r = n != null && n > 0 ? new Date(n) : null;
      return r != null && Number.isFinite(r.getTime()) ? r : null;
    }
    function G() {
      return new Intl.DateTimeFormat(
        o("WAWebHatchScheduledTaskTime").getHatchDateLocale(),
        {
          day: "numeric",
          hour: "numeric",
          hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
          minute: "numeric",
          month: "short",
          weekday: "short",
        },
      );
    }
    l.hatchJarvisNodeCard = C;
  },
  226,
);
