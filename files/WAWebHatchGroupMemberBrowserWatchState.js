__d(
  "WAWebHatchGroupMemberBrowserWatchState",
  ["WAWebHatchGroupMemberBrowserCard"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = Object.freeze({
        card: null,
        failures: 0,
        isDriving: !1,
        isScreenshotUndecoded: !1,
        isTakeoverNotControllable: !1,
        isSessionRefused: !1,
        isUndecodedScreenshotWaiting: !1,
        phase: "loading",
        screenshot: null,
        takeover: null,
        undecodedRereads: 0,
      }),
      s = Object.freeze({ kind: "requesting" }),
      u = Object.freeze({ kind: "notControllable" }),
      c = Object.freeze({ kind: "expired" }),
      d = 3e3,
      m = [3e3, 6e3, 12e3, 24e3, 3e4],
      p = 2;
    function _(e) {
      return e.phase === "loading" || e.phase === "watching"
        ? d
        : e.phase === "failed" || e.phase === "waking"
          ? m[Math.min(Math.max(e.failures - 1, 0), m.length - 1)]
          : e.phase === "dialsFailed" ||
              e.phase === "ended" ||
              e.phase === "notAvailable" ||
              e.phase === "notMember"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.phase,
                );
              })();
    }
    function f(e, t) {
      var n,
        r = t.kind === "card" ? t.card.screenshot : null;
      return t.kind !== "card" ||
        r == null ||
        t.card.revision !== ((n = e.card) == null ? void 0 : n.revision)
        ? e
        : babelHelpers.extends({}, e, {
            isScreenshotUndecoded: !1,
            isUndecodedScreenshotWaiting: !1,
            screenshot: r,
          });
    }
    function g(e, t) {
      var n, r;
      return (
        t === void 0 && (t = !1),
        e.isScreenshotUndecoded && !t
          ? null
          : (n = (r = e.card) == null ? void 0 : r.revision) != null
            ? n
            : null
      );
    }
    function h(e) {
      return w(babelHelpers.extends({}, e, { failures: 0, phase: "loading" }));
    }
    function y(e, t, n) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "card" &&
          "card" in t
        ) {
          var r = t.card;
          return P($(e, r), n);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "refused" &&
          "refusal" in t
        ) {
          var o = t.refusal;
          return x(e, o);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "noAnswer"
        )
          return A(e, "waking");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "failed"
        )
          return A(e, "failed");
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function C(e) {
      return w(
        babelHelpers.extends({}, e, {
          isTakeoverNotControllable: !1,
          takeover: s,
        }),
      );
    }
    function b(e, t) {
      var n;
      return t
        ? babelHelpers.extends({}, e, {
            isDriving: !0,
            isTakeoverNotControllable: !1,
            takeover: null,
          })
        : ((n = e.takeover) == null ? void 0 : n.kind) !== "requesting"
          ? e.isTakeoverNotControllable
            ? babelHelpers.extends({}, e, { isTakeoverNotControllable: !1 })
            : e
          : babelHelpers.extends({}, e, {
              isTakeoverNotControllable: !1,
              takeover: e.isTakeoverNotControllable ? u : null,
            });
    }
    function v(e) {
      return babelHelpers.extends({}, e, { isDriving: !1 });
    }
    function S(e) {
      return babelHelpers.extends({}, e, { takeover: c });
    }
    function R(e, t, n) {
      return (
        n === void 0 && (n = !1),
        t.kind === "controlConflict"
          ? w(
              babelHelpers.extends({}, e, {
                takeover: { controllerName: t.controllerName, kind: "heldBy" },
              }),
            )
          : t.kind === "forbidden" ||
              t.kind === "memberSessionRequired" ||
              t.kind === "unauthorized"
            ? n
              ? babelHelpers.extends({}, e, {
                  isTakeoverNotControllable: !0,
                  takeover: s,
                })
              : babelHelpers.extends({}, e, { takeover: u })
            : t.kind === "memberApiMissing" ||
                t.kind === "memberLeft" ||
                t.kind === "taskNotInGroup" ||
                t.kind === "watchDisabled"
              ? x(e, t)
              : t.kind === "unavailable"
                ? e
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t.kind,
                    );
                  })()
      );
    }
    function L(e) {
      return F(e, "ended");
    }
    function E(e) {
      var t;
      return ((t = e.takeover) == null ? void 0 : t.kind) === "heldBy";
    }
    function k(e) {
      return F(e, "notAvailable");
    }
    function I(e, t) {
      return babelHelpers.extends({}, F(e, t), { isSessionRefused: !0 });
    }
    function T(e) {
      return e.undecodedRereads >= p
        ? {
            readsWholeCard: !1,
            state: babelHelpers.extends({}, e, {
              isUndecodedScreenshotWaiting: !0,
            }),
          }
        : {
            readsWholeCard: !0,
            state: babelHelpers.extends({}, e, {
              isScreenshotUndecoded: !0,
              undecodedRereads: e.undecodedRereads + 1,
            }),
          };
    }
    function D(e, t) {
      var n, r;
      if (
        t.kind !== "card" ||
        t.card.revision !== ((n = e.card) == null ? void 0 : n.revision)
      )
        return e;
      var o = babelHelpers.extends({}, e, {
        screenshot: (r = t.card.screenshot) != null ? r : e.screenshot,
      });
      return t.hasTransientScanFailure === !0 ? T(o).state : o;
    }
    function x(e, t) {
      return t.kind === "memberLeft"
        ? F(e, "notMember")
        : t.kind === "forbidden" ||
            t.kind === "memberApiMissing" ||
            t.kind === "memberSessionRequired" ||
            t.kind === "unauthorized" ||
            t.kind === "watchDisabled"
          ? F(e, "notAvailable")
          : t.kind === "taskNotInGroup"
            ? F(e, "ended")
            : t.kind === "unavailable"
              ? A(e, "waking")
              : t.kind === "controlConflict"
                ? A(e, "failed")
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t.kind,
                    );
                  })();
    }
    function $(e, t) {
      var n, r;
      if (
        o("WAWebHatchGroupMemberBrowserCard").isEndedGroupMemberBrowserCard(t)
      )
        return F(e, "ended");
      var a = t.isUnchanged
        ? babelHelpers.extends({}, e, { card: e.card && N(e.card, t) })
        : babelHelpers.extends({}, e, {
            card: t,
            isScreenshotUndecoded: !1,
            isUndecodedScreenshotWaiting: !1,
            screenshot: (n = t.screenshot) != null ? n : e.screenshot,
            undecodedRereads:
              t.revision === ((r = e.card) == null ? void 0 : r.revision)
                ? e.undecodedRereads
                : 0,
          });
      return babelHelpers.extends({}, a, { failures: 0, phase: "watching" });
    }
    function P(e, t) {
      var n;
      return (t == null ? void 0 : t.isSentAfterConflict) !== !0 ||
        !E(e) ||
        ((n = e.card) == null ? void 0 : n.isUserControlled) !== !1
        ? e
        : babelHelpers.extends({}, e, { takeover: t.isTakeoverOut ? s : null });
    }
    function N(e, t) {
      var n = t.sentFields,
        r = n.has("controlOwner") ? t.isUserControlled : e.isUserControlled,
        o =
          r &&
          (n.has("controlledByMe") ? t.isControlledByMe : e.isControlledByMe),
        a = r === e.isUserControlled && o === e.isControlledByMe;
      return babelHelpers.extends({}, e, {
        controllerName: n.has("controllerName") ? t.controllerName : M(e, a),
        isControlledByMe: o,
        isUnchanged: !1,
        isUserControlled: r,
        status: n.has("status") ? t.status : e.status,
      });
    }
    function M(e, t) {
      return t ? e.controllerName : null;
    }
    function w(e) {
      return e.isUndecodedScreenshotWaiting
        ? T(
            babelHelpers.extends({}, e, {
              isUndecodedScreenshotWaiting: !1,
              undecodedRereads: 0,
            }),
          ).state
        : e;
    }
    function A(e, t) {
      return babelHelpers.extends({}, e, {
        failures: e.failures + 1,
        phase: t,
      });
    }
    function F(e, t) {
      return babelHelpers.extends({}, e, {
        card: null,
        phase: t,
        screenshot: null,
      });
    }
    ((l.INITIAL_GROUP_MEMBER_BROWSER_WATCH_STATE = e),
      (l.nextGroupMemberReadDelayMs = _),
      (l.applyGroupMemberLateScreenshotScan = f),
      (l.groupMemberReadRevision = g),
      (l.restartGroupMemberWatch = h),
      (l.applyGroupMemberCardRead = y),
      (l.requestGroupMemberTakeover = C),
      (l.endGroupMemberTakeover = b),
      (l.endGroupMemberDriving = v),
      (l.expireGroupMemberControl = S),
      (l.applyGroupMemberControlRefusal = R),
      (l.applyGroupMemberGonePage = L),
      (l.isGroupMemberControlHeld = E),
      (l.closeGroupMemberWatchGate = k),
      (l.applyGroupMemberSessionRefusal = I),
      (l.groupMemberScreenshotNotDecoded = T),
      (l.applyGroupMemberScreenshotScan = D));
  },
  98,
);
