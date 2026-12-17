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
      if ((F(), e == null)) return !1;
      try {
        return r("WAWebUserPrefsStore").getUser(d) === e;
      } catch (e) {
        return !1;
      }
    }
    function v(t) {
      F();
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
      return V((t = N(e)) == null ? void 0 : t.state);
    }
    function k(e) {
      var t, n;
      return (t = (n = N(e)) == null ? void 0 : n.museId) != null ? t : null;
    }
    function I(e, t) {
      var n,
        r,
        o = (n = N(e)) == null ? void 0 : n.state;
      return o != null || t == null
        ? o === "expired"
        : ((r = M(B(t))) == null ? void 0 : r.state) === "expired";
    }
    function T(e, t, n) {
      P(e, t, n, !1);
    }
    function D(e, t, n) {
      var r = H(t);
      r != null
        ? P(e, r, n, t === "already_paired")
        : t === "expired" && (F(), w(O(e)));
    }
    function x(e) {
      var t;
      return ((t = N(e)) == null ? void 0 : t.isAlreadyPaired) === !0;
    }
    function $(e) {
      (F(), w(B(e)));
    }
    function P(e, t, n, r) {
      (F(),
        A(O(e), {
          isAlreadyPaired: r,
          museId: t === "requested" ? n : null,
          state: t,
        }));
    }
    function N(e) {
      return (F(), M(O(e)));
    }
    function M(e) {
      var t;
      if (e == null) return null;
      var n = q().find(function (t) {
        var n = t[0];
        return n === e;
      });
      return (t = h.get(e)) != null
        ? t
        : n != null
          ? { isAlreadyPaired: n[3], museId: n[2], state: n[1] }
          : null;
    }
    function w(e) {
      M(e) == null && A(e, { museId: null, state: "expired" });
    }
    function A(e, t) {
      var n;
      if (e != null) {
        var r = []
          .concat(
            q().filter(function (t) {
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
        (G(m, JSON.stringify(r)) ? h.delete(e) : h.set(e, t),
          g.forEach(function (e) {
            return e();
          }));
      }
    }
    function F() {
      _ ||
        ((_ = !0),
        o("WAWebHatchVmConnection").subscribeToHatchVmAccountChange(R));
    }
    function O(e) {
      var t = y(),
        n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e);
      return t != null && n != null ? W(t) + ":" + W(n) : null;
    }
    function B(e) {
      var t = y();
      return t != null ? W(t) + ":delivery:" + W(e) : null;
    }
    function W(e) {
      return r("WACrc32")(o("WABinary").Binary.build(e)).toString(16);
    }
    function q() {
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
            var t = U(e[1]),
              n = typeof e[2] == "string" ? e[2] : null;
            return t != null ? [[e[0], t, n, e[3] === !0]] : [];
          })
        : [];
    }
    function U(e) {
      return e === "requested"
        ? "requested"
        : e === "connected"
          ? "connected"
          : e === "expired"
            ? "expired"
            : null;
    }
    function V(e) {
      return e === "requested"
        ? "requested"
        : e === "connected"
          ? "connected"
          : null;
    }
    function H(e) {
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
    function G(e, t) {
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
      (l.isHatchPeerInviteExpired = I),
      (l.saveHatchPeerInviteConnectState = T),
      (l.saveHatchPeerInviteAcceptOutcome = D),
      (l.isHatchPeerInviteAlreadyPaired = x),
      (l.markHatchPeerDeliveryExpired = $));
  },
  98,
);
