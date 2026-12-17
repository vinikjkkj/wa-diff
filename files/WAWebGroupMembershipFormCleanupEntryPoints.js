__d(
  "WAWebGroupMembershipFormCleanupEntryPoints",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLazyLoadedRetriable",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMembershipFormGroupDataCleanup",
        )
          .__setRef("WAWebGroupMembershipFormCleanupEntryPoints")
          .load();
      }, "GroupMembershipFormGroupDataCleanup");
    async function c(t, n, a, i) {
      (a === void 0 &&
        (a = function () {
          return !0;
        }),
        i === void 0 && (i = !1));
      try {
        var l = await u();
        return await l.deleteGroupMembershipFormData(t, n, a, i);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] failed to delete a left group's data",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-group-data-delete-failed"),
          !1
        );
      }
    }
    async function d() {
      var e = await u(),
        t = await Promise.allSettled([
          e.purgeMembershipFormAnswersOfLeftGroups(),
          e.pruneExpiredGroupMembershipFormRequests(),
          e.pruneGroupMembershipFormIdentityRecords(),
        ]),
        n = t.find(function (e) {
          return e.status === "rejected";
        });
      if ((n == null ? void 0 : n.status) === "rejected") throw n.reason;
    }
    async function m(e, t, n) {
      try {
        if (
          t.length === 0 ||
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()
        )
          return;
        var a = await u();
        await a.deleteGroupMembershipFormIdentityRecords(e, t, n);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] failed to delete submission identity records",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("gmf-identity-records-delete-failed");
      }
    }
    ((l.deleteGroupMembershipFormData = c),
      (l.pruneExpiredGroupMembershipFormRequests = d),
      (l.deleteGroupMembershipFormIdentityRecords = m));
  },
  98,
);
