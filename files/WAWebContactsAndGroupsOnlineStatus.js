__d(
  "WAWebContactsAndGroupsOnlineStatus",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebMexFetchOnlineOrLastStatusJob",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "WAWebStreamModel",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 5 * o("WATimeUtils").MINUTE_SECONDS,
      u = 15 * 1e3,
      c = 2 * s,
      d = 1e3,
      m = new Map(),
      p = new Map(),
      _ = new Set(),
      f = new Map(),
      g = null,
      h = null,
      y = null;
    function C(e) {
      (b(),
        (y = e),
        (h = window.setInterval(L, u)),
        document.addEventListener("visibilitychange", L),
        window.addEventListener("focus", L),
        o("WAWebStreamModel").Stream.on("change:available", L),
        o("WAWebSocketModel").Socket.on("change:stream", L));
    }
    function b() {
      y != null &&
        ((y = null),
        h != null && (window.clearInterval(h), (h = null)),
        I(),
        f.clear(),
        document.removeEventListener("visibilitychange", L),
        window.removeEventListener("focus", L),
        o("WAWebStreamModel").Stream.off("change:available", L),
        o("WAWebSocketModel").Socket.off("change:stream", L),
        $());
    }
    function v(e) {
      y == null ||
        !T(e) ||
        (f.set(e.toString(), e), g != null || (g = window.setTimeout(E, d)));
    }
    function S(e) {
      var t = m.get(e.toString());
      return t != null && D(t) ? t.status : null;
    }
    function R() {
      return Array.from(m.values())
        .filter(function (e) {
          var t;
          return ((t = e.status) == null ? void 0 : t.isOnline) === !0 && D(e);
        })
        .map(function (e) {
          return e.key;
        });
    }
    function L() {
      var e;
      (x(),
        (e = y) == null ||
          e.getHeldKeys().forEach(function (e) {
            T(e) && f.set(e.toString(), e);
          }),
        E());
    }
    function E() {
      I();
      var e = y;
      if (
        !(
          e == null ||
          f.size === 0 ||
          document.visibilityState === "hidden" ||
          !o("WAWebStreamModel").Stream.available ||
          o("WAWebSocketModel").Socket.stream !==
            o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED
        )
      ) {
        var t = new Set(
            e.getHeldKeys().map(function (e) {
              return e.toString();
            }),
          ),
          n = Array.from(f.values()).filter(function (e) {
            return t.has(e.toString()) && T(e);
          });
        (f.clear(), n.length > 0 && k(n, e));
      }
    }
    function k(t, n) {
      var a = o("WATimeUtils").unixTime();
      (t.forEach(function (e) {
        (p.set(e.toString(), a), _.add(e.toString()));
      }),
        o("WAWebMexFetchOnlineOrLastStatusJob")
          .fetchOnlineOrLastStatus(t)
          .then(
            function (e) {
              var n,
                r = o("WATimeUtils").unixTime();
              (t.forEach(function (t) {
                var n;
                m.set(t.toString(), {
                  at: r,
                  key: t,
                  status: (n = e.get(t)) != null ? n : null,
                });
              }),
                (n = y) == null || n.onChange());
            },
            function (a) {
              (t.forEach(function (e) {
                return p.delete(e.toString());
              }),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[contacts-and-groups] online status request failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(a))
                  .sendLogs("contacts-and-groups-online-status-failed"),
                y === n && (b(), n.onFailure()));
            },
          )
          .finally(function () {
            (t.forEach(function (e) {
              return _.delete(e.toString());
            }),
              y != null && y !== n && L());
          }));
    }
    function I() {
      g != null && (window.clearTimeout(g), (g = null));
    }
    function T(e) {
      var t = p.get(e.toString());
      return (
        !_.has(e.toString()) &&
        (t == null || o("WATimeUtils").unixTime() - t >= s)
      );
    }
    function D(e) {
      return o("WATimeUtils").unixTime() - e.at < c;
    }
    function x() {
      var e = !1;
      if (
        (m.forEach(function (t, n) {
          D(t) || (m.delete(n), (e = !0));
        }),
        e)
      ) {
        var t;
        (t = y) == null || t.onChange();
      }
    }
    function $() {
      (m.forEach(function (e, t) {
        D(e) || m.delete(t);
      }),
        p.forEach(function (e, t) {
          !_.has(t) && o("WATimeUtils").unixTime() - e >= s && p.delete(t);
        }));
    }
    ((l.ONLINE_STATUS_REFRESH_SECONDS = s),
      (l.startOnlineStatusVisit = C),
      (l.endOnlineStatusVisit = b),
      (l.requestOnlineStatus = v),
      (l.getOnlineStatus = S),
      (l.getOnlineStatusKeys = R));
  },
  98,
);
