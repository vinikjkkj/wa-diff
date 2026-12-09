__d(
  "LSSendCMLevelInvitesStoredProcedure",
  ["LSSendCMLevelInvites", "LSSynchronousPromise", "Promise", "cr:8709"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, a) {
      var i = t.storedProcedure(
        r("LSSendCMLevelInvites"),
        a.communityId,
        a.inviteeIds,
      );
      return (e || (e = n("Promise"))).resolve(
        o("LSSynchronousPromise").maybeExtractValueIfSynchronousPromise(i),
      );
    }
    l.default = s;
  },
  98,
);
