__d(
  "WAWebContactsAndGroupsPresence",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebContactsAndGroupsOnlineStatus",
    "WAWebContactsAndGroupsSampleData",
    "WAWebLidMigrationUtils",
    "WAWebNoop",
    "WAWebPresenceCollection",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "WAWebStreamModel",
    "WAWebUIListener",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
    "justknobx",
    "once",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 30,
      c = "change",
      d = "online-change",
      m = 5 * o("WATimeUtils").MINUTE_SECONDS,
      p = 4,
      _ = 16,
      f = 13,
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = !1,
      b = null,
      v = new Map(),
      S = new Map(),
      R = new EventTarget(),
      L = S,
      E = null;
    function k() {
      return (I(), R);
    }
    var I = r("once")(function () {
      (new (o("WAWebUIListener").Listener)(
        o("WAWebPresenceCollection").PresenceCollection,
        "add remove reset change:isOnline",
        T,
      ).engage(),
        new (o("WAWebUIListener").Listener)(
          o("WAWebPresenceCollection").PresenceCollection,
          "change:chatstate.t change:chatstate.deny",
          D,
        ).engage());
    });
    function T() {
      (D(), R.dispatchEvent(new Event(d)));
    }
    function D() {
      R.dispatchEvent(new Event(c));
    }
    function x(e) {
      return $(e.id);
    }
    function $(e) {
      var t;
      return e.isUser()
        ? e.isLid()
          ? o("WAWebWidFactory").asUserLidOrThrow(e)
          : (t = o("WAWebLidMigrationUtils").toUserLid(e)) != null
            ? t
            : null
        : null;
    }
    function P(e) {
      return M(e, "row");
    }
    function N(e) {
      var t = e.map(function (e) {
        return M(e, "prefetch");
      });
      return function () {
        t.forEach(function (e) {
          return e();
        });
      };
    }
    function M(e, t) {
      var n,
        o,
        a,
        i = e.toString();
      b == null && A();
      var l =
        (n =
          (o = (a = g.get(i)) != null ? a : t === "row" ? h.get(i) : null) !=
          null
            ? o
            : q(i, t)) != null
          ? n
          : U(e, t);
      if (l == null) return r("WAWebNoop");
      var s = l.rowHolds > 0;
      return (
        w(l, t, 1),
        b === "batch" && t === "row" && !s && g.get(i) === l && G(i, l),
        function () {
          (w(l, t, -1),
            l.prefetchHolds + l.rowHolds <= 0
              ? Y(i, l)
              : l.rowHolds <= 0 && J());
        }
      );
    }
    function w(e, t, n) {
      e: {
        if (t === "prefetch") {
          e.prefetchHolds += n;
          break e;
        }
        if (t === "row") {
          e.rowHolds += n;
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function A() {
      if (!F()) {
        b = "subscribe";
        return;
      }
      ((b = "batch"),
        o("WAWebContactsAndGroupsOnlineStatus").startOnlineStatusVisit({
          getHeldKeys: O,
          onChange: T,
          onFailure: B,
        }));
    }
    function F() {
      try {
        return r("justknobx")._("9125");
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-and-groups] batch online status knob unreadable, using subscriptions",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    function O() {
      var e = [];
      return (
        g.forEach(function (t, n) {
          var r;
          t.rowHolds === 0 &&
            !z(n) &&
            ((r = o("WAWebPresenceCollection").PresenceCollection.get(
              t.presenceKey,
            )) == null
              ? void 0
              : r.hasData) !== !0 &&
            e.push(t.presenceKey);
        }),
        e
      );
    }
    function B() {
      b === "batch" &&
        ((b = "subscribe"),
        o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
        g.forEach(function (e, t) {
          z(t) || j(t, e);
        }),
        K(),
        T());
    }
    function W() {
      b == null ||
        g.size > 0 ||
        h.size > 0 ||
        y.size > 0 ||
        (b === "batch" &&
          o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
        (b = null));
    }
    function q(e, t) {
      var n = y.get(e);
      return (
        n == null ||
          t === "prefetch" ||
          (y.delete(e), V("row") ? H(e, n, "row") : h.set(e, n)),
        n
      );
    }
    function U(e, t) {
      var n = e.toString(),
        r = { presenceKey: e, prefetchHolds: 0, rowHolds: 0 };
      return V(t)
        ? (H(n, r, t), r)
        : t === "prefetch"
          ? null
          : (h.set(n, r), r);
    }
    function V(e) {
      return h.size > 0 ? !1 : g.size < u || (e === "row" && X());
    }
    function H(e, t, n) {
      if ((g.set(e, t), b === "batch" && n === "prefetch")) {
        o("WAWebContactsAndGroupsOnlineStatus").requestOnlineStatus(
          t.presenceKey,
        );
        return;
      }
      G(e, t);
    }
    function G(e, t) {
      (z(e) || j(e, t), K());
    }
    function z(e) {
      var t = v.get(e);
      return t != null && o("WATimeUtils").unixTime() - t.at < m;
    }
    function j(e, t) {
      var n = { at: o("WATimeUtils").unixTime() };
      (v.set(e, n),
        o("WAWebPresenceCollection")
          .PresenceCollection.find(t.presenceKey)
          .catch(function (a) {
            if (
              (o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "requestContactPresence: subscribing failed",
                    ])),
                )
                .catching(r("getErrorSafe")(a)),
              v.get(e) === n)
            ) {
              v.delete(e);
              var i = g.get(e);
              i != null && i !== t && j(e, i);
            }
            Y(e, t);
          }));
    }
    var K = r("once")(function () {
      (o("WAWebStreamModel").Stream.on("change:available", Q),
        o("WAWebSocketModel").Socket.on("change:stream", Q),
        o("WAWebPresenceCollection").PresenceCollection.on(
          "reset",
          function () {
            return v.clear();
          },
        ));
    });
    function Q() {
      !o("WAWebStreamModel").Stream.available ||
        o("WAWebSocketModel").Socket.stream !==
          o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED ||
        (v.clear(),
        g.forEach(function (e, t) {
          (b !== "batch" || e.rowHolds > 0) && j(t, e);
        }));
    }
    function X() {
      var e = null;
      g.forEach(function (t, n) {
        t.rowHolds === 0 && (e = n);
      });
      var t = e;
      if (t == null) return !1;
      var n = g.get(t);
      return (g.delete(t), b === "batch" && n != null && y.set(t, n), !0);
    }
    function Y(e, t) {
      (h.get(e) === t
        ? h.delete(e)
        : y.get(e) === t
          ? y.delete(e)
          : g.get(e) === t && (g.delete(e), J()),
        W());
    }
    function J() {
      C || (h.size === 0 && y.size === 0) || ((C = !0), queueMicrotask(Z));
    }
    function Z() {
      C = !1;
      for (var e of h) {
        var t = e[0],
          n = e[1];
        if (g.size >= u && !X()) return;
        (h.delete(t), H(t, n, "row"));
      }
      for (var r of y) {
        var o = r[0],
          a = r[1];
        if (g.size >= u) return;
        (y.delete(o), H(o, a, "prefetch"));
      }
    }
    function ee(e) {
      var t, n;
      return e == null
        ? !1
        : ((t = oe(e)) == null ? void 0 : t.isOnline) === !0 ||
            ((n = re(e)) == null ? void 0 : n.isOnline) === !0;
    }
    function te() {
      return new Set(
        [].concat(
          o("WAWebPresenceCollection")
            .PresenceCollection.filter(function (e) {
              return e.isOnline;
            })
            .map(function (e) {
              return e.id;
            }),
          b === "batch"
            ? o("WAWebContactsAndGroupsOnlineStatus")
                .getOnlineStatusKeys()
                .filter(function (e) {
                  var t;
                  return ((t = oe(e)) == null ? void 0 : t.isOnline) === !0;
                })
            : [],
          Array.from(ae().values())
            .filter(function (e) {
              var t,
                n = e.key;
              return ((t = re(n)) == null ? void 0 : t.isOnline) === !0;
            })
            .map(function (e) {
              var t = e.key;
              return t;
            }),
        ),
      );
    }
    function ne(e) {
      var t,
        n = e == null ? null : oe(e);
      return (n == null ? void 0 : n.isOnline) === !0
        ? n
        : (t = re(e)) != null
          ? t
          : n;
    }
    function re(e) {
      var t,
        n =
          e == null
            ? null
            : (t = ae().get(e.toString())) == null
              ? void 0
              : t.presence;
      return n == null || e == null ? null : oe(e) == null ? n : null;
    }
    function oe(e) {
      var t = o("WAWebPresenceCollection").PresenceCollection.get(e),
        n = t == null ? null : ie(t);
      return n == null &&
        b === "batch" &&
        (t == null ? void 0 : t.hasData) !== !0
        ? o("WAWebContactsAndGroupsOnlineStatus").getOnlineStatus(e)
        : n;
    }
    function ae() {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return S;
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      if (L.size === 0 || E !== e) {
        var t = o("WATimeUtils").unixTime();
        ((L = new Map(
          r("compactMap")(
            o("WAWebContactsAndGroupsSampleData").getSampleContacts(),
            x,
          )
            .slice(0, p + _)
            .map(function (e, n) {
              return [
                e.toString(),
                {
                  key: e,
                  presence:
                    n < p
                      ? { isOnline: !0, lastSeen: null }
                      : {
                          isOnline: !1,
                          lastSeen: t - n * f * o("WATimeUtils").MINUTE_SECONDS,
                        },
                },
              ];
            }),
        )),
          (E = e));
      }
      return L;
    }
    function ie(e) {
      if (e.isOnline === !0) return { isOnline: !0, lastSeen: null };
      var t = e.chatstate,
        n = t != null && t.deny !== !0 ? t.t : null;
      return n == null ? null : { isOnline: !1, lastSeen: n };
    }
    ((l.MAX_PRESENCE_ROWS = u),
      (l.PRESENCE_CHANGE = c),
      (l.ONLINE_CHANGE = d),
      (l.getPresenceEvents = k),
      (l.getContactPresenceKey = x),
      (l.getContactPresenceKeyForId = $),
      (l.requestContactPresence = P),
      (l.prefetchContactPresence = N),
      (l.isContactOnline = ee),
      (l.getOnlinePresenceKeys = te),
      (l.getContactPresence = ne));
  },
  98,
);
