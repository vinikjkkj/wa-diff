__d(
  "WAWebChannelsFolderChatPreferenceSync",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebModelStorageUtils",
    "WAWebProtobufSyncAction.pb",
    "WAWebProtobufsServerSync.pb",
    "WAWebSchemaChat",
    "WAWebSyncdAction",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdIndexUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 2,
      c = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.chatJidIndex = 1),
            (e.collectionName = o("WAWebSyncdConst").CollectionName.RegularLow),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.getVersion = function () {
            return 1;
          }),
          (r.getAction = function () {
            return o("WAWebSyncdConst").Actions.ChannelsFolderChatPreference;
          }),
          (r.applyMutations = async function (t) {
            for (var e = [], n = [], r = 0; r < t.length; r++) {
              var a = this.validateMutation(t[r]);
              a.kind === "done"
                ? e.push(a.result)
                : (e.push({
                    actionState: o("WAWebSyncdConst").SyncActionState.Success,
                  }),
                  n.push({
                    channelWid: a.channelWid,
                    resultIndex: r,
                    shownInAll: a.shownInAll,
                  }));
            }
            return (n.length > 0 && (await d(n, e)), e);
          }),
          (r.validateMutation = function (n) {
            var t = p(n.indexParts, this.chatJidIndex);
            if (t == null)
              return (
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "ChannelsFolderChatPreferenceSync: malformed index",
                    ])),
                ),
                { kind: "done", result: this.malformedActionIndex() }
              );
            if (n.operation === "remove")
              return {
                kind: "done",
                result: {
                  actionState: o("WAWebSyncdConst").SyncActionState.Success,
                },
              };
            if (
              !o("WAWebABProps").getABPropConfigValue(
                "channels_chats_list_folder_enabled",
                { suppressExposure: !0 },
              )
            )
              return {
                kind: "done",
                result: {
                  actionState: o("WAWebSyncdConst").SyncActionState.Unsupported,
                },
              };
            var r = m(n.value.channelsFolderChatPreferenceAction);
            return r.kind === "malformed"
              ? (o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "ChannelsFolderChatPreferenceSync: ",
                      "",
                    ])),
                  r.reason,
                ),
                {
                  kind: "done",
                  result: o("WAWebSyncdIndexUtils").malformedActionValue(
                    this.collectionName,
                  ),
                })
              : r.kind === "unsupported"
                ? {
                    kind: "done",
                    result: {
                      actionState:
                        o("WAWebSyncdConst").SyncActionState.Unsupported,
                    },
                  }
                : { kind: "apply", channelWid: t, shownInAll: r.shownInAll };
          }),
          (r.getPlacementMutation = async function (t, n, r) {
            return o("WAWebSyncdActionUtils").buildPendingMutation({
              collection: this.collectionName,
              indexArgs: [r.toJid()],
              value: {
                channelsFolderChatPreferenceAction: {
                  preference: n
                    ? o("WAWebProtobufSyncAction.pb")
                        .SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference
                        .CHANNELS_FOLDER_CHAT_PREFERENCE_ALL_CHATS
                    : o("WAWebProtobufSyncAction.pb")
                        .SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference
                        .CHANNELS_FOLDER_CHAT_PREFERENCE_FOLDER_ONLY,
                },
              },
              version: this.getVersion(),
              operation: o("WAWebProtobufsServerSync.pb")
                .SyncdMutation$SyncdOperation.SET,
              timestamp: t,
              action: this.getAction(),
            });
          }),
          n
        );
      })(o("WAWebSyncdAction").ChatSyncdActionBase);
    async function d(e, t) {
      var n = [];
      (await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["chat"],
          async function () {
            for (
              var r = o("WAWebSchemaChat").getChatTable(),
                a = await r.bulkGet(
                  e.map(function (e) {
                    return e.channelWid.toString();
                  }),
                  !1,
                ),
                i = [],
                l = 0;
              l < e.length;
              l++
            ) {
              var s = e[l],
                u = a[l];
              if (u == null) {
                s.shownInAll
                  ? (t[s.resultIndex] = {
                      actionState: o("WAWebSyncdConst").SyncActionState.Orphan,
                      orphanModel: {
                        modelId: s.channelWid.toString(),
                        modelType: o("WAWebSyncdConst").SyncModelType.Chat,
                      },
                    })
                  : n.push({
                      id: o("WAWebWidFactory").asNewsletterWidOrThrow(
                        s.channelWid,
                      ),
                      newsletterShowInAll: void 0,
                    });
                continue;
              }
              var c = s.shownInAll ? !0 : void 0;
              (i.push(r.merge(u.id, { newsletterShowInAll: c })),
                n.push({
                  id: o("WAWebWidFactory").asNewsletterWidOrThrow(
                    o("WAWebWidFactory").createWid(u.id),
                  ),
                  newsletterShowInAll: c,
                }));
            }
            await Promise.all(i);
          },
          "applyChannelsFolderChatPreference",
        ),
        n.length > 0 &&
          o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
            updates: n,
          }));
    }
    function m(e) {
      if (e == null)
        return {
          kind: "malformed",
          reason: "missing channelsFolderChatPreferenceAction",
        };
      var t = e.preference;
      return t == null
        ? { kind: "unsupported" }
        : t ===
            o("WAWebProtobufSyncAction.pb")
              .SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference
              .CHANNELS_FOLDER_CHAT_PREFERENCE_UNKNOWN
          ? { kind: "malformed", reason: "UNKNOWN preference value" }
          : t ===
              o("WAWebProtobufSyncAction.pb")
                .SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference
                .CHANNELS_FOLDER_CHAT_PREFERENCE_FOLDER_ONLY
            ? { kind: "ok", shownInAll: !1 }
            : t ===
                o("WAWebProtobufSyncAction.pb")
                  .SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference
                  .CHANNELS_FOLDER_CHAT_PREFERENCE_ALL_CHATS
              ? { kind: "ok", shownInAll: !0 }
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function p(e, t) {
      if (e.length !== u) return null;
      var n = e[t];
      if (!r("WAWebWid").isWid(n)) return null;
      var a = o("WAWebWidFactory").createWid(n);
      return a.isNewsletter() ? a : null;
    }
    var _ = new c(),
      f = _;
    l.default = f;
  },
  98,
);
