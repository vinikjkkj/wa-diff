__d(
  "WAWebStatusPrivacySettingSync",
  [
    "WALogger",
    "WAWebBackendEventBus",
    "WAWebCrosspostingBackendGatingUtils",
    "WAWebProtobufSyncAction.pb",
    "WAWebProtobufsServerSync.pb",
    "WAWebStatusGatingUtils",
    "WAWebSyncdAction",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdIndexUtils",
    "WAWebUserPrefsStatus",
    "WAWebUserPrefsStatusType",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.collectionName =
              o("WAWebSyncdConst").CollectionName.RegularHigh),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getVersion = function () {
            return 7;
          }),
          (a.getAction = function () {
            return o("WAWebSyncdConst").Actions.StatusPrivacy;
          }),
          (a.applyMutations = async function (n) {
            if (n.length !== 1)
              return (
                o("WALogger").ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[syncd] unexpected mutation count ",
                      " for status privacy sync",
                    ])),
                  n.length,
                ),
                n.map(function () {
                  return {
                    actionState: o("WAWebSyncdConst").SyncActionState.Malformed,
                  };
                })
              );
            var t = n[n.length - 1];
            if (t.operation === "set")
              try {
                var a = t.value,
                  i = a.statusPrivacy;
                if (!i)
                  return [
                    o("WAWebSyncdIndexUtils").malformedActionValue(
                      this.collectionName,
                    ),
                  ];
                var l = i.mode,
                  u = i.shareToFb,
                  c = i.shareToIg;
                if (l == null)
                  return [
                    o("WAWebSyncdIndexUtils").malformedActionValue(
                      this.collectionName,
                    ),
                  ];
                var m = r("compactMap")(i.customLists, h),
                  _ = p(l, i, m),
                  f = [];
                if (
                  o(
                    "WAWebCrosspostingBackendGatingUtils",
                  ).crosspostSettingsSyncReceiverEnabled()
                ) {
                  var y = [];
                  (u != null &&
                    y.push(o("WAWebUserPrefsStatus").persistShareToFB(u)),
                    c != null &&
                      y.push(o("WAWebUserPrefsStatus").persistShareToIG(c)),
                    y.length > 0 &&
                      f.push(
                        Promise.all(y).then(function () {
                          o(
                            "WAWebBackendEventBus",
                          ).BackendEventBus.triggerUpdateCrosspostAutoShareSettings(
                            { shareToFB: u, shareToIG: c },
                          );
                        }),
                      ));
                }
                return (
                  f.push(
                    d(_.statusList).then(function () {
                      return g(_);
                    }),
                  ),
                  await Promise.all(f),
                  [
                    {
                      actionState: o("WAWebSyncdConst").SyncActionState.Success,
                    },
                  ]
                );
              } catch (e) {
                return (
                  o("WALogger").ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[syncd] status privacy IDB write failed ",
                        "",
                      ])),
                    e,
                  ),
                  n.map(function () {
                    return {
                      actionState: o("WAWebSyncdConst").SyncActionState.Failed,
                    };
                  })
                );
              }
            return [
              { actionState: o("WAWebSyncdConst").SyncActionState.Unsupported },
            ];
          }),
          (a.getStatusPrivacySettingMutation = function (t) {
            var e = t.customLists,
              n = t.list,
              r = t.setting,
              a = t.shareToFB,
              i = t.shareToIG,
              l = t.timestamp,
              s;
            switch (r) {
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .Contact:
                s = o("WAWebProtobufSyncAction.pb")
                  .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                  .CONTACTS;
                break;
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .AllowList:
                s = o("WAWebProtobufSyncAction.pb")
                  .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                  .ALLOW_LIST;
                break;
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .DenyList:
                s = o("WAWebProtobufSyncAction.pb")
                  .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                  .DENY_LIST;
                break;
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .CustomList:
                s = o("WAWebProtobufSyncAction.pb")
                  .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                  .CUSTOM_LIST;
                break;
            }
            return o("WAWebSyncdActionUtils").buildPendingMutation({
              collection: this.collectionName,
              indexArgs: [],
              operation: o("WAWebProtobufsServerSync.pb")
                .SyncdMutation$SyncdOperation.SET,
              version: this.getVersion(),
              timestamp: l,
              action: this.getAction(),
              value: {
                statusPrivacy: babelHelpers.extends(
                  { mode: s, userJid: n },
                  o(
                    "WAWebCrosspostingBackendGatingUtils",
                  ).crosspostSettingsSyncSenderEnabled()
                    ? { shareToFb: a, shareToIg: i }
                    : {},
                  { customLists: (e != null ? e : []).map(y), modes: [] },
                ),
              },
            });
          }),
          n
        );
      })(o("WAWebSyncdAction").AccountSyncdActionBase);
    async function d(e) {
      try {
        await o("WAWebUserPrefsStatus").writeStatusPrivacyConfig(e);
      } catch (e) {
        throw (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[syncd] status privacy: could not store the synced audience",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("syncd-status-privacy-audience-write-failed"),
          e
        );
      }
      o("WAWebUserPrefsStatus").applyCommittedStatusPrivacyConfig(e);
    }
    function m(e) {
      var t = e.customLists,
        n = e.userJid,
        a =
          t.length > 0
            ? t
                .filter(function (e) {
                  return e.isSelected === !0;
                })
                .flatMap(function (e) {
                  return e.userJid;
                })
            : n;
      return Array.from(new Set(a))
        .filter(function (e) {
          return r("WAWebWid").isWid(e);
        })
        .map(o("WAWebWidFactory").createWid)
        .filter(function (e) {
          return e.isUser();
        });
    }
    function p(e, t, n) {
      var r = _(e, n),
        a = f(e, r, t),
        i = n.length > 0 ? n : null;
      return {
        setting: r,
        allowList:
          r === o("WAWebUserPrefsStatusType").StatusPrivacySettingType.AllowList
            ? a
            : [],
        denyList:
          r === o("WAWebUserPrefsStatusType").StatusPrivacySettingType.DenyList
            ? a
            : [],
        customLists: i,
        statusList: {
          setting: r,
          list: a,
          customLists: i != null ? i : void 0,
        },
      };
    }
    function _(e, t) {
      return e ===
        o("WAWebProtobufSyncAction.pb")
          .SyncActionValue$StatusPrivacyAction$StatusDistributionMode.CONTACTS
        ? o("WAWebUserPrefsStatusType").StatusPrivacySettingType.Contact
        : e ===
            o("WAWebProtobufSyncAction.pb")
              .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
              .ALLOW_LIST
          ? o("WAWebUserPrefsStatusType").StatusPrivacySettingType.AllowList
          : e ===
              o("WAWebProtobufSyncAction.pb")
                .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                .DENY_LIST
            ? o("WAWebUserPrefsStatusType").StatusPrivacySettingType.DenyList
            : e ===
                  o("WAWebProtobufSyncAction.pb")
                    .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                    .CLOSE_FRIENDS ||
                e ===
                  o("WAWebProtobufSyncAction.pb")
                    .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                    .CUSTOM_LIST
              ? t.length > 0 &&
                o(
                  "WAWebStatusGatingUtils",
                ).isStatusCloseFriendsPosterSideEnabled()
                ? o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                    .CustomList
                : o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                    .AllowList
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function f(e, t, n) {
      return t ===
        o("WAWebUserPrefsStatusType").StatusPrivacySettingType.Contact ||
        t === o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList
        ? []
        : e ===
              o("WAWebProtobufSyncAction.pb")
                .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                .CLOSE_FRIENDS ||
            e ===
              o("WAWebProtobufSyncAction.pb")
                .SyncActionValue$StatusPrivacyAction$StatusDistributionMode
                .CUSTOM_LIST
          ? m(n)
          : n.userJid.map(o("WAWebWidFactory").createWid).filter(function (e) {
              return e.isUser();
            });
    }
    function g(e) {
      var t = e.allowList,
        n = e.customLists,
        r = e.denyList,
        a = e.setting;
      o(
        "WAWebBackendEventBus",
      ).BackendEventBus.triggerUpdateStatusPrivacySettings(
        babelHelpers.extends(
          { setting: a, allowList: t, denyList: r },
          n != null ? { customLists: n } : {},
        ),
      );
    }
    function h(e) {
      var t = e.emoji,
        n = e.isSelected,
        a = e.listId,
        i = e.name,
        l = e.userJid;
      return a == null || a === ""
        ? null
        : {
            listId: a,
            name: i,
            emoji: t,
            isSelected: n === !0,
            members: r("compactMap")(l, function (e) {
              return o("WAWebWidFactory").isWidlike(e)
                ? o("WAWebWidFactory").createWid(e)
                : null;
            }),
          };
    }
    function y(e) {
      var t = e.emoji,
        n = e.isSelected,
        r = e.listId,
        o = e.members,
        a = e.name;
      return {
        listId: r,
        name: a != null ? a : void 0,
        emoji: t != null ? t : void 0,
        isSelected: n,
        userJid: o.map(function (e) {
          return e.toString({ legacy: !0 });
        }),
      };
    }
    var C = new c();
    l.default = C;
  },
  98,
);
