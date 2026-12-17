__d(
  "WAWebGroupEncryptionDataDeletion",
  [
    "WAJids",
    "WALogger",
    "WAPromiseEach",
    "WAPromiseTimeout",
    "WAWebBackendErrors",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGroupDataEpoch",
    "WAWebGroupMembershipFormCleanupEntryPoints",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupsParticipantsApi",
    "WAWebSchemaUserPrefs",
    "WAWebUpdateDbForCommunityAction",
    "WAWebUserPrefsKeys",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 5e3;
    async function m(e) {
      try {
        return (
          await o("WAPromiseTimeout").promiseTimeout(
            o("WAWebGroupQueryGroupJob").fetchGroupInfoWithBotFallback({
              groupId: e.toString(),
            }),
            d,
          ),
          !1
        );
      } catch (e) {
        if (
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          (e.statusCode === 403 || e.statusCode === 404)
        )
          return !0;
        throw e;
      }
    }
    async function p() {
      var t = await g();
      await o("WAPromiseEach").promiseEach(t, async function (t) {
        try {
          var n = o("WAWebWidFactory").createWid(t.groupJid);
          if (await C(n, t)) return;
          (await _(
            n,
            t.leftAt,
            o("WAWebGroupDataEpoch").getGroupJoinEpoch(n),
            t.unlessMember,
            !0,
          )) && (await h(t));
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to retry a group encryption data delete",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
      });
    }
    async function _(e, t, n, a, i, l, c) {
      (i === void 0 && (i = !1), l === void 0 && (l = !1));
      var d = function () {
        return o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, n);
      };
      if (!d()) return !0;
      var p = a;
      try {
        if (p) {
          var _ = await o("WAWebGroupsParticipantsApi").getParticipants(e);
          if ((_ == null ? void 0 : _.staleType) === "participant") {
            if (!l && !(await m(e))) return !1;
            p = l;
          } else if (
            o(
              "WAWebGroupsParticipantsApi",
            ).checkMyMembershipForParticipantRecord(_)
          )
            return !i;
        }
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] couldn't check membership for encryption cleanup",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
      if (!d()) return !0;
      (o("WAWebGroupDataEpoch").bumpGroupRemovalEpoch(e),
        await o("WAWebGroupRootKeyRecoveryTelemetry")
          .logRootKeyRecoveryStoppedOnRemoval(e, d, c)
          .catch(function (e) {
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] couldn't log recovery stopping on removal",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }));
      var f = await Promise.all([
        o("WAWebGroupRootKeyEntryPoints").deleteGroupRootKeyData(e, n, p),
        o(
          "WAWebGroupMembershipFormCleanupEntryPoints",
        ).deleteGroupMembershipFormData(e, t, d, p),
      ]);
      return f.every(Boolean);
    }
    async function f(e, t, n, r, a, i) {
      (a === void 0 && (a = !1),
        (await _(e, t.leftAt, n, await r, !1, a, i))
          ? await h(t)
          : o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to delete a group's encryption data, retried daily",
                ])),
            ));
    }
    async function g() {
      var e = await o("WAWebSchemaUserPrefs")
        .getUserPrefsTable()
        .get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
            .GROUP_ENCRYPTION_DATA_FAILED_DELETIONS,
        );
      return Array.isArray(e == null ? void 0 : e.value)
        ? r("compactMap")(e.value, y)
        : [];
    }
    function h(e) {
      return o(
        "WAWebUpdateDbForCommunityAction",
      ).updateSavedGroupEncryptionDataDeletions(function (t) {
        return t.filter(function (t) {
          var n = y(t);
          return (
            n == null ||
            n.groupJid !== e.groupJid ||
            n.leftAt !== e.leftAt ||
            n.unlessMember !== e.unlessMember
          );
        });
      });
    }
    function y(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.groupJid,
        n = e.leftAt,
        r = e.unlessMember;
      if (
        typeof t != "string" ||
        (n != null && typeof n != "number") ||
        typeof r != "boolean"
      )
        return null;
      var a = o("WAJids").validateGroupJid(t);
      return a == null
        ? null
        : { groupJid: a, leftAt: n != null ? n : null, unlessMember: r };
    }
    async function C(e, t) {
      var n = t.leftAt,
        r = t.unlessMember;
      return (
        !r &&
        n != null &&
        (await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e)) != null
      );
    }
    ((l.retryFailedGroupEncryptionDataDeletions = p),
      (l.deleteGroupEncryptionData = _),
      (l.deleteGroupEncryptionDataAndForget = f));
  },
  98,
);
