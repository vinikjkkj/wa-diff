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
        "mi-logout menu-item",
        "mi-screen-lock menu-item",
        "navbar-item-locked",
        "screen-lock-settings-item",
      ]),
      c = [],
      d = 0,
      m = 0,
      p = -1 / 0,
      _ = 16,
      f = [],
      g = !1;
    function h(e) {
      return s.isValid(e);
    }
    function y(e) {
      return s.cast(e);
    }
    var C = new Map();
    function b(e) {
      return (
        (e == null
          ? void 0
          : e.split("/").some(function (e) {
              return u.has(e) || C.has(e);
            })) === !0
      );
    }
    function v(e) {
      var t;
      C.set(e, ((t = C.get(e)) != null ? t : 0) + 1);
      var n = !1;
      return function () {
        var t;
        if (!n) {
          n = !0;
          var r = ((t = C.get(e)) != null ? t : 1) - 1;
          r > 0 ? C.set(e, r) : C.delete(e);
        }
      };
    }
    var S = new Set();
    function R(e) {
      (E(), S.add(e));
    }
    function L(e) {
      return (
        E(),
        Array.from(S).some(function (t) {
          return t.contains(e);
        })
      );
    }
    function E() {
      for (var e of S) e.isConnected || S.delete(e);
    }
    function k(e) {
      return e instanceof Element
        ? (E(),
          c.some(function (t) {
            return I(t, e);
          }) ||
            Array.from(S).some(function (t) {
              return t.contains(e);
            }) ||
            T(e))
        : !1;
    }
    function I(e, t) {
      var n = e.getRoot,
        r = e.rootTestId;
      if (n != null) {
        var o = n();
        return o != null && o.isConnected && o.contains(t);
      }
      return r != null && ee(t, r);
    }
    function T(e) {
      for (var t = e; t != null; t = t.parentElement)
        if (b(t.getAttribute("data-testid"))) return !0;
      return !1;
    }
    function D() {
      return m;
    }
    function x() {
      return p;
    }
    function $() {
      (m++, (p = self.performance.now()));
    }
    var P = 0,
      N = !1;
    function M(e) {
      (e && !N && P++, (N = e));
    }
    function w() {
      return N ? null : P;
    }
    var A = new Set([
      s.CHAT_LOCK_SECRET_CODE,
      s.DIAL_PAD,
      s.HATCH_CVM_PIN,
      s.PDF_PASSWORD_DIALOG,
    ]);
    function F() {
      var e;
      return (e = c.findLast(function (e) {
        return (
          (e.rootTestId != null || e.getRoot != null) &&
          !A.has(e.name) &&
          (e.isCurrent == null ? void 0 : e.isCurrent()) !== !1
        );
      })) == null
        ? void 0
        : e.name;
    }
    function O(e, t) {
      var n = B(e);
      try {
        t();
      } finally {
        n();
      }
    }
    function B(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.getRoot,
        o = n.holdsUntilRootAttached,
        a = o === void 0 ? !1 : o,
        i = n.isCurrent,
        l = n.rootTestId,
        s = n.screenName,
        u = d++;
      return (
        c.push({
          getRoot: r,
          holdsUntilRootAttached: a,
          isCurrent: i,
          name: e,
          rootTestId: l,
          screenName: s,
          token: u,
        }),
        function () {
          var e = c.findIndex(function (e) {
            return e.token === u;
          });
          if (e !== -1) {
            var t = c.splice(e, 1),
              n = t[0];
            q(n);
          }
        }
      );
    }
    function W(e) {
      return c.some(function (t) {
        return t.screenName === e;
      });
    }
    function q(e) {
      var t = U(function () {
          return J(e, null);
        }, !0),
        n = c.some(function (n) {
          return (
            n.name === e.name &&
            n.screenName === e.screenName &&
            U(function () {
              return (n.isCurrent == null ? void 0 : n.isCurrent()) !== !1;
            }, !1) &&
            (!t ||
              U(function () {
                return J(n, null);
              }, !1))
          );
        });
      n ||
        (f.push({
          name: e.name,
          screenName: e.screenName,
          coversUntargeted: t,
          exitedAtPerfMs: self.performance.now(),
        }),
        f.length > _ && f.shift());
    }
    function U(t, n) {
      try {
        return t();
      } catch (t) {
        return (
          g ||
            ((g = !0),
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
    function V(e, t) {
      if (f.length === _ && f[0].exitedAtPerfMs >= t) return f[0].name;
      var n = f.findLast(function (n) {
        return (
          n.exitedAtPerfMs >= t &&
          (n.coversUntargeted || (e != null && n.screenName === e))
        );
      });
      return n != null ? n.name : void 0;
    }
    function H(e) {
      if (e == null) return null;
      for (var t = c.length - 1; t >= 0; t--) {
        var n = c[t];
        if (
          n.screenName === e &&
          (n.isCurrent == null ? void 0 : n.isCurrent()) !== !1
        )
          return n.name;
      }
      return null;
    }
    var G = null;
    function z(e) {
      G = e;
    }
    function j() {
      return d;
    }
    function K(e) {
      for (var t, n = c.length - 1; n >= 0; n--) {
        var r = c[n];
        if (J(r, e)) return r.name;
      }
      return e != null && (t = G == null ? void 0 : G(e)) != null ? t : null;
    }
    function Q(e) {
      return c
        .filter(function (t) {
          return J(t, e);
        })
        .map(function (e) {
          var t = e.name,
            n = e.token;
          return { name: t, token: n };
        });
    }
    function X() {
      return new Set(
        c.map(function (e) {
          return e.token;
        }),
      );
    }
    function Y(e) {
      var t = e.heldBackSurface !== void 0 ? e.heldBackSurface : K();
      return (
        t != null ||
        h(e.screenName) ||
        h(e.destinationName) ||
        H(e.screenName) != null
      );
    }
    function J(e, t) {
      var n = e.getRoot,
        r = e.holdsUntilRootAttached,
        o = e.rootTestId;
      if (n != null) {
        var a = n();
        return a == null || !a.isConnected
          ? r
          : t instanceof Node && a.contains(t);
      }
      return o == null || (r && !Z(o)) ? !0 : ee(t, o);
    }
    function Z(e) {
      return document.querySelector('[data-testid="' + e + '"]') != null;
    }
    function ee(e, t) {
      return (
        e instanceof Element && e.closest('[data-testid="' + t + '"]') != null
      );
    }
    ((l.HeldBackSurface = s),
      (l.isHeldBackScreen = h),
      (l.toHeldBackSurfaceName = y),
      (l.isHeldBackTapTrackingId = b),
      (l.holdBackTapsOn = v),
      (l.holdBackTapsInside = R),
      (l.isInsideHeldTapElement = L),
      (l.isInsideHeldBackElement = k),
      (l.getScreenUnlockCount = D),
      (l.getLastUnlockAtPerfMs = x),
      (l.noteScreenUnlocked = $),
      (l.noteBackgroundTransition = M),
      (l.getForegroundEpoch = w),
      (l.getOpenScopedHeldBackSurface = F),
      (l.openHeldBack = O),
      (l.enterHeldBackSurface = B),
      (l.isScreenClaimedByOpenSurface = W),
      (l.getHoldEndedSince = V),
      (l.captureHeldBackScreen = H),
      (l.setHeldPopupLookup = z),
      (l.getHeldBackEntryToken = j),
      (l.captureHeldBackSurface = K),
      (l.getCoveringHeldBackHolds = Q),
      (l.getActiveHeldBackTokens = X),
      (l.isHeldBackEvent = Y));
  },
  98,
);
