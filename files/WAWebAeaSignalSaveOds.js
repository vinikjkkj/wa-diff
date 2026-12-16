__d(
  "WAWebAeaSignalSaveOds",
  ["WALogger", "WATimeUtils", "WAWebODS", "WAWebSignalProtocolStore"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      f(function () {
        var t = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore();
        t.hasPendingPersistWrites() &&
          (t.hasPendingSessionOrSenderKeyWrites() ? (d(e), g(e)) : h(e));
      });
    }
    var u = 1e4,
      c = new Map();
    function d(t) {
      var n,
        r = c.get(t);
      if (r != null && o("WATimeUtils").monotonicTimeSince(r.loggedAt) < u) {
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
        c.set(t, { loggedAt: o("WATimeUtils").monotonicTime(), skipped: 0 }));
    }
    function m(e, t) {
      f(function () {
        e: {
          if (t === "persisted") {
            y(e);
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
            C(e);
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
      });
    }
    function p(e, t) {
      return t().then(
        function (t) {
          return (m(e, t), t);
        },
        function (t) {
          throw (m(e, "error"), t);
        },
      );
    }
    function _() {
      f(function () {
        r("WAWebODS").incr("web.aea.signal_save.cache_only.baseline_restore");
      });
    }
    function f(e) {
      try {
        e();
      } catch (e) {}
    }
    function g(e) {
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
    function h(e) {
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
    function y(e) {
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
    function C(e) {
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
    ((l.incrAeaFullSignalSaveOds = s),
      (l.incrAeaFieldOnlySaveOds = m),
      (l.countAeaFieldOnlyWrite = p),
      (l.incrAeaCacheOnlyRestoreOds = _));
  },
  98,
);
