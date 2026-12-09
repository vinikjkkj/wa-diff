__d(
  "WAWebEmployeePendingGroupDirectCreate",
  ["WAWebCreateGroupAction", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = 0,
      u = new Set();
    function c(e) {
      return u.has(e);
    }
    function d(t, n) {
      return r("gkx")("30304") && t !== "" && n <= e;
    }
    function m(e, t, n) {
      return (
        u.add(e),
        o("WAWebCreateGroupAction").createGroup(p(t), n, void 0, void 0, {
          offerRetry: !1,
        })
      );
    }
    function p(e) {
      return {
        title: e,
        thumb: null,
        full: null,
        ephemeralDuration: s,
        restrict: !0,
        announce: !0,
        memberAddMode: !0,
        memberShareGroupHistoryMode: !0,
        membershipApprovalMode: !1,
      };
    }
    ((l.MEETING_GROUP_EPHEMERAL_DURATION = s),
      (l.isGroupNonceSpent = c),
      (l.canCreateGroupDirectly = d),
      (l.createGroupDirectly = m));
  },
  98,
);
