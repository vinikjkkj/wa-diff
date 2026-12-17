__d(
  "WAWebAeaSignalSaveOds",
  ["WALogger", "WATimeUtils", "WAWebODS", "WAWebSignalProtocolStore"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        gossip_kept_baseline: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.gossip.kept_baseline",
          );
        },
        gossip_field_only_off: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.gossip.field_only_off",
          );
        },
        gossip_first_conflict: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.gossip.first_conflict",
          );
        },
        gossip_first_not_stored: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.gossip.first_not_stored",
          );
        },
        gossip_first_not_stored_intake: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.gossip.first_not_stored_intake",
          );
        },
        identity_lookup_kept_baseline: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.identity_lookup.kept_baseline",
          );
        },
        identity_lookup_no_baseline: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.identity_lookup.no_baseline",
          );
        },
        baseline_clear_prekey_no_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.prekey.no_restore",
          );
        },
        baseline_clear_prekey_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.prekey.restore",
          );
        },
        baseline_clear_lookup_no_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.lookup.no_restore",
          );
        },
        baseline_clear_lookup_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.lookup.restore",
          );
        },
        baseline_clear_retry_no_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.retry.no_restore",
          );
        },
        baseline_clear_retry_restore: function () {
          return r("WAWebODS").incr(
            "web.aea.signal_save.cause.baseline_clear.retry.restore",
          );
        },
      };
    function u(e, t) {
      h(function () {
        var n = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore();
        n.hasPendingPersistWrites() &&
          (n.hasPendingSessionOrSenderKeyWrites()
            ? (p(e), y(e), t != null && s[t]())
            : C(e));
      });
    }
    function c(e, t) {
      return e === "prekey_fetch"
        ? t
          ? "baseline_clear_prekey_restore"
          : "baseline_clear_prekey_no_restore"
        : e === "identity_lookup"
          ? t
            ? "baseline_clear_lookup_restore"
            : "baseline_clear_lookup_no_restore"
          : e === "retry"
            ? t
              ? "baseline_clear_retry_restore"
              : "baseline_clear_retry_no_restore"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    var d = 1e4,
      m = new Map();
    function p(t) {
      var n,
        r = m.get(t);
      if (r != null && o("WATimeUtils").monotonicTimeSince(r.loggedAt) < d) {
        r.skipped++;
        return;
      }
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[aea] signal save source=",
            " action=full_save_requested pending_session_or_sender_key_writes=true skipped_since_last=",
            "",
          ])),
        t,
        String((n = r == null ? void 0 : r.skipped) != null ? n : 0),
      ),
        m.set(t, { loggedAt: o("WATimeUtils").monotonicTime(), skipped: 0 }));
    }
    function _(e, t) {
      h(function () {
        e: {
          if (t === "persisted") {
            b(e);
            break e;
          }
          if (t === "cached") {
            r("WAWebODS").incr("web.aea.signal_save.field_only.cached");
            break e;
          }
          if (
            t === "stale" ||
            t === "conflict" ||
            t === "not_stored" ||
            t === "error"
          ) {
            v(e);
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
      });
    }
    function f(e, t) {
      return t().then(
        function (t) {
          return (_(e, t), t);
        },
        function (t) {
          throw (_(e, "error"), t);
        },
      );
    }
    function g() {
      h(function () {
        r("WAWebODS").incr("web.aea.signal_save.cache_only.baseline_restore");
      });
    }
    function h(e) {
      try {
        e();
      } catch (e) {}
    }
    function y(e) {
      e: {
        if (e === "gossip") {
          r("WAWebODS").incr("web.aea.signal_save.full.gossip.session_changes");
          break e;
        }
        if (e === "baseline_restore") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.baseline_restore.session_changes",
          );
          break e;
        }
        if (e === "baseline_clear") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.baseline_clear.session_changes",
          );
          break e;
        }
        if (e === "refresh") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.refresh.session_changes",
          );
          break e;
        }
        if (e === "identity_lookup") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.identity_lookup.session_changes",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function C(e) {
      e: {
        if (e === "gossip") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.gossip.no_session_changes",
          );
          break e;
        }
        if (e === "baseline_restore") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.baseline_restore.no_session_changes",
          );
          break e;
        }
        if (e === "baseline_clear") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.baseline_clear.no_session_changes",
          );
          break e;
        }
        if (e === "refresh") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.refresh.no_session_changes",
          );
          break e;
        }
        if (e === "identity_lookup") {
          r("WAWebODS").incr(
            "web.aea.signal_save.full.identity_lookup.no_session_changes",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function b(e) {
      e: {
        if (e === "gossip") {
          r("WAWebODS").incr("web.aea.signal_save.field_only.gossip.persisted");
          break e;
        }
        if (e === "key_response") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.key_response.persisted",
          );
          break e;
        }
        if (e === "backfill") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.backfill.persisted",
          );
          break e;
        }
        if (e === "identity_lookup") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.identity_lookup.persisted",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function v(e) {
      e: {
        if (e === "gossip") {
          r("WAWebODS").incr("web.aea.signal_save.field_only.gossip.not_saved");
          break e;
        }
        if (e === "key_response") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.key_response.not_saved",
          );
          break e;
        }
        if (e === "backfill") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.backfill.not_saved",
          );
          break e;
        }
        if (e === "identity_lookup") {
          r("WAWebODS").incr(
            "web.aea.signal_save.field_only.identity_lookup.not_saved",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.incrAeaFullSignalSaveOds = u),
      (l.getAeaBaselineClearCause = c),
      (l.incrAeaFieldOnlySaveOds = _),
      (l.countAeaFieldOnlyWrite = f),
      (l.incrAeaCacheOnlyRestoreOds = g));
  },
  98,
);
