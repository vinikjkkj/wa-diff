__d(
  "WAWebArchiveSettingSync",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebAndroidUnsupportedActionsSync",
    "WAWebApiActiveMessageRanges",
    "WAWebBackendApi",
    "WAWebMessageRangeUtils",
    "WAWebModelStorageUtils",
    "WAWebNewsletterArchiveUtils",
    "WAWebProtobufSyncAction.pb",
    "WAWebSchemaActiveMessageRanges",
    "WAWebSchemaChat",
    "WAWebSyncdAction",
    "WAWebSyncdConst",
    "WAWebSyncdDb",
    "WAWebSyncdGetChat",
    "WAWebSyncdIndexUtils",
    "WAWebUserPrefsMultiDevice",
    "WAWebWidFactory",
    "decodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = [
        o("WAWebSyncdConst").SyncActionState.Success,
        o("WAWebSyncdConst").SyncActionState.Orphan,
      ],
      _ = n("$InternalEnum").Mirrored([
        "AllChats",
        "ChatsExceptChannels",
        "Channels",
      ]),
      f = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.collectionName = o("WAWebSyncdConst").CollectionName.RegularLow),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getVersion = function () {
            return 4;
          }),
          (a.getAction = function () {
            return o("WAWebSyncdConst").Actions.UnarchiveChatsSetting;
          }),
          (a.decodeValue = function (n) {
            if (n.binarySyncData) {
              var t = o("decodeProtobuf").decodeProtobuf(
                o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
                n.binarySyncData,
              );
              if (t.value) return t.value;
            } else {
              if (!n.binarySyncAction)
                throw (
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "binarySyncAction should not be null",
                        ])),
                    )
                    .tags("syncd")
                    .sendLogs("syncd binarySyncAction should not be null"),
                  r("err")("binarySyncAction should not be null")
                );
              return o("decodeProtobuf").decodeProtobuf(
                o("WAWebProtobufSyncAction.pb").SyncActionValueSpec,
                n.binarySyncAction,
              );
            }
          }),
          (a.applyMutations = async function (t, n) {
            var e = this;
            r(
              "WAWebAndroidUnsupportedActionsSync",
            ).updatePrimaryAllowsAllMutationsFlag("other mutation");
            var a = n.setMutationsPendingToPersist;
            if (t.length > 0) {
              var i = t[t.length - 1];
              try {
                var l = [];
                if (i.operation === "set") {
                  var m = i.value,
                    p = m.unarchiveChatsSetting;
                  if ((p == null ? void 0 : p.unarchiveChats) == null)
                    return (
                      o("WALogger").WARN(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "archive setting sync: malformed mutation",
                          ])),
                      ),
                      [
                        o("WAWebSyncdIndexUtils").malformedActionValue(
                          this.collectionName,
                        ),
                      ]
                    );
                  var _ = p.unarchiveChannels,
                    f = p.unarchiveChats,
                    g = await o(
                      "WAWebUserPrefsMultiDevice",
                    ).getArchiveV2EnabledSetting();
                  (g ||
                    (await o(
                      "WAWebUserPrefsMultiDevice",
                    ).setArchiveV2EnabledSetting(!0),
                    o("WAWebBackendApi").frontendFireAndForget(
                      "applyAppSetting",
                      { field: "archive", value: { enabled: !0 } },
                    )),
                    await o(
                      "WAWebUserPrefsMultiDevice",
                    ).setUnarchiveChatsSetting(f));
                  var h = o(
                    "WAWebUserPrefsMultiDevice",
                  ).getUnarchiveChannelsSetting();
                  return (
                    _ != null &&
                      (await o(
                        "WAWebUserPrefsMultiDevice",
                      ).setUnarchiveChannelsSetting(_)),
                    o("WAWebBackendApi").frontendFireAndForget(
                      "applyAppSetting",
                      {
                        field: "archive",
                        value: {
                          classic: f,
                          unarchiveChannels: _ != null ? _ : h,
                        },
                      },
                    ),
                    await o("WAWebModelStorageUtils")
                      .getStorage()
                      .lock(
                        [
                          "message",
                          "chat",
                          "sync-actions",
                          "active-message-ranges",
                        ],
                        async function () {
                          ((l = await e.$ArchiveSettingSync$p_1({
                            unarchiveChats: f,
                            unarchiveChannels: _,
                            lastKnownUnarchiveChannels: h,
                            setMutationsPendingToPersist: a,
                          })),
                            o("WALogger").LOG(
                              u ||
                                (u = babelHelpers.taggedTemplateLiteralLoose([
                                  "applyMutations: update chat table",
                                ])),
                            ),
                            await o("WAWebSchemaChat")
                              .getChatTable()
                              .bulkCreateOrMerge(l));
                        },
                        "applyArchiveSettingMutations",
                      ),
                    l.forEach(function (e) {
                      if (e.id != null) {
                        var t = o("WAWebWidFactory").createWid(e.id);
                        o("WAWebBackendApi").frontendFireAndForget(
                          "chatCollectionUpdate",
                          { updates: [{ id: t, archive: e.archive === !0 }] },
                        );
                      }
                    }),
                    [
                      {
                        actionState:
                          o("WAWebSyncdConst").SyncActionState.Success,
                      },
                    ]
                  );
                }
                return (
                  o("WALogger").WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "archive setting sync: operation not supported",
                      ])),
                  ),
                  [
                    {
                      actionState:
                        o("WAWebSyncdConst").SyncActionState.Unsupported,
                    },
                  ]
                );
              } catch (e) {
                return [
                  { actionState: o("WAWebSyncdConst").SyncActionState.Failed },
                ];
              }
            }
            return (
              o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "archive setting sync: no mutations",
                  ])),
              ),
              [{ actionState: o("WAWebSyncdConst").SyncActionState.Failed }]
            );
          }),
          (a.$ArchiveSettingSync$p_1 = async function (t) {
            var e,
              n = t.lastKnownUnarchiveChannels,
              r = t.setMutationsPendingToPersist,
              o = t.unarchiveChannels,
              a = t.unarchiveChats,
              i = (e = o != null ? o : n) != null ? e : a;
            if (i === a) return this.updateSideEffectOnChats(a, r);
            var l = await this.updateSideEffectOnChats(
                a,
                r,
                _.ChatsExceptChannels,
              ),
              s = await this.updateSideEffectOnChats(i, r, _.Channels);
            return [].concat(l, s);
          }),
          (a.$ArchiveSettingSync$p_2 = async function (t, n) {
            var e = this,
              r = [],
              a = self.performance.now(),
              i = await o("WAWebSchemaChat").getChatTable().all(),
              l = i
                .filter(function (e) {
                  if (!e.archive) return !1;
                  var t = o("WAWebWidFactory").createWid(e.id);
                  return (
                    g(t, n) &&
                    !o(
                      "WAWebNewsletterArchiveUtils",
                    ).shouldKeepChannelArchivedUntilMigration(t)
                  );
                })
                .map(function (e) {
                  return e.id;
                }),
              s = await Promise.all(
                l.map(function (e) {
                  return o(
                    "WAWebApiActiveMessageRanges",
                  ).getActiveMessageRanges(e);
                }),
              ),
              u = s
                .flat()
                .filter(function (e) {
                  return (
                    e.action ===
                    o("WAWebSchemaActiveMessageRanges").ActiveRangeAction
                      .Archive
                  );
                })
                .map(function (e) {
                  return e.chatId;
                }),
              c = l.filter(function (e) {
                return !u.includes(e);
              }),
              d = await Promise.all(
                c.map(function (e) {
                  var n = o("WAWebWidFactory").createWid(e),
                    r = JSON.stringify([
                      o("WAWebSyncdConst").Actions.Archive,
                      n.toString({ legacy: !0 }),
                    ]),
                    a = t.find(function (e) {
                      return e.index === r;
                    });
                  return a
                    ? Promise.resolve(a)
                    : o("WAWebSyncdDb").getSyncAction(r);
                }),
              ),
              _ = d
                .filter(function (t) {
                  var n;
                  if (!t) return !1;
                  var r =
                    (n = e.decodeValue(t)) == null
                      ? void 0
                      : n.archiveChatAction;
                  return (
                    p.includes(t.actionState) &&
                    (r == null ? void 0 : r.archived) === !0 &&
                    r.messageRange
                  );
                })
                .map(function (t) {
                  var n,
                    r =
                      t &&
                      ((n = e.decodeValue(t)) == null
                        ? void 0
                        : n.archiveChatAction),
                    o = t ? JSON.parse(t.index)[1] : "";
                  return [o, r == null ? void 0 : r.messageRange];
                }),
              f = new Map(_),
              h = Array.from(f.keys()),
              y = await Promise.all(
                h.map(function (e) {
                  return o("WAWebMessageRangeUtils").constructMessageRange(
                    o("WAWebWidFactory").createWid(e),
                    { forOutgoingMutation: !1 },
                  );
                }),
              );
            h.forEach(function (e, t) {
              var n = y[t],
                a = f.get(e);
              if (a) {
                var i = o("WAWebMessageRangeUtils").compareMessageRanges(n, a);
                if (
                  i ===
                    o("WAWebMessageRangeUtils").MessageRangeEncloseType
                      .RangeAEnclosesRangeB ||
                  i ===
                    o("WAWebMessageRangeUtils").MessageRangeEncloseType
                      .RangesNotEnclosing
                ) {
                  var l = o("WAWebWidFactory").createWid(e);
                  r.push({ id: l.toString({ legacy: !1 }), archive: !1 });
                } else
                  o("WALogger")
                    .WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "Archive_Setting_Sync: Unsupported rangeEnclosedType ",
                          "",
                        ])),
                      i,
                    )
                    .sendLogs(
                      "ArchiveSettingSync setting true rangeEnclosedType unsupported",
                    );
              }
            });
            var C = self.performance.now();
            return (r.length > 0, r);
          }),
          (a.$ArchiveSettingSync$p_3 = async function (t, n) {
            var e = this,
              r = [],
              a = await o("WAWebSyncdDb").getSyncActionsRows(
                ["action"],
                [o("WAWebSyncdConst").Actions.Archive],
              ),
              i = t.filter(function (e) {
                return e.action === o("WAWebSyncdConst").Actions.Archive;
              }),
              l = i.map(function (e) {
                return e.index;
              }),
              s = a.filter(function (e) {
                return !l.includes(e.index);
              }),
              u = [].concat(s, i),
              c = u.filter(function (t) {
                if (
                  t.actionState === o("WAWebSyncdConst").SyncActionState.Success
                ) {
                  var n,
                    r = e.decodeValue(t);
                  return (
                    (r == null || (n = r.archiveChatAction) == null
                      ? void 0
                      : n.archived) === !0
                  );
                }
                return !1;
              }),
              d = c
                .map(function (e) {
                  var t = JSON.parse(e.index)[1];
                  return o("WAWebWidFactory").createWid(t);
                })
                .filter(function (e) {
                  return g(e, n);
                }),
              m = d.map(async function (e) {
                var t =
                  await o("WAWebSyncdGetChat").resolveChatForMutationIndex(e);
                if (t.success) return o("WAWebWidFactory").createWid(t.chat.id);
              }),
              p = await Promise.all(m);
            return (
              p.filter(Boolean).forEach(function (e) {
                r.push({ id: e.toString({ legacy: !1 }), archive: !0 });
              }),
              r.length > 0,
              r
            );
          }),
          (a.updateSideEffectOnChats = function (t, n, r) {
            return (
              r === void 0 && (r = _.AllChats),
              t
                ? this.$ArchiveSettingSync$p_2(n, r)
                : this.$ArchiveSettingSync$p_3(n, r)
            );
          }),
          n
        );
      })(o("WAWebSyncdAction").AccountSyncdActionBase);
    function g(e, t) {
      return t === _.AllChats
        ? !0
        : t === _.ChatsExceptChannels
          ? !e.isNewsletter()
          : t === _.Channels
            ? e.isNewsletter() &&
              !o(
                "WAWebNewsletterArchiveUtils",
              ).shouldKeepChannelArchivedUntilMigration(e)
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    var h = new f();
    l.default = h;
  },
  98,
);
