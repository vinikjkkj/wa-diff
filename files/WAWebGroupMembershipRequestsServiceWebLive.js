__d(
  "WAWebGroupMembershipRequestsServiceWebLive",
  [
    "JSResourceForInteraction",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebGroupCancelMembershipRequestJob",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipRequestsActionJob",
    "WAWebGroupMembershipRequestsService",
    "WebDi.Async",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormAnswersJob",
      ).__setRef("WAWebGroupMembershipRequestsServiceWebLive"),
      s = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormMemberAnswerIdsJob",
      ).__setRef("WAWebGroupMembershipRequestsServiceWebLive"),
      u = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormMemberAnswersJob",
      ).__setRef("WAWebGroupMembershipRequestsServiceWebLive"),
      c = o(
        "WAWebGroupMembershipRequestsService",
      ).GroupMembershipRequestsService.make(function* () {
        var t = {
          getMembershipApprovalRequests: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebApiMembershipApprovalRequestStore",
              ).getMembershipApprovalRequests(t);
            });
          },
          queryAndUpdateGroupMembershipApprovalRequests: function (t, n) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebGroupGetMembershipApprovalRequestsJob",
              ).queryAndUpdateGroupMembershipApprovalRequests(t, void 0, n);
            });
          },
          fetchGroupMembershipApprovalRequestsSnapshot: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebGroupGetMembershipApprovalRequestsJob",
              ).fetchGroupMembershipApprovalRequestsSnapshot(t);
            });
          },
          membershipApprovalRequestAction: function (t, n, r) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebGroupMembershipRequestsActionJob",
              ).membershipApprovalRequestAction(t, n, r);
            });
          },
          cancelMembershipApprovalRequestJob: function (t, n) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebGroupCancelMembershipRequestJob",
              ).cancelMembershipApprovalRequestJob(t, n);
            });
          },
          scheduleGroupMembershipFormAnswersRefetch: function (n, r) {
            return o("WebDi.Async").fromPromise(function () {
              return e.load().then(function (e) {
                var t = e.scheduleGroupMembershipFormAnswersRefetch;
                return t(n, r);
              });
            });
          },
          decodeStoredGroupMembershipFormAnswers: function (n, r) {
            return o("WebDi.Async").fromPromise(function () {
              return e.load().then(function (e) {
                var t = e.decodeStoredGroupMembershipFormAnswers;
                return t(n, r);
              });
            });
          },
          getGroupMembershipFormMemberAnswerIds: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return s.load().then(function (e) {
                var n = e.getGroupMembershipFormMemberAnswerIds;
                return n(t);
              });
            });
          },
          loadGroupMembershipFormMemberAnswers: function (t, n) {
            return o("WebDi.Async").fromPromise(function () {
              return u.load().then(function (e) {
                var r = e.loadGroupMembershipFormMemberAnswers;
                return r(t, n);
              });
            });
          },
        };
        return t;
      });
    l.GroupMembershipRequestsServiceWebLive = c;
  },
  98,
);
