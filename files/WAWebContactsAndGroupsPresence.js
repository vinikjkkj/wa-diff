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
    "WAWebPresenceModel",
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
      E = null,
      k = new EventTarget(),
      I = S,
      T = null;
    function D() {
      return k;
    }
    function x() {
      (R++, R === 1 && $());
      var e = !0;
      return function () {
        e && ((e = !1), R--, R === 0 && P());
      };
    }
    function $() {
      E = de();
      var e = [
        new (o("WAWebUIListener").Listener)(
          o("WAWebPresenceCollection").PresenceCollection,
          "add remove reset",
          N,
        ),
        new (o("WAWebUIListener").Listener)(
          o("WAWebPresenceCollection").PresenceCollection,
          "change:isOnline change:hasData change:chatstate.t change:chatstate.deny",
          w,
        ),
        new (o("WAWebUIListener").Listener)(
          o("WAWebContactsAndGroupsSampleData").contactsAndGroupsSampleData,
          "change",
          N,
        ),
      ];
      (e.forEach(function (e) {
        return e.engage();
      }),
        (L = e));
    }
    function P() {
      var e;
      ((e = L) == null ||
        e.forEach(function (e) {
          return e.disengage();
        }),
        (L = null),
        (E = null));
    }
    function N() {
      O();
      var e = E;
      if (e == null) {
        k.dispatchEvent(new Event(d));
        return;
      }
      var t = de();
      he(e, t) || ((E = t), k.dispatchEvent(new Event(d)));
    }
    function M() {
      E != null && !he(E, de()) && N();
    }
    function w(e) {
      var t,
        n = A(e);
      n != null && ((t = E) == null ? void 0 : t.has(n.id)) !== F(n)
        ? N()
        : O();
    }
    function A(e) {
      return e instanceof o("WAWebPresenceModel").Presence
        ? e
        : e instanceof o("WAWebPresenceModel").Chatstate
          ? o("WAWebPresenceCollection").PresenceCollection.get(e.id)
          : null;
    }
    function F(e) {
      var t = e.id;
      return (
        e.isOnline === !0 ||
        (t.isLid() && ue(o("WAWebWidFactory").asUserLidOrThrow(t)))
      );
    }
    function O() {
      k.dispatchEvent(new Event(c));
    }
    function B(e) {
      return W(e.id);
    }
    function W(e) {
      var t;
      return e.isUser()
        ? e.isLid()
          ? o("WAWebWidFactory").asUserLidOrThrow(e)
          : (t = o("WAWebLidMigrationUtils").toUserLid(e)) != null
            ? t
            : null
        : null;
    }
    function q(e) {
      return V(e, "row");
    }
    function U(e) {
      var t = e.map(function (e) {
        return V(e, "prefetch");
      });
      return function () {
        t.forEach(function (e) {
          return e();
        });
      };
    }
    function V(e, t) {
      var n,
        o,
        a,
        i = e.toString();
      b == null && G();
      var l =
        (n =
          (o = (a = g.get(i)) != null ? a : t === "row" ? h.get(i) : null) !=
          null
            ? o
            : X(i, t)) != null
          ? n
          : Y(e, t);
      if (l == null) return r("WAWebNoop");
      var s = l.rowHolds > 0;
      return (
        H(l, t, 1),
        b === "batch" && t === "row" && !s && g.get(i) === l && ee(i, l),
        function () {
          (H(l, t, -1),
            l.prefetchHolds + l.rowHolds <= 0
              ? ie(i, l)
              : l.rowHolds <= 0 && le());
        }
      );
    }
    function H(e, t, n) {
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
    function G() {
      if (!z()) {
        b = "subscribe";
        return;
      }
      ((b = "batch"),
        o("WAWebContactsAndGroupsOnlineStatus").startOnlineStatusVisit({
          getHeldKeys: j,
          onChange: N,
          onFailure: K,
        }),
        M());
    }
    function z() {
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
    function j() {
      var e = [];
      return (
        g.forEach(function (t, n) {
          var r;
          t.rowHolds === 0 &&
            !te(n) &&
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
    function K() {
      b === "batch" &&
        ((b = "subscribe"),
        o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
        g.forEach(function (e, t) {
          te(t) || ne(t, e);
        }),
        re(),
        N());
    }
    function Q() {
      if (!(b == null || g.size > 0 || h.size > 0 || y.size > 0)) {
        var e = b === "batch";
        (e && o("WAWebContactsAndGroupsOnlineStatus").endOnlineStatusVisit(),
          (b = null),
          e && M());
      }
    }
    function X(e, t) {
      var n = y.get(e);
      return (
        n == null ||
          t === "prefetch" ||
          (y.delete(e), J("row") ? Z(e, n, "row") : h.set(e, n)),
        n
      );
    }
    function Y(e, t) {
      var n = e.toString(),
        r = { presenceKey: e, prefetchHolds: 0, rowHolds: 0 };
      return J(t)
        ? (Z(n, r, t), r)
        : t === "prefetch"
          ? null
          : (h.set(n, r), r);
    }
    function J(e) {
      return h.size > 0 ? !1 : g.size < u || (e === "row" && ae());
    }
    function Z(e, t, n) {
      if ((g.set(e, t), b === "batch" && n === "prefetch")) {
        o("WAWebContactsAndGroupsOnlineStatus").requestOnlineStatus(
          t.presenceKey,
        );
        return;
      }
      ee(e, t);
    }
    function ee(e, t) {
      (te(e) || ne(e, t), re());
    }
    function te(e) {
      var t = v.get(e);
      return t != null && o("WATimeUtils").unixTime() - t.at < m;
    }
    function ne(e, t) {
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
              i != null && i !== t && ne(e, i);
            }
            ie(e, t);
          }));
    }
    var re = r("once")(function () {
      (o("WAWebStreamModel").Stream.on("change:available", oe),
        o("WAWebSocketModel").Socket.on("change:stream", oe),
        o("WAWebPresenceCollection").PresenceCollection.on(
          "reset",
          function () {
            return v.clear();
          },
        ));
    });
    function oe() {
      !o("WAWebStreamModel").Stream.available ||
        o("WAWebSocketModel").Socket.stream !==
          o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED ||
        (v.clear(),
        g.forEach(function (e, t) {
          (b !== "batch" || e.rowHolds > 0) && ne(t, e);
        }));
    }
    function ae() {
      var e = null;
      g.forEach(function (t, n) {
        t.rowHolds === 0 && (e = n);
      });
      var t = e;
      if (t == null) return !1;
      var n = g.get(t);
      return (g.delete(t), b === "batch" && n != null && y.set(t, n), !0);
    }
    function ie(e, t) {
      (h.get(e) === t
        ? h.delete(e)
        : y.get(e) === t
          ? y.delete(e)
          : g.get(e) === t && (g.delete(e), le()),
        Q());
    }
    function le() {
      C || (h.size === 0 && y.size === 0) || ((C = !0), queueMicrotask(se));
    }
    function se() {
      C = !1;
      for (var e of h) {
        var t = e[0],
          n = e[1];
        if (g.size >= u && !ae()) return;
        (h.delete(t), Z(t, n, "row"));
      }
      for (var r of y) {
        var o = r[0],
          a = r[1];
        if (g.size >= u) return;
        (y.delete(o), Z(o, a, "prefetch"));
      }
    }
    function ue(e) {
      var t, n;
      return e == null
        ? !1
        : ((t = _e(e)) == null ? void 0 : t.isOnline) === !0 ||
            ((n = pe(e)) == null ? void 0 : n.isOnline) === !0;
    }
    function ce() {
      return E != null ? E : de();
    }
    function de() {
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
                  return ((t = _e(e)) == null ? void 0 : t.isOnline) === !0;
                })
            : [],
          Array.from(fe().values())
            .filter(function (e) {
              var t,
                n = e.key;
              return ((t = pe(n)) == null ? void 0 : t.isOnline) === !0;
            })
            .map(function (e) {
              var t = e.key;
              return t;
            }),
        ),
      );
    }
    function me(e) {
      var t,
        n = e == null ? null : _e(e);
      return (n == null ? void 0 : n.isOnline) === !0
        ? n
        : (t = pe(e)) != null
          ? t
          : n;
    }
    function pe(e) {
      var t,
        n =
          e == null
            ? null
            : (t = fe().get(e.toString())) == null
              ? void 0
              : t.presence;
      return n == null || e == null ? null : _e(e) == null ? n : null;
    }
    function _e(e) {
      var t = o("WAWebPresenceCollection").PresenceCollection.get(e),
        n = t == null ? null : ge(t);
      return n == null &&
        b === "batch" &&
        (t == null ? void 0 : t.hasData) !== !0
        ? o("WAWebContactsAndGroupsOnlineStatus").getOnlineStatus(e)
        : n;
    }
    function fe() {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return S;
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      if (I.size === 0 || T !== e) {
        var t = o("WATimeUtils").unixTime();
        ((I = new Map(
          r("compactMap")(
            o("WAWebContactsAndGroupsSampleData").getSampleContacts(),
            B,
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
          (T = e));
      }
      return I;
    }
    function ge(e) {
      if (e.isOnline === !0) return { isOnline: !0, lastSeen: null };
      var t = e.chatstate,
        n = t != null && t.deny !== !0 ? t.t : null;
      return n == null ? null : { isOnline: !1, lastSeen: n };
    }
    function he(e, t) {
      return (
        e.size === t.size &&
        Array.from(e).every(function (e) {
          return t.has(e);
        })
      );
    }
    ((l.MAX_PRESENCE_ROWS = u),
      (l.PRESENCE_CHANGE = c),
      (l.ONLINE_CHANGE = d),
      (l.getPresenceEvents = D),
      (l.holdPresenceEvents = x),
      (l.getContactPresenceKey = B),
      (l.getContactPresenceKeyForId = W),
      (l.requestContactPresence = q),
      (l.prefetchContactPresence = U),
      (l.isContactOnline = ue),
      (l.getOnlinePresenceKeys = ce),
      (l.getContactPresence = me));
  },
  98,
);
