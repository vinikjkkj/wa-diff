__d(
  "MAWCreateOrUpdateThreadApi",
  [
    "MAWBulkMaybeUpsertThreadAndParticipants",
    "MAWDbParticipantTxns",
    "MAWJids",
    "MAWLoadOneToOneMessageRequestCapabilitiesTxn",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t) {
      var e = t.contactFbid,
        n = t.threadKey,
        r = o("MAWJids").toUserJid(e),
        a = await o(
          "MAWBulkMaybeUpsertThreadAndParticipants",
        ).getOrCreateThreadNonTransaction({ clientThreadKey: n, jid: r }),
        i = a.created,
        l = a.thread;
      return (
        o(
          "MAWDbParticipantTxns",
        ).bulkRemoveIncorrectAndInsertMissingParticipantsInOneToOneThread(r),
        o(
          "MAWLoadOneToOneMessageRequestCapabilitiesTxn",
        ).loadOneToOneMessageRequestCapabilities([l.jid]),
        {
          clientThreadKey: l.optimisticThreadKey,
          created: i,
          folder: l.folder,
          jid: l.jid,
        }
      );
    };
    l.createOrUpdateThread = e;
  },
  98,
);
