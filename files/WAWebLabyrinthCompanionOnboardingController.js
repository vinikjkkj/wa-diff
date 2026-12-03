__d(
  "WAWebLabyrinthCompanionOnboardingController",
  [
    "WAPromiseBackoffs",
    "WATimeUtils",
    "WAWebLabyrinthAddPeerPlatformCounters",
    "WAWebLabyrinthCompanionRegisteredListeners",
    "WAWebLabyrinthCompanionRegistration",
    "WAWebLabyrinthCompanionTestMessageController",
    "WAWebLabyrinthFailureLogger",
    "WAWebLabyrinthLoadCompanionOnboarding",
    "WAWebLabyrinthLocalIdentity",
    "WAWebLabyrinthPendingAddPeerPayload",
    "WAWebLabyrinthReportedHistoryStart",
    "WAWebLabyrinthSaveCompanionOnboarding",
    "WAWebLabyrinthSaveRegisteredCompanion",
    "WAWebODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 5 * o("WATimeUtils").DAY_MILLISECONDS,
      s = 2 * 1e3,
      u = {
        algo: { first: s, type: "exponential" },
        max: o("WATimeUtils").HOUR_MILLISECONDS,
      },
      c = {
        "already-registered": { kind: "abandon", reason: "already-registered" },
        "identity-key-error": { kind: "retry", reason: "web-identity" },
        "load-device-state-error": { kind: "retry", reason: "storage" },
        "local-account-changed": { kind: "abandon", reason: "account-changed" },
        "local-account-changed-after-registration": {
          kind: "abandon",
          reason: "account-changed",
        },
        "missing-local-account-id": {
          kind: "defer",
          reason: "missing-local-account-id",
        },
        "missing-local-device-id": {
          kind: "defer",
          reason: "missing-local-device-id",
        },
        "missing-wa-canonical-user-fbid": {
          kind: "defer",
          reason: "missing-wa-canonical-user-fbid",
        },
        "no-active-epoch": { kind: "abandon", reason: "no-active-epoch" },
        "onboarding-disabled": { kind: "abandon", reason: "gated-off" },
        "persist-device-state-error": { kind: "retry", reason: "storage" },
        "sign-binding-error": { kind: "retry", reason: "web-identity" },
      },
      d = null,
      m = null,
      p = 0,
      _ = null,
      f = 0,
      g = !1,
      h = !1,
      y = !1;
    function C() {
      var e = d;
      if (e != null) {
        var t = m;
        if (t == null) {
          var n = p,
            r = e.then(function () {
              return (m === r && (m = null), p === n ? C() : void 0);
            });
          ((t = r), (m = r));
        }
        return t;
      }
      g = !1;
      var a = v()
        .catch(function (e) {
          (o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix("[labyrinth-companion-onboarding] run failed"),
            O(o("WATimeUtils").HOUR_MILLISECONDS));
        })
        .finally(function () {
          d = null;
        });
      return ((d = a), a);
    }
    function b() {
      ((g = !0),
        (p += 1),
        (m = null),
        B(),
        o(
          "WAWebLabyrinthCompanionTestMessageController",
        ).stopLabyrinthCompanionTestMessageCheck(),
        (f = 0),
        (h = !1),
        (y = !1),
        o("WAWebLabyrinthPendingAddPeerPayload").holdAddPeerPayload(null));
    }
    async function v() {
      B();
      var e = f;
      (await S(), f === e && (f = 0));
    }
    async function S() {
      await R();
      var e = o("WAWebLabyrinthPendingAddPeerPayload").takeAddPeerPayload();
      if (e != null && !(await L(e))) {
        g ||
          (o("WAWebLabyrinthPendingAddPeerPayload").putBackAddPeerPayload(e),
          F());
        return;
      }
      if (!g) {
        var t = await o(
          "WAWebLabyrinthLoadCompanionOnboarding",
        ).loadLabyrinthCompanionOnboarding();
        if (!t.success) {
          (r("WAWebODS").incr("web.app.labyrinth_add_peer.load_failed"),
            k(t.error.error),
            F());
          return;
        }
        t.value != null && (await I(t.value));
      }
    }
    async function R() {
      var e = await o(
        "WAWebLabyrinthPendingAddPeerPayload",
      ).restoreAddPeerPayload();
      if (!e.success) {
        (o("WAWebLabyrinthFailureLogger")
          .labyrinthFailureLogger(e.error.error)
          .mustfix(
            "[labyrinth-companion-onboarding] restoring the pairing payload copy failed",
          ),
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.pairing.restore_failed",
          ));
        return;
      }
      e.value &&
        r("WAWebODS").incr("web.app.labyrinth_add_peer.pairing.restored");
    }
    async function L(e) {
      var t = await o(
        "WAWebLabyrinthSaveCompanionOnboarding",
      ).saveLabyrinthCompanionOnboarding({
        attemptCount: 0,
        capturedAt: o("WATimeUtils").castToMillisTime(
          o("WATimeUtils").unixTimeMs(),
        ),
        lastFailure: null,
        nextAttemptAt: null,
        step: babelHelpers.extends({ kind: "captured" }, e),
      });
      return (
        t.success
          ? o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep(
              "persisted",
            )
          : (r("WAWebODS").incr("web.app.labyrinth_add_peer.persist_failed"),
            E(t.error.error)),
        t.success
      );
    }
    function E(e) {
      g ||
        h ||
        ((h = !0),
        o("WAWebLabyrinthFailureLogger")
          .labyrinthFailureLogger(e)
          .mustfix(
            "[labyrinth-companion-onboarding] saving the pairing payload failed",
          ));
    }
    function k(e) {
      g ||
        y ||
        ((y = !0),
        o("WAWebLabyrinthFailureLogger")
          .labyrinthFailureLogger(e)
          .warn(
            "[labyrinth-companion-onboarding] reading the onboarding store failed",
          ));
    }
    async function I(e) {
      var t = e.step;
      if (t.kind === "registered") {
        P(e);
        return;
      }
      if (t.kind !== "abandoned") {
        if (T(e)) {
          await N(e, { kind: "abandon", reason: "expired" });
          return;
        }
        var n = D(e);
        if (n > 0) {
          O(n);
          return;
        }
        var a = o("WAWebLabyrinthLocalIdentity").getLabyrinthLocalIdentity();
        if (!a.success) {
          V(a.error.kind);
          return;
        }
        var i = babelHelpers.extends({}, e, {
          attemptCount: e.attemptCount + 1,
          lastFailure: null,
          nextAttemptAt: null,
        });
        if (!(await A(i))) {
          F();
          return;
        }
        r("WAWebODS").incr("web.app.labyrinth_add_peer.attempted");
        var l =
          t.kind === "captured"
            ? await x(i, {
                advSecret: t.advSecret,
                sealedPayload: t.sealedPayload,
              })
            : t.prepared;
        l != null &&
          (await $(
            babelHelpers.extends({}, i, {
              step: { kind: "prepared", prepared: l },
            }),
            l,
          ));
      }
    }
    function T(t) {
      return (
        o("WATimeUtils").unixTimeMs() -
          o("WATimeUtils").fromMillisTime(t.capturedAt) >
        e
      );
    }
    function D(e) {
      var t = e.nextAttemptAt;
      if (t == null) return 0;
      var n =
        o("WATimeUtils").fromMillisTime(t) - o("WATimeUtils").unixTimeMs();
      return n > 2 * o("WATimeUtils").HOUR_MILLISECONDS ? 0 : n;
    }
    async function x(e, t) {
      if (g) return null;
      var n = await o(
        "WAWebLabyrinthCompanionRegistration",
      ).prepareLabyrinthCompanion(t);
      if (!n.success) return (await N(e, W(n.error)), null);
      o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep("opened");
      var r = await A(
        babelHelpers.extends({}, e, {
          step: { kind: "prepared", prepared: n.value },
        }),
      );
      return r
        ? n.value
        : (await N(e, { kind: "retry", reason: "storage" }), null);
    }
    async function $(e, t) {
      if (!g) {
        var n = await o(
          "WAWebLabyrinthCompanionRegistration",
        ).enrolLabyrinthCompanion(t);
        if (!n.success) {
          await N(e, W(n.error));
          return;
        }
        if (!g) {
          var r = babelHelpers.extends({}, e, { step: { kind: "registered" } }),
            a = await o(
              "WAWebLabyrinthSaveRegisteredCompanion",
            ).saveRegisteredLabyrinthCompanion(
              o("WAWebLabyrinthCompanionRegistration").labyrinthCompanionBackup(
                t,
                n.value,
              ),
              r,
            );
          if (!a.success) {
            await N(e, { kind: "retry", reason: "storage" });
            return;
          }
          (await o(
            "WAWebLabyrinthReportedHistoryStart",
          ).keepLabyrinthReportedHistoryStartFromPairing(
            t.reportedHistoryStartSec,
          ),
            o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep(
              "registered",
            ),
            o(
              "WAWebLabyrinthCompanionRegisteredListeners",
            ).notifyLabyrinthCompanionRegistered(),
            g ||
              o(
                "WAWebLabyrinthCompanionTestMessageController",
              ).startLabyrinthCompanionTestMessageCheck(r));
        }
      }
    }
    function P(e) {
      g ||
        o(
          "WAWebLabyrinthCompanionTestMessageController",
        ).resumeLabyrinthCompanionTestMessageCheck(e);
    }
    async function N(e, t) {
      e: {
        var n = t;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "abandon" &&
          "reason" in n
        ) {
          var r = n.reason;
          await M(e, r);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "retry" &&
          "reason" in n
        ) {
          var o = n.reason;
          await w(e, o);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "defer" &&
          "reason" in n
        ) {
          var a = n.reason;
          (V(a), await A(babelHelpers.extends({}, e, { lastFailure: a })));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    async function M(e, t) {
      var n = await A(
        babelHelpers.extends({}, e, {
          lastFailure: t,
          nextAttemptAt: null,
          step: { kind: "abandoned", reason: t },
        }),
      );
      if (!n) {
        F();
        return;
      }
      H(t);
    }
    async function w(e, t) {
      var n = o("WAPromiseBackoffs").getDelay(e.attemptCount, u),
        r = await A(
          babelHelpers.extends({}, e, {
            lastFailure: t,
            nextAttemptAt: o("WATimeUtils").castToMillisTime(
              o("WATimeUtils").unixTimeMs() + n,
            ),
          }),
        );
      if (!r) {
        F();
        return;
      }
      (G(t), O(n));
    }
    async function A(e) {
      if (g) return !1;
      var t = await o(
        "WAWebLabyrinthSaveCompanionOnboarding",
      ).saveLabyrinthCompanionOnboarding(e);
      return (
        t.success ||
          r("WAWebODS").incr("web.app.labyrinth_add_peer.save_failed"),
        t.success
      );
    }
    function F() {
      g || ((f += 1), O(o("WAPromiseBackoffs").getDelay(f, u)));
    }
    function O(e) {
      (B(),
        !g &&
          (_ = self.setTimeout(function () {
            C();
          }, e)));
    }
    function B() {
      _ != null && (self.clearTimeout(_), (_ = null));
    }
    function W(e) {
      return e.kind === "add-peer-device-error" ||
        e.kind === "fetch-epoch-chain-error"
        ? q(e.error)
        : e.kind === "prepare-add-peer-device-error"
          ? U(e.error)
          : c[e.kind];
    }
    function q(e) {
      return e.kind !== "server-rejection"
        ? { kind: "retry", reason: "network" }
        : e.errorCode === "CONFLICT"
          ? { kind: "abandon", reason: "conflict" }
          : e.errorCode === "NOT_FOUND"
            ? { kind: "abandon", reason: "not-found" }
            : e.errorCode === "INVALID_STATE"
              ? { kind: "abandon", reason: "invalid-state" }
              : { kind: "retry", reason: "server" };
    }
    function U(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        (e.kind === "missing-output" || e.kind === "wasm-output-error")
        ? { kind: "abandon", reason: "payload-unopenable" }
        : { kind: "retry", reason: "wasm" };
    }
    function V(e) {
      e === "missing-wa-canonical-user-fbid"
        ? r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.deferred.no_canonical_user",
          )
        : r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.deferred.no_local_identity",
          );
    }
    function H(e) {
      e: {
        if (e === "already-registered") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.abandoned.already_registered",
          );
          break e;
        }
        if (e === "account-changed") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.abandoned.account_changed",
          );
          break e;
        }
        if (e === "conflict") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.abandoned.conflict");
          break e;
        }
        if (e === "expired") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.abandoned.expired");
          break e;
        }
        if (e === "gated-off") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.abandoned.gated_off");
          break e;
        }
        if (e === "invalid-state") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.abandoned.invalid_state",
          );
          break e;
        }
        if (e === "no-active-epoch") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.abandoned.no_active_epoch",
          );
          break e;
        }
        if (e === "not-found") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.abandoned.not_found");
          break e;
        }
        if (e === "payload-unopenable") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.abandoned.payload_unopenable",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function G(e) {
      e: {
        if (e === "network") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.retry.network");
          break e;
        }
        if (e === "server") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.retry.server");
          break e;
        }
        if (e === "storage") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.retry.storage");
          break e;
        }
        if (e === "wasm") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.retry.wasm");
          break e;
        }
        if (e === "web-identity") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.retry.web_identity");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.runLabyrinthCompanionOnboarding = C),
      (l.stopLabyrinthCompanionOnboarding = b));
  },
  98,
);
