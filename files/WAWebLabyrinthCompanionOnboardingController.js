__d(
  "WAWebLabyrinthCompanionOnboardingController",
  [
    "WAResultOrError",
    "WATimeUtils",
    "WAWebCanonicalUtils",
    "WAWebLabyrinthAddPeerPlatformCounters",
    "WAWebLabyrinthCompanionOnboardingPolicy",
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
    var e = ["capturedAt"],
      s = null,
      u = null,
      c = 0,
      d,
      m = null,
      p = 0,
      _ = !1,
      f = !1,
      g = !1,
      h = null,
      y = null,
      C = null;
    function b() {
      var e = s;
      if (e != null) {
        var t = u;
        if (t == null) {
          var n = c,
            r = e.then(function () {
              return (u === r && (u = null), c === n ? b() : void 0);
            });
          ((t = r), (u = r));
        }
        return t;
      }
      _ = !1;
      var a = S()
        .catch(function (e) {
          (o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix("[labyrinth-companion-onboarding] run failed"),
            W(o("WAWebLabyrinthCompanionOnboardingPolicy").MAX_RETRY_DELAY_MS));
        })
        .finally(function () {
          s = null;
        });
      return ((s = a), a);
    }
    function v() {
      ((_ = !0),
        (c += 1),
        (u = null),
        (h = null),
        (C = null),
        (y = null),
        (m = null),
        q(),
        o(
          "WAWebLabyrinthCompanionTestMessageController",
        ).stopLabyrinthCompanionTestMessageCheck(),
        (p = 0),
        (f = !1),
        (g = !1),
        o("WAWebLabyrinthPendingAddPeerPayload").holdAddPeerPayload(null));
    }
    async function S() {
      q();
      var e = p;
      (await R(), p === e && (p = 0));
    }
    async function R() {
      await L();
      var e = o("WAWebLabyrinthPendingAddPeerPayload").takeAddPeerPayload();
      if (!(e != null && !(await E(e))) && !_) {
        var t = await (C != null
          ? C
          : o(
              "WAWebLabyrinthLoadCompanionOnboarding",
            ).loadLabyrinthCompanionOnboarding());
        if (!t.success) {
          (r("WAWebODS").incr("web.app.labyrinth_add_peer.load_failed"),
            (g = o(
              "WAWebLabyrinthCompanionOnboardingPolicy",
            ).reportOnboardingStorageFailure("load", t.error.error, _, g)),
            B());
          return;
        }
        !_ && t.value != null ? await I(t.value) : ((m = null), (h = null));
      }
    }
    async function L() {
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
    async function E(e) {
      ((h = null),
        (C = null),
        (y = null),
        (m = o("WAWebLabyrinthCompanionOnboardingPolicy").getDeadlineMs(
          e.capturedAt,
        )));
      var t = await k(e);
      return (
        !t &&
          !_ &&
          (o("WAWebLabyrinthPendingAddPeerPayload").putBackAddPeerPayload(e),
          B()),
        t
      );
    }
    async function k(t) {
      var n = t.capturedAt,
        a = babelHelpers.objectWithoutPropertiesLoose(t, e),
        i = await o(
          "WAWebLabyrinthSaveCompanionOnboarding",
        ).saveLabyrinthCompanionOnboarding({
          attemptCount: 0,
          capturedAt: n,
          clockBasis: "client",
          lastFailure: null,
          nextAttemptAt: null,
          step: babelHelpers.extends({ kind: "captured" }, a),
        });
      return (
        i.success
          ? o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep(
              "persisted",
            )
          : (r("WAWebODS").incr("web.app.labyrinth_add_peer.persist_failed"),
            (f = o(
              "WAWebLabyrinthCompanionOnboardingPolicy",
            ).reportOnboardingStorageFailure("persist", i.error.error, _, f))),
        i.success
      );
    }
    async function I(e) {
      var t = e.step;
      if (t.kind === "registered" || t.kind === "abandoned") {
        ((m = null),
          (h = null),
          t.kind === "registered" &&
            o(
              "WAWebLabyrinthCompanionTestMessageController",
            ).resumeLabyrinthCompanionTestMessageCheck(e));
        return;
      }
      var n = o(
        "WAWebLabyrinthCompanionOnboardingPolicy",
      ).getRegistrationReceipt(t);
      if (n != null) {
        await N(e, n.prepared, n.registeredDevice);
        return;
      }
      if (
        ((m =
          Date.now() +
          o("WAWebLabyrinthCompanionOnboardingPolicy").msUntilOnboardingExpiry(
            e,
          )),
        o("WAWebLabyrinthCompanionOnboardingPolicy").isExpired(e))
      ) {
        ((h = null), await A(e, "expired"));
        return;
      }
      var r = o("WAWebLabyrinthCompanionOnboardingPolicy").msUntilNextAttempt(
        e,
      );
      if (r > 0) {
        W(r);
        return;
      }
      if (y != null) {
        var a = y - o("WATimeUtils").unixTimeMs();
        if (
          a > 0 &&
          a <=
            2 * o("WAWebLabyrinthCompanionOnboardingPolicy").MAX_RETRY_DELAY_MS
        ) {
          W(a);
          return;
        }
        y = null;
      }
      x();
      var i = o("WAWebLabyrinthLocalIdentity").getLabyrinthCompanionIdentity();
      if (!i.success) {
        D(i.error.kind, e);
        return;
      }
      await T(e, t);
    }
    async function T(e, t) {
      var n = babelHelpers.extends({}, e, {
        attemptCount: e.attemptCount + 1,
        lastFailure: null,
        nextAttemptAt: null,
      });
      if (!(await O(n))) {
        B();
        return;
      }
      r("WAWebODS").incr("web.app.labyrinth_add_peer.attempted");
      var o =
        t.kind === "captured"
          ? await $(n, {
              advSecret: t.advSecret,
              sealedPayload: t.sealedPayload,
            })
          : t.prepared;
      o != null &&
        (await P(
          babelHelpers.extends({}, n, {
            step: { kind: "prepared", prepared: o },
          }),
          o,
        ));
    }
    function D(e, t) {
      o("WAWebLabyrinthCompanionOnboardingPolicy").countDeferred(e);
      var n = h == null;
      if (!n)
        if (
          o(
            "WAWebLabyrinthCompanionOnboardingPolicy",
          ).shouldRetryCanonicalLookup(e)
        ) {
          var r = o(
            "WAWebLabyrinthCompanionOnboardingPolicy",
          ).getOnboardingBackoff(t.attemptCount);
          ((y = o("WATimeUtils").unixTimeMs() + r), W(r));
        } else
          W(
            Math.min(
              o("WAWebLabyrinthCompanionOnboardingPolicy").MAX_RETRY_DELAY_MS,
              Math.max(
                0,
                o(
                  "WAWebLabyrinthCompanionOnboardingPolicy",
                ).msUntilOnboardingExpiry(t),
              ),
            ),
          );
      e === "missing-wa-canonical-user-fbid" && x();
    }
    function x() {
      if (!(_ || h != null)) {
        var e = o("WAWebCanonicalUtils")
          .waitForNextCanonicalToken()
          .then(function () {
            h === e && ((h = null), (y = null), b());
          });
        h = e;
      }
    }
    async function $(e, t) {
      if (_) return null;
      var n = await o(
        "WAWebLabyrinthCompanionRegistration",
      ).prepareLabyrinthCompanion(
        t,
        o("WAWebLabyrinthCompanionOnboardingPolicy").makeOnboardingExpiryCheck(
          e,
        ),
      );
      if (!n.success)
        return (
          await w(
            e,
            o("WAWebLabyrinthCompanionOnboardingPolicy").classify(n.error),
          ),
          null
        );
      o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep("opened");
      var r = await O(
        babelHelpers.extends({}, e, {
          step: { kind: "prepared", prepared: n.value },
        }),
      );
      return r
        ? n.value
        : (await w(e, { kind: "retry", reason: "storage" }), null);
    }
    async function P(e, t) {
      if (!_) {
        var n = await o(
          "WAWebLabyrinthCompanionRegistration",
        ).enrolLabyrinthCompanion(
          t,
          o(
            "WAWebLabyrinthCompanionOnboardingPolicy",
          ).makeOnboardingExpiryCheck(e),
        );
        if (!n.success) {
          await w(
            e,
            o("WAWebLabyrinthCompanionOnboardingPolicy").classify(n.error),
          );
          return;
        }
        await N(e, t, n.value);
      }
    }
    async function N(e, t, n) {
      if (!_) {
        var r = o("WAWebLabyrinthLocalIdentity").getLabyrinthIdentityStatus(t);
        if (r === "changed") {
          C = null;
          return;
        }
        if (((m = null), r === "unavailable")) {
          await M(e, t, n);
          return;
        }
        var a = babelHelpers.extends({}, e, {
            lastFailure: null,
            step: { kind: "registered" },
          }),
          i = await o(
            "WAWebLabyrinthSaveRegisteredCompanion",
          ).saveRegisteredLabyrinthCompanion(
            o("WAWebLabyrinthCompanionRegistration").labyrinthCompanionBackup(
              t,
              n,
            ),
            a,
          );
        if (!_) {
          if (!i.success) {
            (o("WAWebLabyrinthCompanionOnboardingPolicy").countRetry("storage"),
              await M(
                babelHelpers.extends({}, e, { lastFailure: "storage" }),
                t,
                n,
              ));
            return;
          }
          ((C = null),
            await o(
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
            _ ||
              o(
                "WAWebLabyrinthCompanionTestMessageController",
              ).startLabyrinthCompanionTestMessageCheck(a));
        }
      }
    }
    async function M(e, t, n) {
      var r = o(
        "WAWebLabyrinthCompanionOnboardingPolicy",
      ).withRegistrationReceipt(e, t, n);
      ((C = o("WAResultOrError").makeResult(r)), await O(r), B());
    }
    async function w(e, t) {
      e: {
        var n = t;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "abandon" &&
          "reason" in n
        ) {
          var r = n.reason;
          await A(e, r);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "retry" &&
          "reason" in n
        ) {
          var o = n.reason;
          await F(e, o);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "defer" &&
          "reason" in n
        ) {
          var a = n.reason;
          (D(a, e), await O(babelHelpers.extends({}, e, { lastFailure: a })));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    async function A(e, t) {
      var n = await O(
        babelHelpers.extends({}, e, {
          lastFailure: t,
          nextAttemptAt: null,
          step: { kind: "abandoned", reason: t },
        }),
      );
      if (!n) {
        B();
        return;
      }
      ((m = null),
        (h = null),
        o("WAWebLabyrinthCompanionOnboardingPolicy").countAbandoned(t));
    }
    async function F(e, t) {
      if (o("WAWebLabyrinthCompanionOnboardingPolicy").isExpired(e)) {
        await A(e, "expired");
        return;
      }
      var n = o("WAWebLabyrinthCompanionOnboardingPolicy").getOnboardingNowMs(
          e,
        ),
        r = o("WAWebLabyrinthCompanionOnboardingPolicy").getDeadlineMs(
          e.capturedAt,
        ),
        a = Math.min(
          n +
            o("WAWebLabyrinthCompanionOnboardingPolicy").getOnboardingBackoff(
              e.attemptCount,
            ),
          r,
        ),
        i = await O(
          babelHelpers.extends({}, e, {
            lastFailure: t,
            nextAttemptAt: o("WATimeUtils").castToMillisTime(a),
          }),
        );
      if (!i) {
        B();
        return;
      }
      (o("WAWebLabyrinthCompanionOnboardingPolicy").countRetry(t),
        W(
          Math.max(
            0,
            a -
              o("WAWebLabyrinthCompanionOnboardingPolicy").getOnboardingNowMs(
                e,
              ),
          ),
        ));
    }
    async function O(e) {
      if (_) return !1;
      var t = await o(
        "WAWebLabyrinthSaveCompanionOnboarding",
      ).saveLabyrinthCompanionOnboarding(e);
      return (
        t.success ||
          r("WAWebODS").incr("web.app.labyrinth_add_peer.save_failed"),
        t.success
      );
    }
    function B() {
      _ ||
        ((p += 1),
        W(
          o("WAWebLabyrinthCompanionOnboardingPolicy").getOnboardingBackoff(p),
        ));
    }
    function W(e) {
      (q(),
        !_ &&
          (d = self.setTimeout(
            function () {
              ((y = null), b());
            },
            o("WAWebLabyrinthCompanionOnboardingPolicy").capOnboardingDelay(
              e,
              m,
            ),
          )));
    }
    function q() {
      (self.clearTimeout(d), (d = void 0));
    }
    ((l.runLabyrinthCompanionOnboarding = b),
      (l.stopLabyrinthCompanionOnboarding = v));
  },
  98,
);
