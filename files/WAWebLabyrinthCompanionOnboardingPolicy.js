__d(
  "WAWebLabyrinthCompanionOnboardingPolicy",
  [
    "WAPromiseBackoffs",
    "WATimeUtils",
    "WAWebCanonicalUtils",
    "WAWebLabyrinthFailureLogger",
    "WAWebODS",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 10 * o("WATimeUtils").MINUTE_MILLISECONDS,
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
        "join-window-expired": { kind: "abandon", reason: "expired" },
        "no-active-epoch": { kind: "abandon", reason: "no-active-epoch" },
        "onboarding-disabled": { kind: "abandon", reason: "gated-off" },
        "persist-device-state-error": { kind: "retry", reason: "storage" },
        "sign-binding-error": { kind: "retry", reason: "web-identity" },
      };
    function d(e) {
      return e.kind === "prepared" && e.registeredDevice != null
        ? { prepared: e.prepared, registeredDevice: e.registeredDevice }
        : null;
    }
    function m(e, t, n) {
      return babelHelpers.extends({}, e, {
        nextAttemptAt: null,
        step: { kind: "prepared", prepared: t, registeredDevice: n },
      });
    }
    function p(t) {
      return o("WATimeUtils").fromMillisTime(t) + e;
    }
    function _(e) {
      return e.clockBasis === "client"
        ? Date.now()
        : o("WATimeUtils").unixTimeMs();
    }
    function f(e) {
      return p(e.capturedAt) - _(e);
    }
    function g(t) {
      var n = f(t);
      return n <= 0 || n > 2 * e;
    }
    function h(e) {
      return function () {
        return g(e);
      };
    }
    function y(e) {
      var t = e.nextAttemptAt;
      if (t == null) return 0;
      var n = o("WATimeUtils").fromMillisTime(t) - _(e);
      return n > 2 * o("WATimeUtils").HOUR_MILLISECONDS ? 0 : n;
    }
    function C(e) {
      return e.kind === "add-peer-device-error" ||
        e.kind === "fetch-epoch-chain-error"
        ? b(e.error)
        : e.kind === "prepare-add-peer-device-error"
          ? v(e.error)
          : c[e.kind];
    }
    function b(e) {
      return e.kind === "join-window-expired"
        ? { kind: "abandon", reason: "expired" }
        : e.kind !== "server-rejection"
          ? { kind: "retry", reason: "network" }
          : e.errorCode === "CONFLICT"
            ? { kind: "abandon", reason: "conflict" }
            : e.errorCode === "NOT_FOUND"
              ? { kind: "abandon", reason: "not-found" }
              : e.errorCode === "INVALID_STATE"
                ? { kind: "abandon", reason: "invalid-state" }
                : { kind: "retry", reason: "server" };
    }
    function v(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        (e.kind === "missing-output" || e.kind === "wasm-output-error")
        ? { kind: "abandon", reason: "payload-unopenable" }
        : { kind: "retry", reason: "wasm" };
    }
    function S(e, t, n, r) {
      if (n || r) return r;
      var a = o("WAWebLabyrinthFailureLogger").labyrinthFailureLogger(t);
      e: {
        if (e === "load") {
          a.warn(
            "[labyrinth-companion-onboarding] reading the onboarding store failed",
          );
          break e;
        }
        if (e === "persist") {
          a.mustfix(
            "[labyrinth-companion-onboarding] saving the pairing payload failed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      return !0;
    }
    function R(e) {
      return (
        e === "missing-wa-canonical-user-fbid" &&
        o("WAWebCanonicalUtils").isCanonicalPresent()
      );
    }
    function L(e) {
      e === "missing-wa-canonical-user-fbid"
        ? r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.deferred.no_canonical_user",
          )
        : r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.deferred.no_local_identity",
          );
    }
    function E(e) {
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
    function k(e) {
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
    function I(e) {
      return o("WAPromiseBackoffs").getDelay(e, u);
    }
    function T(e, t) {
      var n = t == null ? 0 : t - Date.now();
      return n > 0 ? Math.min(e, n) : e;
    }
    ((l.MAX_RETRY_DELAY_MS = o("WATimeUtils").HOUR_MILLISECONDS),
      (l.getRegistrationReceipt = d),
      (l.withRegistrationReceipt = m),
      (l.getDeadlineMs = p),
      (l.getOnboardingNowMs = _),
      (l.msUntilOnboardingExpiry = f),
      (l.isExpired = g),
      (l.makeOnboardingExpiryCheck = h),
      (l.msUntilNextAttempt = y),
      (l.classify = C),
      (l.reportOnboardingStorageFailure = S),
      (l.shouldRetryCanonicalLookup = R),
      (l.countDeferred = L),
      (l.countAbandoned = E),
      (l.countRetry = k),
      (l.getOnboardingBackoff = I),
      (l.capOnboardingDelay = T));
  },
  98,
);
