__d(
  "WAWebPathfinderHeldBackSurface",
  ["$InternalEnum", "WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum")({
        APP_LOCK_CONFIRMATION: "app-lock-confirmation",
        BLOCKED_CONTACTS: "blocked-contacts",
        CHAT_LOCK_SECRET_CODE: "chat-lock-secret-code",
        CHAT_LOCK_SECRET_CODE_SETUP: "chat-lock-secret-code-setup",
        CONFIRM_LOGOUT: "confirm-logout",
        DIAL_PAD: "dial-pad-drawer",
        HATCH_CVM_PIN: "hatch-cvm-pin",
        LOCKED_CHATS_DRAWER: "locked-chats-drawer",
        PASSKEY_CHECKPOINT: "passkey-checkpoint",
        PAYMENTS_PASSKEY_NOTICE: "payments-passkey-notice",
        PDF_PASSWORD_DIALOG: "pdf-password-dialog",
        SCREEN_LOCK: "screen-lock",
        SCREEN_LOCK_ACTIVE_CALL_BLOCKER: "screen-lock-active-call-blocker",
        SCREEN_LOCK_PASSCODE_REMOVAL: "screen-lock-passcode-removal",
        SCREEN_LOCK_PASSCODE_SETUP: "screen-lock-passcode-setup",
        SCREEN_LOCK_SETTINGS: "screen-lock-settings",
        SECURITY_SETTINGS: "security-settings",
        SELECT_CONTACTS_EXCEPT: "select-contacts-except",
        STATUS_AUDIENCE_SELECTOR: "status-audience-selector",
        STATUS_SELECT_CONTACTS: "status-select-contacts",
        VERIFICATION: "verification",
      }),
      u = new Set([
        "confirm-logout-app-lock-link",
        "contextual-banner-app-lock-upsell",
        "mi-chatlock",
        "mi-chatunlock",
        "mi-logout menu-item",
        "mi-screen-lock menu-item",
        "navbar-item-locked",
        "screen-lock-setting-menu",
        "screen-lock-settings-item",
        "screen-lock-timer-menu",
      ]),
      c = new Set([
        "mi-chatlock",
        "mi-chatunlock",
        "mi-logout menu-item",
        "mi-screen-lock menu-item",
      ]),
      d = [],
      m = 0,
      p = 0,
      _ = -1 / 0,
      f = 16,
      g = [],
      h = !1;
    function y(e) {
      return s.isValid(e);
    }
    function C(e) {
      return s.cast(e);
    }
    var b = new Map();
    function v(e) {
      return S(e) != null;
    }
    function S(e) {
      if (e == null) return null;
      var t = null;
      for (var n of e.split("/")) {
        if (c.has(n)) return "untracked_menu_item";
        u.has(n) ? (t = "always") : t == null && b.has(n) && (t = "while_held");
      }
      return t;
    }
    function R(e) {
      var t;
      b.set(e, ((t = b.get(e)) != null ? t : 0) + 1);
      var n = !1;
      return function () {
        var t;
        if (!n) {
          n = !0;
          var r = ((t = b.get(e)) != null ? t : 1) - 1;
          r > 0 ? b.set(e, r) : b.delete(e);
        }
      };
    }
    var L = new Set();
    function E(e) {
      (I(), L.add(e));
    }
    function k(e) {
      return (
        I(),
        Array.from(L).some(function (t) {
          return t.contains(e);
        })
      );
    }
    function I() {
      for (var e of L) e.isConnected || L.delete(e);
    }
    function T(e) {
      return e instanceof Element
        ? (I(),
          d.some(function (t) {
            return D(t, e);
          }) ||
            Array.from(L).some(function (t) {
              return t.contains(e);
            }) ||
            x(e))
        : !1;
    }
    function D(e, t) {
      var n = e.getRoot,
        r = e.rootTestId;
      if (n != null) {
        var o = n();
        return o != null && o.isConnected && o.contains(t);
      }
      return r != null && ne(t, r);
    }
    function x(e) {
      for (var t = e; t != null; t = t.parentElement)
        if (v(t.getAttribute("data-testid"))) return !0;
      return !1;
    }
    function $() {
      return p;
    }
    function P() {
      return _;
    }
    function N() {
      (p++, (_ = self.performance.now()));
    }
    var M = 0,
      w = !1;
    function A(e) {
      (e && !w && M++, (w = e));
    }
    function F() {
      return w ? null : M;
    }
    var O = new Set([
      s.CHAT_LOCK_SECRET_CODE,
      s.DIAL_PAD,
      s.HATCH_CVM_PIN,
      s.PDF_PASSWORD_DIALOG,
    ]);
    function B() {
      var e;
      return (e = d.findLast(function (e) {
        return (
          (e.rootTestId != null || e.getRoot != null) &&
          !O.has(e.name) &&
          (e.isCurrent == null ? void 0 : e.isCurrent()) !== !1
        );
      })) == null
        ? void 0
        : e.name;
    }
    function W(e, t) {
      var n = q(e);
      try {
        t();
      } finally {
        n();
      }
    }
    function q(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.getRoot,
        o = n.holdsUntilRootAttached,
        a = o === void 0 ? !1 : o,
        i = n.isCurrent,
        l = n.rootTestId,
        s = n.screenName,
        u = m++;
      return (
        d.push({
          getRoot: r,
          holdsUntilRootAttached: a,
          isCurrent: i,
          name: e,
          rootTestId: l,
          screenName: s,
          token: u,
        }),
        function () {
          var e = d.findIndex(function (e) {
            return e.token === u;
          });
          if (e !== -1) {
            var t = d.splice(e, 1),
              n = t[0];
            V(n);
          }
        }
      );
    }
    function U(e) {
      return d.some(function (t) {
        return t.screenName === e;
      });
    }
    function V(e) {
      var t = H(function () {
          return ee(e, null);
        }, !0),
        n = d.some(function (n) {
          return (
            n.name === e.name &&
            n.screenName === e.screenName &&
            H(function () {
              return (n.isCurrent == null ? void 0 : n.isCurrent()) !== !1;
            }, !1) &&
            (!t ||
              H(function () {
                return ee(n, null);
              }, !1))
          );
        });
      n ||
        (g.push({
          name: e.name,
          screenName: e.screenName,
          coversUntargeted: t,
          exitedAtPerfMs: self.performance.now(),
        }),
        g.length > f && g.shift());
    }
    function H(t, n) {
      try {
        return t();
      } catch (t) {
        return (
          h ||
            ((h = !0),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] hold unreadable at exit: ",
                    "",
                  ])),
                t instanceof Error ? t.name : typeof t,
              )
              .sendLogs("pathfinder-hold-unreadable-at-exit")),
          n
        );
      }
    }
    function G(e, t) {
      if (g.length === f && g[0].exitedAtPerfMs >= t) return g[0].name;
      var n = g.findLast(function (n) {
        return (
          n.exitedAtPerfMs >= t &&
          (n.coversUntargeted || (e != null && n.screenName === e))
        );
      });
      return n != null ? n.name : void 0;
    }
    function z(e) {
      if (e == null) return null;
      for (var t = d.length - 1; t >= 0; t--) {
        var n = d[t];
        if (
          n.screenName === e &&
          (n.isCurrent == null ? void 0 : n.isCurrent()) !== !1
        )
          return n.name;
      }
      return null;
    }
    var j = null;
    function K(e) {
      j = e;
    }
    function Q() {
      return m;
    }
    function X(e) {
      for (var t, n = d.length - 1; n >= 0; n--) {
        var r = d[n];
        if (ee(r, e)) return r.name;
      }
      return e != null && (t = j == null ? void 0 : j(e)) != null ? t : null;
    }
    function Y(e) {
      return d
        .filter(function (t) {
          return ee(t, e);
        })
        .map(function (e) {
          var t = e.name,
            n = e.token;
          return { name: t, token: n };
        });
    }
    function J() {
      return new Set(
        d.map(function (e) {
          return e.token;
        }),
      );
    }
    function Z(e) {
      var t = e.heldBackSurface !== void 0 ? e.heldBackSurface : X();
      return (
        t != null ||
        y(e.screenName) ||
        y(e.destinationName) ||
        z(e.screenName) != null
      );
    }
    function ee(e, t) {
      var n = e.getRoot,
        r = e.holdsUntilRootAttached,
        o = e.rootTestId;
      if (n != null) {
        var a = n();
        return a == null || !a.isConnected
          ? r
          : t instanceof Node && a.contains(t);
      }
      return o == null || (r && !te(o)) ? !0 : ne(t, o);
    }
    function te(e) {
      return document.querySelector('[data-testid="' + e + '"]') != null;
    }
    function ne(e, t) {
      return (
        e instanceof Element && e.closest('[data-testid="' + t + '"]') != null
      );
    }
    ((l.HeldBackSurface = s),
      (l.isHeldBackScreen = y),
      (l.toHeldBackSurfaceName = C),
      (l.isHeldBackTapTrackingId = v),
      (l.getHeldBackTapIdHold = S),
      (l.holdBackTapsOn = R),
      (l.holdBackTapsInside = E),
      (l.isInsideHeldTapElement = k),
      (l.isInsideHeldBackElement = T),
      (l.getScreenUnlockCount = $),
      (l.getLastUnlockAtPerfMs = P),
      (l.noteScreenUnlocked = N),
      (l.noteBackgroundTransition = A),
      (l.getForegroundEpoch = F),
      (l.getOpenScopedHeldBackSurface = B),
      (l.openHeldBack = W),
      (l.enterHeldBackSurface = q),
      (l.isScreenClaimedByOpenSurface = U),
      (l.getHoldEndedSince = G),
      (l.captureHeldBackScreen = z),
      (l.setHeldPopupLookup = K),
      (l.getHeldBackEntryToken = Q),
      (l.captureHeldBackSurface = X),
      (l.getCoveringHeldBackHolds = Y),
      (l.getActiveHeldBackTokens = J),
      (l.isHeldBackEvent = Z));
  },
  98,
);
