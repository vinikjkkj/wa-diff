__d(
  "LSIssueCommunityMemberListFetchStoredProcedure",
  [
    "LSIssueCommunityMemberListFetch",
    "LSSynchronousPromise",
    "Promise",
    "cr:8709",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, a) {
      var i = t.storedProcedure(
        r("LSIssueCommunityMemberListFetch"),
        a.communityId,
        a.roles,
        a.fetchAdminsOnly,
        a.fetchFriendMembersOnly,
        a.nextPageCursor,
        a.maxName,
        a.source,
        a.threadKey,
        a.searchText,
        a.threadRoles,
        a.groupThreadId,
        a.requestId,
        a.maxTimestampMs,
      );
      return (e || (e = n("Promise"))).resolve(
        o("LSSynchronousPromise").maybeExtractValueIfSynchronousPromise(i),
      );
    }
    l.default = s;
  },
  98,
);
