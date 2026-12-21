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
      R = 0,
      L = null,
      E = new EventTarget(),
      k = S,
      I = null;
    function T() {
      return E;
    }
    function D() {
      (R++, R === 1 && x());
      var e = !0;
      return function () {
        e && ((e = !1), R--, R === 0 && $());
      };
    }
    function x() {
      var e = [
        new (o("WAWebUIListener").Listener)(
          o("WAWebPresenceCollection").PresenceCollection,
          "add remove reset change:isOnline",
          P,
        ),
        new (o("WAWebUIListener").Listener)(
          o("WAWebPresenceCollection").PresenceCollection,
          "change:chatstate.t change:chatstate.deny",
          N,
        ),
      ];
      (e.forEach(function (e) {
        return e.engage();
      }),
        (L = e));
    }
    function $() {
      var e;
      ((e = L) == null ||
        e.forEach(function (e) {
          return e.disengage();
        }),
        (L = null));
    }
    function P() {
      (N(), E.dispatchEvent(new Event(d)));
    }
    function N() {
      E.dispatchEvent(new Event(c));
    }
    function M(e) {
      return w(e.id);
    }
    function w(e) {
      var t;
      return e.isUser()
        ? e.isLid()
          ? o("WAWebWidFactory").asUserLidOrThrow(e)
          : (t = o("WAWebLidMigrationUtils").toUserLid(e)) != null
            ? t
            : null
        : null;
    }
    function A(e) {
      return O(e, "row");
    }
    function F(e) {
      var t = e.map(function (e) {
        return O(e, "prefetch");
      });
      return function () {
        t.forEach(function (e) {
          return e();
        });
      };
    }
    function O(e, t) {
      var n,
        o,
        a,
        i = e.toString();
      b == null && W();
      var l =
        (n =
          (o = (a = g.get(i)) != null ? a : t === "row" ? h.get(i) : null) !=
          null
            ? o
            : G(i, t)) != null
          ? n
          : z(e, t);
      if (l == null) return r("WAWebNoop");
      var s = l.rowHolds > 0;
      return (
        B(l, t, 1),
        b === "batch" && t === "row" && !s && g.get(i) === l && Q(i, l),
        function () {
          (B(l, t, -1),
            l.prefetchHolds + l.rowHolds <= 0
              ? te(i, l)
              : l.rowHolds <= 0 && ne());
        }
      );
    }
    function B(e, t, n) {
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
    function W() {
      if (!q()) {
        b = "subscribe";
        return;
      }
      ((b = "batch"),
        o("WAWebContactsAndGroupsOnlineStatus").startOnlineStatusVisit({
          getHeldKeys: U,
          onChange: P,
          onFailure: V,
        }));
    }
    function q() {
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
    function U() {
      var e = [];
      return (
        g.forEach(function (t, n) {
          var r;
          t.rowHolds === 0 &&
            !X(n) &&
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
    function V() {
      b === "batch" &&
        ((b = "subscribe"),
        o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
        g.forEach(function (e, t) {
          X(t) || Y(t, e);
        }),
        J(),
        P());
    }
    function H() {
      b == null ||
        g.size > 0 ||
        h.size > 0 ||
        y.size > 0 ||
        (b === "batch" &&
          o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
        (b = null));
    }
    function G(e, t) {
      var n = y.get(e);
      return (
        n == null ||
          t === "prefetch" ||
          (y.delete(e), j("row") ? K(e, n, "row") : h.set(e, n)),
        n
      );
    }
    function z(e, t) {
      var n = e.toString(),
        r = { presenceKey: e, prefetchHolds: 0, rowHolds: 0 };
      return j(t)
        ? (K(n, r, t), r)
        : t === "prefetch"
          ? null
          : (h.set(n, r), r);
    }
    function j(e) {
      return h.size > 0 ? !1 : g.size < u || (e === "row" && ee());
    }
    function K(e, t, n) {
      if ((g.set(e, t), b === "batch" && n === "prefetch")) {
        o("WAWebContactsAndGroupsOnlineStatus").requestOnlineStatus(
          t.presenceKey,
        );
        return;
      }
      Q(e, t);
    }
    function Q(e, t) {
      (X(e) || Y(e, t), J());
    }
    function X(e) {
      var t = v.get(e);
      return t != null && o("WATimeUtils").unixTime() - t.at < m;
    }
    function Y(e, t) {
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
              i != null && i !== t && Y(e, i);
            }
            te(e, t);
          }));
    }
    var J = r("once")(function () {
      (o("WAWebStreamModel").Stream.on("change:available", Z),
        o("WAWebSocketModel").Socket.on("change:stream", Z),
        o("WAWebPresenceCollection").PresenceCollection.on(
          "reset",
          function () {
            return v.clear();
          },
        ));
    });
    function Z() {
      !o("WAWebStreamModel").Stream.available ||
        o("WAWebSocketModel").Socket.stream !==
          o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED ||
        (v.clear(),
        g.forEach(function (e, t) {
          (b !== "batch" || e.rowHolds > 0) && Y(t, e);
        }));
    }
    function ee() {
      var e = null;
      g.forEach(function (t, n) {
        t.rowHolds === 0 && (e = n);
      });
      var t = e;
      if (t == null) return !1;
      var n = g.get(t);
      return (g.delete(t), b === "batch" && n != null && y.set(t, n), !0);
    }
    function te(e, t) {
      (h.get(e) === t
        ? h.delete(e)
        : y.get(e) === t
          ? y.delete(e)
          : g.get(e) === t && (g.delete(e), ne()),
        H());
    }
    function ne() {
      C || (h.size === 0 && y.size === 0) || ((C = !0), queueMicrotask(re));
    }
    function re() {
      C = !1;
      for (var e of h) {
        var t = e[0],
          n = e[1];
        if (g.size >= u && !ee()) return;
        (h.delete(t), K(t, n, "row"));
      }
      for (var r of y) {
        var o = r[0],
          a = r[1];
        if (g.size >= u) return;
        (y.delete(o), K(o, a, "prefetch"));
      }
    }
    function oe(e) {
      var t, n;
      return e == null
        ? !1
        : ((t = se(e)) == null ? void 0 : t.isOnline) === !0 ||
            ((n = le(e)) == null ? void 0 : n.isOnline) === !0;
    }
    function ae() {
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
                  return ((t = se(e)) == null ? void 0 : t.isOnline) === !0;
                })
            : [],
          Array.from(ue().values())
            .filter(function (e) {
              var t,
                n = e.key;
              return ((t = le(n)) == null ? void 0 : t.isOnline) === !0;
            })
            .map(function (e) {
              var t = e.key;
              return t;
            }),
        ),
      );
    }
    function ie(e) {
      var t,
        n = e == null ? null : se(e);
      return (n == null ? void 0 : n.isOnline) === !0
        ? n
        : (t = le(e)) != null
          ? t
          : n;
    }
    function le(e) {
      var t,
        n =
          e == null
            ? null
            : (t = ue().get(e.toString())) == null
              ? void 0
              : t.presence;
      return n == null || e == null ? null : se(e) == null ? n : null;
    }
    function se(e) {
      var t = o("WAWebPresenceCollection").PresenceCollection.get(e),
        n = t == null ? null : ce(t);
      return n == null &&
        b === "batch" &&
        (t == null ? void 0 : t.hasData) !== !0
        ? o("WAWebContactsAndGroupsOnlineStatus").getOnlineStatus(e)
        : n;
    }
    function ue() {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return S;
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      if (k.size === 0 || I !== e) {
        var t = o("WATimeUtils").unixTime();
        ((k = new Map(
          r("compactMap")(
            o("WAWebContactsAndGroupsSampleData").getSampleContacts(),
            M,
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
          (I = e));
      }
      return k;
    }
    function ce(e) {
      if (e.isOnline === !0) return { isOnline: !0, lastSeen: null };
      var t = e.chatstate,
        n = t != null && t.deny !== !0 ? t.t : null;
      return n == null ? null : { isOnline: !1, lastSeen: n };
    }
    ((l.MAX_PRESENCE_ROWS = u),
      (l.PRESENCE_CHANGE = c),
      (l.ONLINE_CHANGE = d),
      (l.getPresenceEvents = T),
      (l.holdPresenceEvents = D),
      (l.getContactPresenceKey = M),
      (l.getContactPresenceKeyForId = w),
      (l.requestContactPresence = A),
      (l.prefetchContactPresence = F),
      (l.isContactOnline = oe),
      (l.getOnlinePresenceKeys = ae),
      (l.getContactPresence = ie));
  },
  98,
);
