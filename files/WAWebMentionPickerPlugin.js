__d(
  "WAWebMentionPickerPlugin",
  [
    "fbt",
    "Lexical",
    "LexicalComposerContext",
    "WALogger",
    "WAWebABProps",
    "WAWebBotDisclaimerManager",
    "WAWebBotGroupGatingUtils",
    "WAWebBotInvokeUpsellRow.react",
    "WAWebBotLogging",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebBotUtils",
    "WAWebCommunityAnnouncementGroupUtils",
    "WAWebComposeBoxActions",
    "WAWebFbtCommon",
    "WAWebFrontendChatGetters",
    "WAWebGetMaybeChatById",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebLexicalTypeAheadList.react",
    "WAWebLexicalUtils",
    "WAWebLimitSharingUIUtils",
    "WAWebMentionNode",
    "WAWebMentionPickerActionLoggingUtils",
    "WAWebMentionSuggestionsUtils",
    "WAWebMentionsPluginResult.react",
    "WAWebMentionsPluginUtil",
    "WAWebNonJidMentionNode",
    "WAWebNoop",
    "WAWebPushnameConstants",
    "WAWebRichTextInputConst",
    "WAWebSchemaGroupMetadata",
    "WAWebTextStatusGatingUtils",
    "WAWebWamEnumBotEntryPointType",
    "WAWebWamEnumMentionType",
    "WDSMargins.stylex",
    "countWhere",
    "cr:19180",
    "react",
    "stylex",
    "useWAWebChatValues",
    "useWAWebLexicalTypeAhead",
    "useWAWebMentionOwnMuseAgentOffer",
    "useWAWebOrgMentionNames",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _ = p || (p = o("react")),
      f = p,
      g = f.useMemo,
      h = f.useState,
      y = {
        marginInline1: {
          marginInlineStart: "xm2jcoa",
          marginInlineEnd: "x1mpyi22",
          marginLeft: null,
          marginRight: null,
          $$css: !0,
        },
      },
      C = 42,
      b = 52,
      v = 60,
      S = 9,
      R = o("WAWebPushnameConstants").MAX_PUSHNAME_LENGTH * 2,
      L = {
        separator: {
          borderInlineEndStyle: "x18oe1m7",
          borderBottomStyle: "x1sy0etr",
          borderInlineStartStyle: "xstzfhl",
          borderTopStyle: "x13fuv20",
          borderTopWidth: "x178xt8z",
          borderTopColor: "xx42vgk",
          $$css: !0,
        },
      },
      E = 15,
      k = 5;
    function I(e) {
      return !(
        e == null ||
        o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e) ===
          o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
      );
    }
    function T(e) {
      return o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e) ===
        o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP &&
        e != null &&
        e.participants.iAmAdmin()
        ? !0
        : o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e) ===
            o("WAWebGroupType").GroupType.LINKED_SUBGROUP ||
            o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e) ===
              o("WAWebGroupType").GroupType.LINKED_GENERAL_GROUP;
    }
    function D(t) {
      var a,
        i = t.chatId,
        l = t.elevatedPushNamesEnabled,
        p = t.source,
        f = o("LexicalComposerContext").useLexicalComposerContext(),
        D = f[0],
        $ =
          (a = o("useWAWebChatValues").useOptionalChatValues(i, [
            o("WAWebFrontendChatGetters").getGroupMetadata,
            o("WAWebFrontendChatGetters").getAcp2Setting,
            o("WAWebFrontendChatGetters").getLimitSharing,
          ])) != null
            ? a
            : [null, null, null],
        w = $[0],
        A = $[1],
        F = $[2],
        O = h(!1),
        B = O[0],
        W = O[1],
        q = I(w),
        U = T(w),
        V = o("useWAWebLexicalTypeAhead").useTypeAhead(
          D,
          o("WAWebRichTextInputConst").AT_SYMBOL,
          { enabled: q || U, maxQueryLength: R, boundary: !0 },
        ),
        H = V.leadOffset,
        G = V.omitQuery,
        z = V.query,
        j = V.replaceQuery,
        K = r("useWAWebOrgMentionNames")(w, z != null && q),
        Q = function (t) {
          j(
            function () {
              return new (o("Lexical").TextNode)(
                o("WAWebMentionSuggestionsUtils").formatMention(t),
              );
            },
            { trailingSpace: !0 },
          );
        },
        X = async function () {
          var t = o("WAWebGetMaybeChatById").getMaybeChatById(i);
          if (t == null) {
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[mention-picker] mention all skipped, chat left the collection",
                ])),
            );
            return;
          }
          (p !== "forward-append-message" &&
            o("WAWebComposeBoxActions").ComposeBoxActions.setNonJidMentions(
              t,
              1,
            ),
            j(
              function () {
                return new (o("WAWebNonJidMentionNode").NonJidMentionNode)({
                  text: "@all",
                });
              },
              { trailingSpace: !0 },
            ),
            o("WAWebMentionPickerActionLoggingUtils").logMentionPickerAction(
              t,
              o("WAWebWamEnumMentionType").MENTION_TYPE.EVERYONE,
            ));
        },
        Y = function (t) {
          return (
            t.type === "group" ||
            t.type === "contact" ||
            t.type === "mention_all"
          );
        },
        J = function (t) {
          if (t.type === "mention_all") {
            X();
            return;
          }
          if (t.type === "contact" || t.type === "group") {
            var e = o("WAWebGetMaybeChatById").getMaybeChatById(i);
            if (e == null) {
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[mention-picker] insert mention skipped, chat left the collection",
                  ])),
              );
              return;
            }
            if (
              o(
                "WAWebLimitSharingUIUtils",
              ).isLimitSharingReceiverEnabledForUsers(e, [t.id])
            )
              o("WAWebLimitSharingUIUtils").showLimitSharingInvokeBlockedPopup(
                e,
              );
            else {
              Q(t.id);
              var n =
                t.type === "contact"
                  ? o("WAWebWamEnumMentionType").MENTION_TYPE.REGULAR_USER
                  : o("WAWebWamEnumMentionType").MENTION_TYPE.GROUP;
              o("WAWebMentionPickerActionLoggingUtils").logMentionPickerAction(
                e,
                n,
              );
            }
          }
        },
        Z = function (t) {
          if (
            !(
              t.type === "contact" &&
              o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(t.id)
            ) &&
            Y(t)
          ) {
            if (t.type === "mention_all") {
              J(t);
              return;
            }
            if (t.type !== "contact" && t.type !== "group") return;
            var e = t;
            if (P(e.id)) {
              var a,
                l = o("WAWebGetMaybeChatById").getMaybeChatById(i);
              if (l == null) {
                o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[mention-picker] meta ai notice skipped, chat left the collection",
                    ])),
                );
                return;
              }
              var s = (a = n("cr:19180")) != null ? a : {},
                u = s.logWindowsMetaAiStage;
              o("WAWebBotDisclaimerManager")
                .enterBotTosFlow({
                  noticeId: String(
                    o("WAWebBotTosIds").getApplicableBotNoticeId(
                      o("WAWebBotLogging").BotEntryPointType.Invoke,
                    ),
                  ),
                  botEntryPoint: o("WAWebBotLogging").BotEntryPointType.Invoke,
                  chat: l,
                  wamEntryPoint:
                    w != null
                      ? o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
                          .INVOKE_META_AI_GROUP
                      : o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
                          .INVOKE_META_AI_1ON1,
                  onStage: function (t) {
                    o("WAWebBotUtils").isMetaAiBot(l.id) && (u == null || u(t));
                  },
                })
                .then(function () {
                  J(e);
                })
                .catch(r("WAWebNoop"));
            } else J(e);
          }
        },
        ee = function () {
          G();
        },
        te = function (t, n) {
          switch (t.type) {
            case "contact": {
              var e = t,
                a = o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e.id),
                u = o(
                  "WAWebLimitSharingUIUtils",
                ).isLimitSharingReceiverEnabledForUsersFor(
                  { acp2Setting: A, chatId: i, limitSharing: F },
                  [e.id],
                ),
                c = a || u;
              return P(e.id) &&
                !o("WAWebBotTos").hasSeenMasterBotTos() &&
                !o("WAWebBotTos").hasSeenInvokeTos() &&
                !c
                ? _.jsx(r("WAWebBotInvokeUpsellRow.react"), { selected: n })
                : _.jsx(
                    o("WAWebMentionsPluginResult.react").UserResult,
                    {
                      chatId: i,
                      contact: e.contact,
                      term: e.query,
                      theme: null,
                      selected: n,
                      disabled: c,
                      disabledCTA: N(a, u),
                      elevatedPushNamesEnabled: l,
                    },
                    e.contact.id.toString(),
                  );
            }
            case "group": {
              var p = t;
              return _.jsx(
                o("WAWebMentionsPluginResult.react").GroupResult,
                {
                  groupMetadata: p.groupMetadata,
                  term: p.query,
                  theme: null,
                  selected: n,
                },
                p.groupMetadata.id.toString(),
              );
            }
            case "mention_all":
              return _.jsx(
                o("WAWebMentionsPluginResult.react").MentionAllResult,
                { selected: n },
              );
            case "non_participant_contact": {
              var f = t;
              return _.jsx(
                o("WAWebMentionsPluginResult.react").NonParticipantUserResult,
                {
                  contact: f.contact,
                  chatId: i,
                  confirmBeforeAdd: f.confirmBeforeAdd,
                  onAddRequested: f.onAddRequested,
                  term: f.query,
                  theme: null,
                  selected: n,
                  elevatedPushNamesEnabled: l,
                  onAddConfirmed: function (t) {
                    (W(!1), Q(t.id));
                    var e = o("WAWebGetMaybeChatById").getMaybeChatById(i);
                    if (e == null) {
                      o("WALogger").WARN(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
                            "[mention-picker] non-group mention logging skipped, chat left the collection",
                          ])),
                      );
                      return;
                    }
                    o(
                      "WAWebMentionPickerActionLoggingUtils",
                    ).logMentionPickerAction(
                      e,
                      o("WAWebWamEnumMentionType").MENTION_TYPE.NON_GROUP_USER,
                      !0,
                    );
                  },
                  onAddCancelled: function () {
                    (W(!1), D.focus());
                  },
                  onAddDialogShown: function () {
                    W(!0);
                  },
                },
                f.contact.id.toString(),
              );
            }
            case "contact_header":
              return _.jsx("div", {
                className:
                  "x1v5yvga x1f6kntn x1yc453h xo1l8bm x5kalc8 x78zum5 x6s0dn4 xvmahel x1onr9mi",
                children: s._(/*BTDS*/ ""),
              });
            case "group_header":
              return _.jsx("div", {
                className:
                  "x1v5yvga x1f6kntn x1yc453h xo1l8bm x5kalc8 x78zum5 x6s0dn4 xvmahel x1onr9mi",
                children: s._(/*BTDS*/ ""),
              });
            case "non_participant_separator":
              return _.jsx(
                "hr",
                babelHelpers.extends(
                  {},
                  (m || (m = r("stylex"))).props([
                    L.separator,
                    o("WDSMargins.stylex").wdsMargins.marginVer4,
                    y.marginInline1,
                  ]),
                ),
              );
          }
        },
        ne = g(
          function () {
            var e = o(
              "WAWebTextStatusGatingUtils",
            ).receiveTextStatusForNewSurfacesEnabled()
              ? v
              : b;
            if (z == null || w == null) return null;
            var t = D.getEditorState().read(function () {
              var e = o("WAWebLexicalUtils").$getRangeSelection();
              if (!e) return !1;
              var t = e.anchor.getNode();
              return t instanceof o("WAWebMentionNode").MentionNode;
            });
            if (t) return null;
            var n = [],
              r = q && U;
            (w == null ? void 0 : w.id) != null &&
              M({ groupMetadata: w, query: z, source: p }) &&
              n.push({
                type: "mention_all",
                selectable: !0,
                index: n.length,
                itemKey: "mention-all",
                height: e,
                contentKey: z,
                id: w.id,
                query: z,
              });
            var a = [];
            q &&
              ((a = o("WAWebMentionsPluginUtil").getUserResults(z, w, K)),
              p === "forward-append-message" &&
                (a = a.filter(function (e) {
                  return !e.id.isBot();
                })));
            var i = [];
            U &&
              w != null &&
              (i = o("WAWebMentionsPluginUtil").getSubgroupResults(z, w));
            var l = Math.min(i.length, k),
              s = r && l !== 0 ? 1 : 0,
              u = E - n.length - l - s,
              c = r && a.length !== 0 && u > 1 ? 1 : 0,
              d = Math.max(0, u - c),
              m = a.slice(0, d);
            if (m.length !== 0) {
              c !== 0 &&
                n.push({
                  index: n.length,
                  itemKey: "section-contacts",
                  type: "contact_header",
                  selectable: !1,
                  height: C,
                });
              var _ = n.length;
              n.push.apply(
                n,
                m.map(function (t, n) {
                  return {
                    type: "contact",
                    selectable: !0,
                    contact: t,
                    id: t.id,
                    height: e,
                    itemKey: t.id.toString(),
                    contentKey: z,
                    index: _ + n,
                    query: z,
                  };
                }),
              );
            }
            var f = Math.max(0, E - n.length - s),
              g = i.slice(0, f);
            if (g.length !== 0) {
              s !== 0 &&
                n.push({
                  index: n.length,
                  itemKey: "section-groups",
                  type: "group_header",
                  selectable: !1,
                  height: C,
                });
              var h = n.length;
              n.push.apply(
                n,
                g.map(function (t, n) {
                  return {
                    type: "group",
                    selectable: !0,
                    groupMetadata: t,
                    id: t.id,
                    height: e,
                    itemKey: t.id.toString(),
                    contentKey: z,
                    index: h + n,
                    query: z,
                  };
                }),
              );
            }
            return n.length ? n : null;
          },
          [z, w, D, K, q, U, p],
        ),
        re = g(
          function () {
            if (
              !o("WAWebABProps").getABPropConfigValue(
                "enhanced_mention_suggestions_non_group_members_enabled",
              ) ||
              w == null ||
              p !== "chat-composer" ||
              o("WAWebGroupMetadataGetters").getGroupType(w) ===
                o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP ||
              !w.participants.canAdd()
            )
              return !1;
            var e = w.parentGroup;
            if (e != null && !w.participants.iAmAdmin()) {
              var t = r("WAWebGroupMetadataCollection").get(e),
                n = o(
                  "WAWebCommunityAnnouncementGroupUtils",
                ).getCommunityAnnouncementGroup(t);
              if (
                n != null &&
                n.memberAddMode !==
                  o("WAWebSchemaGroupMetadata").MemberAddMode.ALL_MEMBER_ADD
              )
                return !1;
            }
            return !0;
          },
          [w, p],
        ),
        oe = x(i, z, re, ne),
        ae = oe[0],
        ie = oe[1],
        le = g(
          function () {
            if (z == null || !re) return !1;
            var e = r("countWhere")(ne != null ? ne : [], function (e) {
              return e.selectable;
            });
            if (e > 0) return !1;
            var t = o("WAWebABProps").getABPropConfigValue(
              "enhanced_mention_limit",
            );
            if (t <= 0) return !1;
            var n = o("WAWebABProps").getABPropConfigValue(
              "enhanced_mention_suggestions_min_mention_char_count",
            );
            return !(n > 0 && z.length < n);
          },
          [z, re, ne],
        ),
        se = g(
          function () {
            return !le || w == null
              ? null
              : o("WAWebMentionsPluginUtil").getNonParticipantCandidates(w);
          },
          [le, w],
        ),
        ue = g(
          function () {
            if (z == null || se == null) return null;
            var e = o("WAWebABProps").getABPropConfigValue(
              "enhanced_mention_limit",
            );
            if (e <= 0) return null;
            var t = o("WAWebMentionsPluginUtil").filterContactsByQuery(z, se);
            if (t.length === 0) return null;
            var n = o(
                "WAWebTextStatusGatingUtils",
              ).receiveTextStatusForNewSurfacesEnabled()
                ? v
                : b,
              r = [];
            r.push({
              index: 0,
              itemKey: "section-non-participants-separator",
              type: "non_participant_separator",
              selectable: !1,
              height: S,
            });
            var a = t.slice(0, e).map(function (e, t) {
              return {
                type: "non_participant_contact",
                selectable: !0,
                contact: e,
                id: e.id,
                height: n,
                itemKey: "non-participant-" + e.id.toString(),
                contentKey: z,
                index: t + 1,
                query: z,
              };
            });
            return (r.push.apply(r, a), r);
          },
          [z, se],
        ),
        ce = g(
          function () {
            var e = [];
            if (
              (ne != null && e.push.apply(e, ne),
              e.push.apply(e, ae),
              ue != null)
            ) {
              var t = ue.filter(function (e) {
                return e.type !== "non_participant_separator";
              });
              e.push.apply(e, t);
            }
            return e.length > 0 ? e : null;
          },
          [ne, ae, ue],
        ),
        de = B
          ? []
          : (ce != null ? ce : []).map(function (e) {
              var t,
                n =
                  e.type === "contact_header" ||
                  e.type === "group_header" ||
                  e.type === "non_participant_separator" ||
                  (e.type === "contact" &&
                    o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e.id));
              return {
                renderFn: function (n) {
                  return te(e, n);
                },
                onSelect: function () {
                  return Z(e);
                },
                width: 360,
                height: (t = e.height) != null ? t : b,
                skipKeyboardNav: n,
                disabled: n,
              };
            }),
        me = de.findIndex(function (e) {
          return e.skipKeyboardNav === !1;
        });
      return _.jsxs(_.Fragment, {
        children: [
          ie,
          _.jsx(r("WAWebLexicalTypeAheadList.react"), {
            leadOffset: H,
            items: de,
            onCancel: ee,
            startingIndex: me,
          }),
        ],
      });
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e, t, n, o) {
      var a = r("useWAWebMentionOwnMuseAgentOffer")(e, t, n, o),
        i = a[0],
        l = a[1],
        s = g(
          function () {
            return $(e, t, i);
          },
          [e, t, i],
        );
      return [s, l];
    }
    function $(e, t, n) {
      return t == null ||
        n == null ||
        !n.chatId.equals(e) ||
        o("WAWebMentionsPluginUtil").filterContactsByQuery(t, [n.contact])
          .length === 0
        ? []
        : [
            {
              type: "non_participant_contact",
              selectable: !0,
              contact: n.contact,
              confirmBeforeAdd: n.confirmBeforeAdd,
              onAddRequested: n.onAddRequested,
              id: n.contact.id,
              height: o(
                "WAWebTextStatusGatingUtils",
              ).receiveTextStatusForNewSurfacesEnabled()
                ? v
                : b,
              itemKey: "non-participant-" + n.contact.id.toString(),
              contentKey: t,
              index: 0,
              query: t,
            },
          ];
    }
    function P(e) {
      return e.isBot()
        ? o("WAWebBotUtils").isMetaAiBot(e) ||
            !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        : !1;
    }
    function N(e, t) {
      return e
        ? _.jsx("div", { className: "xhslqc4", children: s._(/*BTDS*/ "") })
        : t
          ? _.jsx("div", {
              className: "xo1mcw5",
              children: r("WAWebFbtCommon")("Learn more"),
            })
          : null;
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e) {
      var t,
        n,
        r = e.groupMetadata,
        a = e.query,
        i = e.source;
      if (i === "message_edit" || !"all".startsWith(a)) return !1;
      var l = o("WAWebABProps").getABPropConfigValue(
          "admin_only_mention_everyone_group_size",
        ),
        s = (t = r.participants.iAmAdmin()) != null ? t : !1,
        u = (n = r.participants.length) != null ? n : 0;
      return u < l || s;
    }
    l.default = D;
  },
  226,
);
