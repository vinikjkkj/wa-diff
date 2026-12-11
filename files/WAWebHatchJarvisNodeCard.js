__d(
  "WAWebHatchJarvisNodeCard",
  [
    "fbt",
    "WAWebClock",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchJsonReaders",
    "WAWebHatchScheduledTaskTime",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1,
      u = 864e5,
      c = 23,
      d = 59,
      m = /^(\d{4})-(\d{2})-(\d{2})$/,
      p = { icon: "reminder", type: "icon" },
      _ = { icon: "alarm", type: "icon" },
      f = new Map([
        ["calendar", C],
        ["clock", v],
        ["contacts", S],
        ["reminder", b],
      ]);
    function g(t) {
      var n,
        r,
        a = o("WAWebHatchJsonReaders").readField(t, "version");
      if ((a != null && a !== e) || h(t)) return null;
      var i = f.get(
          (n =
            (r = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(t, "type"),
            )) == null
              ? void 0
              : r.toLowerCase()) != null
            ? n
            : "",
        ),
        l = y(t);
      return i != null && l != null ? i(l) : null;
    }
    function h(e) {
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
    function y(e) {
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
    function C(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : R(o("WAWebHatchJsonReaders").readObjects(e, "events").map(E), null);
    }
    function b(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : R(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "reminders")
              .map(function (e) {
                return L(
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "label"),
                  ),
                  N(e),
                  p,
                );
              }),
            s._(/*BTDS*/ "").toString(),
          );
    }
    function v(e) {
      var t;
      return ((t = o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      )) == null
        ? void 0
        : t.toLowerCase()) !== "set"
        ? null
        : R(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "alarms")
              .map(function (e) {
                return L(
                  M(e),
                  o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "label"),
                  ),
                  _,
                );
              }),
            s._(/*BTDS*/ "").toString(),
          );
    }
    function S(e) {
      return o("WAWebHatchJarvisWidgets").text(
        o("WAWebHatchJsonReaders").readString(e, "action"),
      ) == null
        ? null
        : R(
            o("WAWebHatchJsonReaders")
              .readObjects(e, "contacts")
              .map(function (e) {
                var t = o("WAWebHatchJarvisWidgets").text(
                  o("WAWebHatchJsonReaders").readString(e, "name"),
                );
                return L(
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
    function R(e, t) {
      var n = e.filter(Boolean);
      return n.length > 0 ? { rows: n, subtitle: null, title: t } : null;
    }
    function L(e, t, n) {
      var r = e != null ? e : t;
      return r != null ? D(r, e != null ? t : null, null, n) : null;
    }
    function E(e) {
      var t,
        n = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "title"),
        ),
        r = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "location"),
        ),
        a = O(e, "start_time"),
        i = (t = n != null ? n : r) != null ? t : a != null ? T() : null;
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
                ? o("WAWebHatchScheduledTaskTime").formatDay(a, k(e, a))
                : null,
            title: i,
            trailing: a != null ? x(e, a) : null,
          };
    }
    function k(e, t) {
      return o("WAWebHatchJsonReaders").readBool(e, "all_day") === !0
        ? I(t)
        : void 0;
    }
    function I(e) {
      return e.getTime() % u === 0 ? "UTC" : void 0;
    }
    function T() {
      return s._(/*BTDS*/ "").toString();
    }
    function D(e, t, n, r) {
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
    function x(e, t) {
      if (o("WAWebHatchJsonReaders").readBool(e, "all_day") === !0)
        return { primary: s._(/*BTDS*/ "").toString(), secondary: null };
      var n = O(e, "end_time");
      return {
        primary: o("WAWebHatchScheduledTaskTime").formatTime(t, void 0),
        secondary: n != null && n > t ? $(t, n) : null,
      };
    }
    function $(e, t) {
      return P(e, t)
        ? o("WAWebHatchScheduledTaskTime").formatTime(t, void 0)
        : B().format(t);
    }
    function P(e, t) {
      return e.toDateString() === t.toDateString();
    }
    function N(e) {
      var t,
        n,
        r = O(e, "trigger_time_ms");
      return (t = (n = w(e)) != null ? n : r != null ? B().format(r) : null) !=
        null
        ? t
        : F(o("WAWebHatchJsonReaders").readString(e, "due_day"));
    }
    function M(e) {
      var t = O(e, "trigger_time_ms"),
        n = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "timezone"),
        );
      return t != null && n != null
        ? o("WAWebHatchScheduledTaskTime").formatTime(t, void 0)
        : w(e);
    }
    function w(e) {
      var t = o("WAWebHatchJsonReaders").readInteger(e, "hour"),
        n = o("WAWebHatchJsonReaders").readInteger(e, "minute");
      return t != null && n != null && A(t, c) && A(n, d)
        ? o("WAWebHatchScheduledTaskTime").formatTimeOfDay({
            hour: t,
            minute: n,
          })
        : null;
    }
    function A(e, t) {
      return e >= 0 && e <= t;
    }
    function F(e) {
      var t = m.exec(e != null ? e : "");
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
    function O(e, t) {
      var n = o("WAWebHatchJsonReaders").readNumber(e, t),
        r = n != null && n > 0 ? new Date(n) : null;
      return r != null && Number.isFinite(r.getTime()) ? r : null;
    }
    function B() {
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
    l.hatchJarvisNodeCard = g;
  },
  226,
);
