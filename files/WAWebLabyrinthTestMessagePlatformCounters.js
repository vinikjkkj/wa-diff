__d(
  "WAWebLabyrinthTestMessagePlatformCounters",
  ["WAWebLabyrinthAddPeerPlatformCounters", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e: {
        var t = o("WAWebLabyrinthAddPeerPlatformCounters").getAddPeerPlatform();
        if (t === "android") {
          c(e);
          break e;
        }
        if (t === "ios") {
          d(e);
          break e;
        }
        if (t === "other") {
          m(e);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function s() {
      e: {
        var e = o("WAWebLabyrinthAddPeerPlatformCounters").getAddPeerPlatform();
        if (e === "android") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.missing",
          );
          break e;
        }
        if (e === "ios") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.missing",
          );
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.missing",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function u(e) {
      e: {
        var t = o("WAWebLabyrinthAddPeerPlatformCounters").getAddPeerPlatform();
        if (t === "android") {
          p(e);
          break e;
        }
        if (t === "ios") {
          _(e);
          break e;
        }
        if (t === "other") {
          f(e);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function c(e) {
      r("WAWebODS").incr(
        "web.app.labyrinth_add_peer.android.test_message.restored",
      );
      e: {
        if (e === "under_10s") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.restored_after.under_10s",
          );
          break e;
        }
        if (e === "under_1m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.restored_after.under_1m",
          );
          break e;
        }
        if (e === "under_5m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.restored_after.under_5m",
          );
          break e;
        }
        if (e === "under_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.restored_after.under_10m",
          );
          break e;
        }
        if (e === "over_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.restored_after.over_10m",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function d(e) {
      r("WAWebODS").incr(
        "web.app.labyrinth_add_peer.ios.test_message.restored",
      );
      e: {
        if (e === "under_10s") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.restored_after.under_10s",
          );
          break e;
        }
        if (e === "under_1m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.restored_after.under_1m",
          );
          break e;
        }
        if (e === "under_5m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.restored_after.under_5m",
          );
          break e;
        }
        if (e === "under_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.restored_after.under_10m",
          );
          break e;
        }
        if (e === "over_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.restored_after.over_10m",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function m(e) {
      r("WAWebODS").incr(
        "web.app.labyrinth_add_peer.other.test_message.restored",
      );
      e: {
        if (e === "under_10s") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.restored_after.under_10s",
          );
          break e;
        }
        if (e === "under_1m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.restored_after.under_1m",
          );
          break e;
        }
        if (e === "under_5m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.restored_after.under_5m",
          );
          break e;
        }
        if (e === "under_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.restored_after.under_10m",
          );
          break e;
        }
        if (e === "over_10m") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.restored_after.over_10m",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function p(e) {
      e: {
        if (e === "decrypt") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.decrypt",
          );
          break e;
        }
        if (e === "epochs") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.epochs",
          );
          break e;
        }
        if (e === "exception") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.exception",
          );
          break e;
        }
        if (e === "fetch") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.fetch",
          );
          break e;
        }
        if (e === "load_state") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.load_state",
          );
          break e;
        }
        if (e === "parse") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.parse",
          );
          break e;
        }
        if (e === "thread") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.test_message.failed.thread",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function _(e) {
      e: {
        if (e === "decrypt") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.decrypt",
          );
          break e;
        }
        if (e === "epochs") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.epochs",
          );
          break e;
        }
        if (e === "exception") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.exception",
          );
          break e;
        }
        if (e === "fetch") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.fetch",
          );
          break e;
        }
        if (e === "load_state") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.load_state",
          );
          break e;
        }
        if (e === "parse") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.parse",
          );
          break e;
        }
        if (e === "thread") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.ios.test_message.failed.thread",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function f(e) {
      e: {
        if (e === "decrypt") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.decrypt",
          );
          break e;
        }
        if (e === "epochs") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.epochs",
          );
          break e;
        }
        if (e === "exception") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.exception",
          );
          break e;
        }
        if (e === "fetch") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.fetch",
          );
          break e;
        }
        if (e === "load_state") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.load_state",
          );
          break e;
        }
        if (e === "parse") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.parse",
          );
          break e;
        }
        if (e === "thread") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.test_message.failed.thread",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.countTestMessageRestored = e),
      (l.countTestMessageMissing = s),
      (l.countTestMessageFailed = u));
  },
  98,
);
