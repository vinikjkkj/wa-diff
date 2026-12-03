__d(
  "WAWebJoinSubgroupAction",
  [
    "WAFilteredCatch",
    "WALogger",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebCommunityService",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupJoinSubgroupJob",
    "WAWebGroupQueryBridge",
    "WAWebGroupQueryService",
    "WAWebGroupType",
    "WAWebQuerySubGroupAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return c({
        groupType: o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP,
        parentGroupId: e,
        request: !1,
        subgroupId: t,
      });
    }
    function u(e) {
      var t = e.parentGroupId,
        n = e.request,
        r = e.subgroupId;
      return c({
        groupType: o("WAWebGroupType").GroupType.LINKED_SUBGROUP,
        parentGroupId: t,
        request: n,
        subgroupId: r,
      });
    }
    async function c(e) {
      var t = e.groupType,
        n = e.parentGroupId,
        r = e.request,
        a = e.subgroupId,
        i = self.performance.now(),
        l = !0,
        s = r,
        u;
      try {
        u = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebCommunityService").CommunityService,
              ).joinSubgroup
            : o("WAWebGroupJoinSubgroupJob").joinSubgroup
        )({ groupType: t, parentGroupId: n, request: r, subgroupId: a });
      } catch (e) {
        if (e instanceof o("WAWebBackendErrors").UnexpectedJoinSubgroupResponse)
          throw ((s = e.membershipApprovalMode), d(n), e);
        return (
          (l = !1),
          o("WAFilteredCatch").filteredCatch(
            o("WAWebBackendErrors").ServerStatusCodeError,
            function (e) {
              throw (
                e.status === 404 || e.status === 405
                  ? d(n)
                  : e.status === 409 &&
                    (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                      ? o("WAWebBackendRuntime").runtime(
                          o("WAWebGroupQueryService").GroupQueryService,
                        ).sendQueryGroup
                      : o("WAWebGroupQueryBridge").sendQueryGroup)(a),
                new (o("WAWebBackendErrors").ServerStatusCodeError)(e.status)
              );
            },
          )(e)
        );
      } finally {
        if (s) {
          var c = self.performance.now() - i;
          o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestCreate({
            groupId: a,
            isSuccessful: l,
            responseTime: c,
          });
        }
      }
      return u;
    }
    function d(t) {
      o("WAWebQuerySubGroupAction")
        .queryAndUpdateSubgroupsMetadata(t)
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "joinSubgroup: refreshing the community's groups failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        });
    }
    ((l.joinAnnouncementGroup = s), (l.joinSubgroup = u));
  },
  98,
);
