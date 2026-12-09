__d(
  "LSIssueSearchQueryStoredProcedure",
  ["LSIssueSearchQuery", "LSSynchronousPromise", "Promise", "cr:8709"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, a) {
      var i = t.storedProcedure(
        r("LSIssueSearchQuery"),
        a.query,
        a.supportedTypes,
        a.sessionId,
        a.queryId,
        a.surfaceType,
        a.selectedParticipants,
        a.groupId,
        a.threadId,
        a.communityId,
        a.clientCallerId,
      );
      return (e || (e = n("Promise"))).resolve(
        o("LSSynchronousPromise").maybeExtractValueIfSynchronousPromise(i),
      );
    }
    l.default = s;
  },
  98,
);
