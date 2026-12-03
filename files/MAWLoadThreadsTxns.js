__d(
  "MAWLoadThreadsTxns",
  [
    "FBLogger",
    "MAWBridge",
    "MAWBridgeTypesCreators",
    "MAWDbParticipant",
    "MAWInMemoryParticipantStore",
    "MAWUserJidWrapper",
    "Promise",
    "WALogger",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (r) {
        var t = r.threadJid;
        return (e || (e = n("Promise"))).resolve(u(t));
      };
    function u(e, t, n, a, i) {
      (t === void 0 && (t = !0), n === void 0 && (n = !0));
      var l = o("MAWUserJidWrapper").getMyUserJid(),
        s = o(
          "MAWInMemoryParticipantStore",
        ).getCommittedInMemoryParticipantsStore(),
        u = s.get(o("MAWDbParticipant").craftParticipantId(e, l));
      if (u == null) {
        var c = s.some(function (t) {
          return t.threadJid === e;
        });
        if (!c) {
          r("FBLogger")("wmi", "checkIfParticipant").warn(
            "Skipping VIEWER_NOT_SUBSCRIBED for thread %s: local participants not synced yet.",
            e.toString(),
          );
          return;
        }
        var d = t ? "group" : "one_to_one";
        (o("WALogger").LOG([
          "[Occamadillo] User is not a participant of " +
            d +
            " thread\n        " +
            e.toString() +
            ", showing a VIEWER_NOT_SUBSCRIBED composer blocker",
        ]),
          a == null &&
            r("FBLogger")("maw_db", "checkIfParticipant")
              .catching(r("err")("missing"))
              .warn(
                "[Occamadillo] User %s is not a participant of %s thread %s, occam: %s, archived: %s, cannotReplyReason null.",
                l,
                d,
                e.toString(),
                n,
                i,
              ),
          r("FBLogger")("labyrinth_web", "checkIfParticipant").warn(
            "[Occamadillo] User not a participant from checkIfParticipant",
          ));
        var m = { cannotReplyReason: "viewer_not_subscribed", threadJid: e };
        o("MAWBridge")
          .getBridge()
          .fireAndForget("event", "uiUpdate", {
            events: [
              {
                tag: "ThreadUpdated",
                value: o("MAWBridgeTypesCreators").createBridgeUpdatedThread(m),
              },
            ],
          });
      }
    }
    l.checkIfGroupParticipant = s;
  },
  98,
);
