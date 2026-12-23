__d(
  "WAWebGroupMembershipFormCleanupEntryPoints",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebLazyLoadedRetriable",
    "WAWebSchemaGroupMembershipFormMemberAnswers",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMembershipFormGroupDataCleanup",
        )
          .__setRef("WAWebGroupMembershipFormCleanupEntryPoints")
          .load();
      }, "GroupMembershipFormGroupDataCleanup");
    async function d(t, n, a, i) {
      (a === void 0 && (a = o("WAWebBoolFunc").returnTrue),
        i === void 0 && (i = !1));
      try {
        var l = await c();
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
    async function m() {
      var e = await c(),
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
    async function p(e, t, n) {
      try {
        if (
          t.length === 0 ||
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()
        )
          return;
        var a = await c();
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
    async function _(e) {
      await h(function (t) {
        return t.deleteAllGroupMembershipFormMemberAnswers(e);
      });
    }
    async function f(e, t, n) {
      t.length !== 0 &&
        (await h(function (r) {
          return r.deleteGroupMembershipFormMemberAnswers(e, t, n);
        }));
    }
    async function g(e, t) {
      t.length !== 0 &&
        (await h(function (n) {
          return n.deleteGroupMembershipFormRequesterAnswers(e, t);
        }));
    }
    async function h(e) {
      try {
        if (
          !o(
            "WAWebSchemaGroupMembershipFormMemberAnswers",
          ).canUseGroupMembershipFormMemberAnswersTable()
        )
          return;
        await e(await c());
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] failed to delete copies of member answers",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("gmf-member-answers-delete-failed");
      }
    }
    ((l.deleteGroupMembershipFormData = d),
      (l.pruneExpiredGroupMembershipFormRequests = m),
      (l.deleteGroupMembershipFormIdentityRecords = p),
      (l.deleteAllGroupMembershipFormMemberAnswers = _),
      (l.deleteGroupMembershipFormMemberAnswers = f),
      (l.deleteGroupMembershipFormRequesterAnswers = g));
  },
  98,
);
