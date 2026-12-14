__d(
  "WAWebGroupQueryServiceWebLive",
  [
    "WAWebGroupGetCommunityParticipantsJob",
    "WAWebGroupQueryBridge",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "WebDi.Async",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebGroupQueryService").GroupQueryService.make(function* () {
      var e = {
        sendQueryGroup: function (t, n) {
          return o("WebDi.Async").fromPromise(function () {
            return o("WAWebGroupQueryBridge").sendQueryGroup(t, n);
          });
        },
        sendQueryGroupInvite: function (t) {
          return o("WebDi.Async").fromPromise(function () {
            return o("WAWebGroupQueryBridge").sendQueryGroupInvite(t);
          });
        },
        queryAndUpdateGroupMetadataById: function (t) {
          return o("WebDi.Async").fromPromise(function () {
            return o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById(t);
          });
        },
        tryQueryAndUpdateGroupMetadataById: function (t) {
          return o("WebDi.Async").fromPromise(function () {
            return o("WAWebGroupQueryJob").tryQueryAndUpdateGroupMetadataById(
              t,
            );
          });
        },
        getCommunityParticipants: function (t) {
          return o("WebDi.Async").fromPromise(function () {
            return o(
              "WAWebGroupGetCommunityParticipantsJob",
            ).getCommunityParticipants(t);
          });
        },
      };
      return e;
    });
    l.GroupQueryServiceWebLive = e;
  },
  98,
);
