__d(
  "activateMAIBARecommendationThread",
  [
    "MAIBAConversationStoreUpdaters",
    "RelayModern",
    "UpdateThreadStatusMutation",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      o("RelayModern").commitMutation(e, {
        mutation: o("UpdateThreadStatusMutation").updateThreadStatusMutation,
        onCompleted: function (t) {
          var e;
          (t == null || (e = t.xfb_maiba_update_thread_status) == null
            ? void 0
            : e.thread_status) === "ACTIVE"
            ? n()
            : r == null || r();
        },
        onError: function () {
          return r == null ? void 0 : r();
        },
        optimisticUpdater: function (n) {
          o("MAIBAConversationStoreUpdaters").updateConversationRecord(
            n,
            t,
            null,
            null,
            "ACTIVE",
          );
        },
        updater: function (n, r) {
          var e,
            a =
              r == null || (e = r.xfb_maiba_update_thread_status) == null
                ? void 0
                : e.thread_status;
          a != null &&
            o("MAIBAConversationStoreUpdaters").updateConversationRecord(
              n,
              t,
              null,
              null,
              a,
            );
        },
        variables: { external_conversation_id: t, thread_status: "ACTIVE" },
      });
    }
    l.default = e;
  },
  98,
);
