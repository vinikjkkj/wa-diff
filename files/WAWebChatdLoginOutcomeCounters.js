__d(
  "WAWebChatdLoginOutcomeCounters",
  ["WAWebChatdLoginIdentity", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e() {
      e: {
        var e = o("WAWebChatdLoginIdentity").getLastChatdLoginKind();
        if (e === "gk_decided_lid") {
          r("WAWebODS").incr("web.chatd_login.gk_decided.lid.accepted");
          break e;
        }
        if (e === "gk_decided_pn") {
          r("WAWebODS").incr("web.chatd_login.gk_decided.pn.accepted");
          break e;
        }
        if (e === "pn_retry_after_gk_decided_lid") {
          r("WAWebODS").incr(
            "web.chatd_login.gk_decided.lid_rejected.pn_retry_accepted",
          );
          break e;
        }
        if (e === "other") return;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function s() {
      e: {
        var e = o("WAWebChatdLoginIdentity").getLastChatdLoginKind();
        if (e === "gk_decided_lid") {
          r("WAWebODS").incr("web.chatd_login.gk_decided.lid.refused");
          break e;
        }
        if (e === "gk_decided_pn") {
          r("WAWebODS").incr("web.chatd_login.gk_decided.pn.refused");
          break e;
        }
        if (e === "pn_retry_after_gk_decided_lid") {
          r("WAWebODS").incr(
            "web.chatd_login.gk_decided.lid_rejected.pn_retry_rejected",
          );
          break e;
        }
        if (e === "other") return;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      r("WAWebODS").flush();
    }
    ((l.countChatdLoginAccepted = e), (l.countChatdLoginRefused = s));
  },
  98,
);
