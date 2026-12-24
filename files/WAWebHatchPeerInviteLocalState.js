__d(
  "WAWebHatchPeerInviteLocalState",
  [
    "$InternalEnum",
    "WABinary",
    "WACrc32",
    "WALogger",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchVmConnection",
    "WAWebLocalStorage",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = n("$InternalEnum").Mirrored(["HatchPeerConnectIntroSeen"]),
      d = c.HatchPeerConnectIntroSeen,
      m = "hatch-peer-invite-connect-states",
      p = 200,
      _ = !1,
      f = 0,
      g = new Set(),
      h = new Map();
    function y() {
      var e,
        t,
        n,
        a =
          (e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : e.toString(),
        i =
          (t =
            (n = r("WAWebHatchLinkedStatusManager").getLinkedStatus()) == null
              ? void 0
              : n.channelFbid) != null
            ? t
            : null;
      return a != null && i != null ? a + "|" + i : null;
    }
    function C(e) {
      return r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(
        function () {
          return e();
        },
      );
    }
    function b(e) {
      if ((O(), e == null)) return !1;
      try {
        return r("WAWebUserPrefsStore").getUser(d) === e;
      } catch (e) {
        return !1;
      }
    }
    function v(t) {
      O();
      try {
        r("WAWebUserPrefsStore").setUser(d, t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] saving connect intro seen failed",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    function S() {
      return f;
    }
    function R() {
      f++;
      try {
        (r("WAWebUserPrefsStore").setUser(d, null),
          r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").removeItem(m));
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] clearing local state failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
      (h.clear(),
        g.forEach(function (e) {
          return e();
        }));
    }
    function L(e) {
      return (
        g.add(e),
        function () {
          g.delete(e);
        }
      );
    }
    function E(e) {
      var t;
      return H((t = M(e)) == null ? void 0 : t.state);
    }
    function k(e) {
      var t, n;
      return (t = (n = M(e)) == null ? void 0 : n.museId) != null ? t : null;
    }
    function I() {
      O();
      var e = new Set(),
        t = y();
      if (t == null) return e;
      var n = q(t) + ":",
        r = new Map();
      for (var o of U()) {
        var a = o[0],
          i = o[1],
          l = o[2];
        r.set(a, { museId: l, state: i });
      }
      return (
        h.forEach(function (e, t) {
          return r.set(t, e);
        }),
        r.forEach(function (t, r) {
          var o = t.museId,
            a = t.state;
          r.startsWith(n) && a === "requested" && o != null && e.add(o);
        }),
        e
      );
    }
    function T(e, t) {
      var n,
        r,
        o = (n = M(e)) == null ? void 0 : n.state;
      return o != null || t == null
        ? o === "expired"
        : ((r = w(W(t))) == null ? void 0 : r.state) === "expired";
    }
    function D(e, t, n) {
      N(e, t, n, !1);
    }
    function x(e, t, n) {
      var r = G(t);
      r != null
        ? N(e, r, n, t === "already_paired")
        : t === "expired" && (O(), A(B(e)));
    }
    function $(e) {
      var t;
      return ((t = M(e)) == null ? void 0 : t.isAlreadyPaired) === !0;
    }
    function P(e) {
      (O(), A(W(e)));
    }
    function N(e, t, n, r) {
      (O(),
        F(B(e), {
          isAlreadyPaired: r,
          museId: t === "requested" ? n : null,
          state: t,
        }));
    }
    function M(e) {
      return (O(), w(B(e)));
    }
    function w(e) {
      var t;
      if (e == null) return null;
      var n = U().find(function (t) {
        var n = t[0];
        return n === e;
      });
      return (t = h.get(e)) != null
        ? t
        : n != null
          ? { isAlreadyPaired: n[3], museId: n[2], state: n[1] }
          : null;
    }
    function A(e) {
      w(e) == null && F(e, { museId: null, state: "expired" });
    }
    function F(e, t) {
      var n;
      if (e != null) {
        var r = []
          .concat(
            U().filter(function (t) {
              var n = t[0];
              return n !== e;
            }),
            [
              [
                e,
                t.state,
                (n = t.museId) != null ? n : null,
                t.isAlreadyPaired === !0,
              ],
            ],
          )
          .slice(-p);
        (z(m, JSON.stringify(r)) ? h.delete(e) : h.set(e, t),
          g.forEach(function (e) {
            return e();
          }));
      }
    }
    function O() {
      _ ||
        ((_ = !0),
        o("WAWebHatchVmConnection").subscribeToHatchVmAccountChange(R));
    }
    function B(e) {
      var t = y(),
        n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e);
      return t != null && n != null ? q(t) + ":" + q(n) : null;
    }
    function W(e) {
      var t = y();
      return t != null ? q(t) + ":delivery:" + q(e) : null;
    }
    function q(e) {
      return r("WACrc32")(o("WABinary").Binary.build(e)).toString(16);
    }
    function U() {
      var e;
      try {
        var t =
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(m);
        e = t != null ? JSON.parse(t) : null;
      } catch (e) {
        return [];
      }
      return Array.isArray(e)
        ? e.flatMap(function (e) {
            if (!Array.isArray(e) || typeof e[0] != "string") return [];
            var t = V(e[1]),
              n = typeof e[2] == "string" ? e[2] : null;
            return t != null ? [[e[0], t, n, e[3] === !0]] : [];
          })
        : [];
    }
    function V(e) {
      return e === "requested"
        ? "requested"
        : e === "connected"
          ? "connected"
          : e === "expired"
            ? "expired"
            : null;
    }
    function H(e) {
      return e === "requested"
        ? "requested"
        : e === "connected"
          ? "connected"
          : null;
    }
    function G(e) {
      return e === "requested"
        ? "requested"
        : e === "connected" || e === "already_paired"
          ? "connected"
          : e === "expired" ||
              e === "invalid" ||
              e === "conflict" ||
              e === "no_chat" ||
              e === "failed"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function z(e, t) {
      if (r("WAWebLocalStorage") == null) return !1;
      try {
        return (r("WAWebLocalStorage").setItem(e, t), !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[hatch-peer-invite] saving local state failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.HatchPeerInviteUserPrefs = c),
      (l.readHatchPeerConnectIntroIdentity = y),
      (l.subscribeHatchPeerConnectIntroIdentity = C),
      (l.hasSeenHatchPeerConnectIntro = b),
      (l.markHatchPeerConnectIntroSeen = v),
      (l.getHatchPeerInviteLocalStateEpoch = S),
      (l.clearHatchPeerInviteLocalState = R),
      (l.subscribeHatchPeerInviteConnectStates = L),
      (l.getHatchPeerInviteConnectState = E),
      (l.getHatchPeerInviteMuseId = k),
      (l.getHatchPeerInviteRequestedMuseIds = I),
      (l.isHatchPeerInviteExpired = T),
      (l.saveHatchPeerInviteConnectState = D),
      (l.saveHatchPeerInviteAcceptOutcome = x),
      (l.isHatchPeerInviteAlreadyPaired = $),
      (l.markHatchPeerDeliveryExpired = P));
  },
  98,
);
