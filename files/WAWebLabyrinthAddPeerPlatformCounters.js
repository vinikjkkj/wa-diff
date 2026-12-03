__d(
  "WAWebLabyrinthAddPeerPlatformCounters",
  ["WAWebMobilePlatforms", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebMobilePlatforms").isAndroidPrimary()
        ? "android"
        : o("WAWebMobilePlatforms").isIOSPrimary()
          ? "ios"
          : "other";
    }
    function s(t) {
      e: {
        var n = e();
        if (n === "android") {
          u(t);
          break e;
        }
        if (n === "ios") {
          c(t);
          break e;
        }
        if (n === "other") {
          d(t);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    function u(e) {
      e: {
        if (e === "opened") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.android.opened");
          break e;
        }
        if (e === "pairing.captured") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.pairing.captured",
          );
          break e;
        }
        if (e === "pairing.received") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.android.pairing.received",
          );
          break e;
        }
        if (e === "persisted") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.android.persisted");
          break e;
        }
        if (e === "registered") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.android.registered");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function c(e) {
      e: {
        if (e === "opened") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.ios.opened");
          break e;
        }
        if (e === "pairing.captured") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.ios.pairing.captured");
          break e;
        }
        if (e === "pairing.received") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.ios.pairing.received");
          break e;
        }
        if (e === "persisted") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.ios.persisted");
          break e;
        }
        if (e === "registered") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.ios.registered");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function d(e) {
      e: {
        if (e === "opened") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.other.opened");
          break e;
        }
        if (e === "pairing.captured") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.pairing.captured",
          );
          break e;
        }
        if (e === "pairing.received") {
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.other.pairing.received",
          );
          break e;
        }
        if (e === "persisted") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.other.persisted");
          break e;
        }
        if (e === "registered") {
          r("WAWebODS").incr("web.app.labyrinth_add_peer.other.registered");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.getAddPeerPlatform = e), (l.countAddPeerStep = s));
  },
  98,
);
