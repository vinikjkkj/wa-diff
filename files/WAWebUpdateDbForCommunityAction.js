__d(
  "WAWebUpdateDbForCommunityAction",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebApiParticipantStore",
    "WAWebApiUserPrefs",
    "WAWebBoolFunc",
    "WAWebDBCommunity",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGroupDataEpoch",
    "WAWebGroupHistoryParticipantJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupUnjoinedSubgroupJob",
    "WAWebGroupsParticipantsApi",
    "WAWebLazyLoadedRetriable",
    "WAWebModelStorageUtils",
    "WAWebSchemaChat",
    "WAWebSchemaGroupMetadata",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsKeys",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebGroupEncryptionDataDeletion")
          .__setRef("WAWebUpdateDbForCommunityAction")
          .load();
      }, "GroupEncryptionDataDeletion");
    function c(e, t) {
      return m(e, t, !1);
    }
    async function d(e, t, n) {
      var r = await Promise.all([
          o("WAWebDBCommunity")
            .getJoinedSubgroupsMetadata(o("WAWebWidFactory").createWid(e.id))
            .then(function (e) {
              return e.filter(function (e) {
                return !o("WAWebWidFactory").createWid(e.id).equals(t);
              });
            }),
          o("WAWebDBCommunity").getUnjoinedSubgroupsMetadata(
            o("WAWebWidFactory").createWid(e.id),
          ),
        ]),
        a = r[0],
        i = r[1],
        l = a.concat(i).map(function (e) {
          var t = e.id,
            n = e.subject;
          return { id: o("WAWebWidFactory").createWid(t), subject: n };
        });
      return c(n, l);
    }
    async function m(e, t, n) {
      t.forEach(function (t) {
        ((t.parentGroupId = n ? e : void 0),
          (t.generalSubgroup = n ? t.generalSubgroup : void 0),
          (t.hiddenSubgroup = n ? t.hiddenSubgroup : void 0));
      });
      var r = _(
          t,
          await p(
            t.map(function (e) {
              return e.id;
            }),
          ),
        ),
        a = r.joinedSubgroups,
        i = r.unjoinedSubgroups,
        l = a.map(function (t) {
          return o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(t.id, {
            parentGroup: n ? e.toString() : void 0,
            generalSubgroup: n ? t.generalSubgroup : void 0,
            hiddenSubgroup: n ? t.hiddenSubgroup : void 0,
          });
        }),
        s = o("WAWebGroupUnjoinedSubgroupJob").updateUnjoinedSubgroupsJob(
          i,
          e,
          n,
        );
      return [].concat(l, [s]);
    }
    async function p(e) {
      var t = new Map(
          (await o("WAWebGroupsParticipantsApi").bulkGetParticipants(e))
            .filter(Boolean)
            .map(function (e) {
              return [e.groupId, e.participants];
            }),
        ),
        n = o("WAWebUserUtils").getMeUserOrThrow().toString();
      return function (e) {
        var r, o;
        return (r =
          (o = t.get(e.toString())) == null ? void 0 : o.includes(n)) != null
          ? r
          : !1;
      };
    }
    function _(e, t) {
      return e.reduce(
        function (e, n) {
          return (
            t(n.id)
              ? (e.joinedSubgroups = e.joinedSubgroups.concat(n))
              : (e.unjoinedSubgroups = e.unjoinedSubgroups.concat(n)),
            e
          );
        },
        { joinedSubgroups: [], unjoinedSubgroups: [] },
      );
    }
    async function f(e, t) {
      var n = [],
        r = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if ((r == null ? void 0 : r.isParentGroup) !== !0) return n;
      var a = { suspended: !0, terminated: !0 };
      n.push(o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(e, a, t));
      var i = await o("WAWebDBCommunity").getDefaultSubgroup(e);
      i != null &&
        (await o("WAWebGroupsParticipantsApi").checkMyMembership(i)) &&
        n.push(o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, a, t));
      var l = await d(r, i, e);
      return (n.push.apply(n, l), n);
    }
    function g(e) {
      var t = [];
      return (
        t.push(
          o("WAWebSchemaGroupMetadata")
            .getGroupMetadataTable()
            .remove(e.toString()),
        ),
        t.push(o("WAWebSchemaChat").getChatTable().remove(e.toString())),
        t
      );
    }
    async function h(e, t, n) {
      var r = [],
        a = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if (a == null || a.defaultSubgroup !== !0) return r;
      var i = a.parentGroup;
      return (
        i != null &&
          r.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              o("WAWebWidFactory").createWid(i),
              babelHelpers.extends(
                { suspended: t },
                t ? { suspendAppealApprovedSeen: !1 } : null,
              ),
              n,
            ),
          ),
        r
      );
    }
    async function y(e, t) {
      var n = [],
        r = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if (r == null || r.isParentGroup !== !0) return n;
      var a = await o("WAWebDBCommunity").getDefaultSubgroup(e);
      if (a != null) {
        var i = o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
          a,
          { terminated: !0, parentGroup: void 0 },
          t,
        );
        (b(a, null, [i]), n.push(i));
      }
      var l = await d(r, a, e);
      return (n.push.apply(n, l), n.push.apply(n, g(e)), n);
    }
    async function C(e, t) {
      t === void 0 && (t = I);
      var n = [];
      if (!e) return n;
      var r = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if (!r || r.isParentGroup !== !0) return n;
      var a = await o("WAWebDBCommunity").getDefaultSubgroup(e),
        i = a == null ? [] : await d(r, a, e);
      n.push.apply(n, i);
      var l = g(e);
      return (n.push.apply(n, l), b(e, t, l, !1), n);
    }
    function b(e, t, n, r) {
      (r === void 0 && (r = t != null),
        S(
          e,
          t,
          r,
          Promise.allSettled(n).then(function () {
            return r;
          }),
        ));
    }
    function v(e, t, n, r, a) {
      var i;
      (n === void 0 && (n = o("WATimeUtils").unixTime()),
        S(
          e,
          n,
          !0,
          (i =
            t == null
              ? void 0
              : t.then(
                  o("WAWebBoolFunc").returnTrue,
                  o("WAWebBoolFunc").returnFalse,
                )) != null
            ? i
            : Promise.resolve(!0),
          r,
          a,
        ));
    }
    function S(e, t, n, r, a, i) {
      if (L()) {
        var l;
        try {
          l = o("WAWebWidFactory").createWidFromWidLike(e);
        } catch (e) {
          E(e);
          return;
        }
        var s = a != null ? a : o("WAWebGroupDataEpoch").getGroupJoinEpoch(l);
        T(l, t, n)
          .then(function (e) {
            return u().then(function (t) {
              return t.deleteGroupEncryptionDataAndForget(
                l,
                e,
                s,
                r,
                a != null,
                i,
              );
            });
          })
          .catch(E);
      }
    }
    async function R() {
      if (L()) {
        var e = await u();
        await e.retryFailedGroupEncryptionDataDeletions();
      }
    }
    function L() {
      return r("justknobx")._("5086");
    }
    function E(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] failed to run the group encryption data delete",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("group-encryption-data-delete-failed");
    }
    async function k(e, t, n, r) {
      (o("WAWebUserPrefsGeneral").removeUserSentMessageToChat(e),
        o("WAWebApiParticipantStore").setAdminshipCache(e.toString(), !1),
        L() || o("WAWebGroupRootKeyEntryPoints").deleteGroupRootKeyData(e));
      var a = [
        o(
          "WAWebGroupHistoryParticipantJob",
        ).clearGroupHistoryParticipantStateForGroup(e),
      ];
      return (
        n &&
          a.push.apply(
            a,
            await C(t != null ? o("WAWebWidFactory").createWid(t) : null, r),
          ),
        a
      );
    }
    var I = 0;
    async function T(e, t, n) {
      var r = o("WAWebWidToJid").widToGroupJid(e),
        a = { groupJid: r, leftAt: t, unlessMember: n };
      return (
        await D(function (e) {
          var n = a,
            o = [];
          for (var i of e) {
            if (i == null || typeof i != "object" || i.groupJid !== r) {
              o.push(i);
              continue;
            }
            var l = i.leftAt;
            n =
              t === I &&
              typeof i.unlessMember == "boolean" &&
              (l == null || (typeof l == "number" && l > 0))
                ? i
                : a;
          }
          return [].concat(o, [n]);
        }),
        a
      );
    }
    async function D(e) {
      var t =
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
          .GROUP_ENCRYPTION_DATA_FAILED_DELETIONS;
      try {
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["user-prefs"],
            async function (n) {
              var r,
                a = n[0],
                i = (r = await a.get(t)) != null ? r : {},
                l = i.value;
              await o("WAWebApiUserPrefs").createOrReplaceUserPref({
                key: t,
                value: e(Array.isArray(l) ? l : []),
              });
            },
            "updateSavedGroupEncryptionDataDeletions",
          );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] cleanup marker write failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-encryption-data-deletes-not-saved");
      }
    }
    ((l.databaseUpdatesForSubgroupUnlink = c),
      (l.partitionSubgroups = _),
      (l.databaseUpdatesForIntegrityDeactivateCommunity = f),
      (l.maybeUpdateCommunitySuspendedStatus = h),
      (l.databaseUpdatesForDeactivateCommunity = y),
      (l.databaseUpdatesForExitedCommunity = C),
      (l.deleteGroupEncryptionDataAfter = b),
      (l.deleteLeftGroupEncryptionData = v),
      (l.retryFailedGroupEncryptionDataDeletions = R),
      (l.databaseUpdatesForSelfRemovedFromGroup = k),
      (l.UNDATED_REMOVAL = I),
      (l.saveGroupEncryptionDataDeletion = T),
      (l.updateSavedGroupEncryptionDataDeletions = D));
  },
  98,
);
