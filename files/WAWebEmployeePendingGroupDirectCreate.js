__d(
  "WAWebEmployeePendingGroupDirectCreate",
  [
    "WAWebContactCollection",
    "WAWebCreateGroupAction",
    "WAWebEphemeralityResolver",
    "WAWebWorkFeature",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = new Set();
    function u(e) {
      return s.has(e);
    }
    function c(t, n) {
      return r("gkx")("30304") && t !== "" && n <= e;
    }
    function d(e, t, n) {
      return (
        s.add(e),
        o("WAWebCreateGroupAction").createGroup(m(t), n, void 0, void 0, {
          offerRetry: !1,
        })
      );
    }
    function m(e) {
      return {
        title: e,
        thumb: null,
        full: null,
        ephemeralDuration: p(),
        restrict: !0,
        announce: !0,
        memberAddMode: !0,
        memberShareGroupHistoryMode: !0,
        membershipApprovalMode: !1,
      };
    }
    function p() {
      var e;
      return o("WAWebWorkFeature").isWork()
        ? 0
        : (e = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              o("WAWebContactCollection").ContactCollection.getMeContact(),
            )) != null
          ? e
          : 0;
    }
    ((l.isGroupNonceSpent = u),
      (l.canCreateGroupDirectly = c),
      (l.createGroupDirectly = d));
  },
  98,
);
