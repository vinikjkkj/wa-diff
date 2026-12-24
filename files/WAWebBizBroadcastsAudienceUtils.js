__d(
  "WAWebBizBroadcastsAudienceUtils",
  [
    "fbt",
    "WADeepEquals",
    "WAJids",
    "WALogger",
    "WAWebABProps",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastAudienceDuplicateCheck",
    "WAWebBizBroadcastAudienceFailureKind",
    "WAWebBizBroadcastCoreInboxListSendUtils",
    "WAWebBizBroadcastCreationState",
    "WAWebBizBroadcastProListUtils",
    "WAWebBizBroadcastRecipientLimitCommon",
    "WAWebBizBroadcastsAudienceSelectionStrings",
    "WAWebBizBroadcastsAudienceStrings",
    "WAWebBizBroadcastsCreationStrings",
    "WAWebBizBroadcastsRecipientUtils",
    "WAWebBroadcastListAction",
    "WAWebBroadcastMetadataCollection",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebFbtCommon",
    "WAWebLabelCollection",
    "WAWebSchemaLabel",
    "WAWebWidToJid",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = 100;
    function d() {
      var e = o("WAWebChatCollection").ChatCollection.filter(function (e) {
        var t;
        return (
          o("WAWebChatGetters").getIsBroadcast(e) &&
          !e.id.isStatus() &&
          !o("WAWebAudienceExpressionTypes").isRetiredInboxListAudience(
            (t = e.broadcastMetadata) == null ? void 0 : t.audienceExpression,
          )
        );
      });
      return e.map(function (e) {
        var t, n, r, a, i, l;
        return babelHelpers.extends(
          {
            audienceExpression:
              (t =
                (n = e.broadcastMetadata) == null
                  ? void 0
                  : n.audienceExpression) != null
                ? t
                : o("WAWebAudienceExpressionTypes").DEFAULT_AUDIENCE_EXPRESSION,
            broadcastJid: o("WAWebWidToJid").widToBroadcastJid(e.id),
          },
          ((r = e.broadcastMetadata) == null ? void 0 : r.customAudienceFbid) !=
            null
            ? { customAudienceFbid: e.broadcastMetadata.customAudienceFbid }
            : {},
          {
            lastBroadcastTimestamp: null,
            name:
              (a = o("WAWebChatGroupUtils").getBroadcastChatTitle(e)) != null
                ? a
                : "",
            recipientCount:
              (i =
                (l = e.broadcastMetadata) == null
                  ? void 0
                  : l.recipients.length) != null
                ? i
                : 0,
          },
        );
      });
    }
    function m(e) {
      var t = d();
      if (e == null) return t;
      var n = new Set(e);
      return t.filter(function (e) {
        return !n.has(e.broadcastJid);
      });
    }
    async function p(e, t) {
      var n = g(e);
      if (n == null) return null;
      var a = n.broadcastJid,
        i = n.limit,
        l = await t.readCoreInboxListLink(a, e);
      if (
        l == null ||
        l.savedRecipientLids.length <
          o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS ||
        l.savedRecipientLids.length > i ||
        !f()
      )
        return null;
      var s = await t.resolveInboxListRecipientLids(e),
        u = _(n, l, e, s);
      return u != null &&
        (await t.isCurrentCoreInboxListLink(a, e, l)) === !0 &&
        r("shallowEqual")(n, g(e))
        ? u
        : null;
    }
    function _(e, t, n, r) {
      var a = e.broadcastJid,
        i = e.limit;
      if (
        r == null ||
        r.length !== t.savedRecipientLids.length ||
        !f() ||
        !o(
          "WAWebBizBroadcastCoreInboxListSendUtils",
        ).canReuseCoreInboxListAudience(
          babelHelpers.extends({}, t, { currentEligibleLids: r, listId: n }),
        )
      )
        return null;
      var l = o(
        "WAWebBizBroadcastCoreInboxListSendUtils",
      ).planCoreInboxListRecipients(
        r.map(function (e) {
          return { lastChatTimestamp: null, lid: e };
        }),
        i,
      );
      return l != null && l.snapshot.recipientLids.length === r.length
        ? { broadcastJid: a, listId: n, snapshot: l.snapshot }
        : null;
    }
    function f() {
      return (
        o("WAWebBizBroadcastCreationState").getBizBroadcastCreationState() ===
          o("WAWebBizBroadcastCreationState").BizBroadcastCreationState.CORE &&
        o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_audience_picker_inbox_lists_enabled",
        )
      );
    }
    function g(e) {
      if (!/^[0-9]+$/.test(e) || !f()) return null;
      var t = o("WAWebLabelCollection").LabelCollection.get(e),
        n = o("WAWebBizBroadcastRecipientLimitCommon").getRecipientLimit();
      return t == null ||
        t.name == null ||
        t.name.trim() === "" ||
        t.isActive === !1 ||
        !h(t) ||
        !Number.isSafeInteger(n) ||
        n < o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS
        ? null
        : y(t, n);
    }
    function h(e) {
      return (
        e.type === o("WAWebSchemaLabel").ListType.CUSTOM ||
        (e.type === o("WAWebSchemaLabel").ListType.FAVORITES &&
          !o("WAWebLabelCollection").LabelCollection.some(function (t) {
            return (
              t !== e &&
              t.type === o("WAWebSchemaLabel").ListType.FAVORITES &&
              t.isActive !== !1
            );
          }))
      );
    }
    function y(e, t) {
      var n = e.type,
        a = null,
        i = 0;
      for (var l of r("WAWebBroadcastMetadataCollection").getModelsArray()) {
        var s = o("WAWebChatCollection").ChatCollection.get(l.id);
        if (!(s == null || !C(l, e.id))) {
          var u = o("WAJids").validateBroadcastJid(s.id.toString()),
            c = Number(s.id.user);
          if (
            s.broadcastMetadata !== l ||
            u == null ||
            !Number.isSafeInteger(c)
          )
            return null;
          c > i &&
            ((i = c),
            (a = {
              broadcastJid: u,
              chat: s,
              label: e,
              limit: t,
              listType: n,
              metadata: l,
            }));
        }
      }
      return a != null &&
        o("WADeepEquals").deepEqual(
          a.metadata.audienceExpression,
          o("WAWebAudienceExpressionTypes").createLabelPredicateExpression([
            e.id,
          ]),
        )
        ? a
        : null;
    }
    function C(e, t) {
      var n = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
        e.audienceExpression,
      );
      return (
        !o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(
          e.customAudienceFbid,
        ) &&
        e.id.isBroadcastList() &&
        Array.isArray(n) &&
        n.length === 1 &&
        n[0] === t
      );
    }
    function b(e) {
      var t = e.action,
        n = e.audienceListItem,
        a = e.onRefreshAudienceList,
        i = n.broadcastJid,
        l =
          t === "create"
            ? o(
                "WAWebBizBroadcastsCreationStrings",
              ).getAudienceCreatedToastLabel()
            : t === "import"
              ? o(
                  "WAWebBizBroadcastsCreationStrings",
                ).getAudienceImportedToastLabel()
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
      o("WDSToastImperativeHost").showWDSToast({
        action:
          a == null
            ? void 0
            : {
                label: r("WAWebFbtCommon")("Undo"),
                onPress: function () {
                  o("WAWebBroadcastListAction")
                    .deleteBroadcastListAction(i)
                    .then(function () {
                      return a();
                    });
                },
              },
        message: l,
      });
    }
    function v() {
      o("WDSToastImperativeHost").showWDSToast({
        message: o(
          "WAWebBizBroadcastsCreationStrings",
        ).getAudienceCreatedToastLabel(),
      });
    }
    function S(t, n, a, i) {
      o("WDSToastImperativeHost").showWDSToast({
        action: {
          label: r("WAWebFbtCommon")("Undo"),
          onPress: function () {
            o("WAWebBroadcastListAction")
              .editBroadcastListAction(t, a, n)
              .then(function () {
                return i();
              })
              .catch(function (t) {
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[broadcast:audience] Audience update undo failed: ",
                      "",
                    ])),
                  o(
                    "WAWebBizBroadcastAudienceFailureKind",
                  ).getAudienceFailureKindForLogging(t),
                );
              });
          },
        },
        message: o(
          "WAWebBizBroadcastsCreationStrings",
        ).getAudienceUpdatedToastLabel(),
      });
    }
    function R(e, t) {
      o("WDSToastImperativeHost").showWDSToast({
        action: { label: r("WAWebFbtCommon")("Undo"), onPress: t },
        message: o(
          "WAWebBizBroadcastsAudienceSelectionStrings",
        ).getEditErrorSuccessToastLabel(e),
      });
    }
    function L(e, t) {
      o("WDSToastImperativeHost").showWDSToast({
        action: { label: r("WAWebFbtCommon")("Undo"), onPress: t },
        message: o(
          "WAWebBizBroadcastsAudienceSelectionStrings",
        ).getDeleteAllErrorsSuccessToastLabel(e),
      });
    }
    function E(e, t) {
      o("WDSToastImperativeHost").showWDSToast({
        action: { label: r("WAWebFbtCommon")("Undo"), onPress: t },
        message: o(
          "WAWebBizBroadcastsAudienceSelectionStrings",
        ).getDeleteErrorSuccessToastLabel(e),
      });
    }
    function k(e, t) {
      if (e == null) return "";
      var n = o("WAWebBizBroadcastsAudienceStrings").getDurationLabelForDays(t);
      return e === "inactive_chats"
        ? o("WAWebBizBroadcastsAudienceStrings")
            .getInactiveChatsAudienceName(n)
            .toString()
        : e === "active_chats"
          ? o("WAWebBizBroadcastsAudienceStrings")
              .getActiveChatsAudienceName(n)
              .toString()
          : "";
    }
    function I(e) {
      if (e == null || e.length === 0) return "";
      var t = [];
      for (var n of e) {
        if (t.length >= 3) break;
        var r = o("WAWebBizBroadcastsRecipientUtils").getContactByUserId(n);
        if (r != null) {
          var a = o(
            "WAWebBizBroadcastsRecipientUtils",
          ).getRecipientPickerDisplayName(r);
          a !== "" && t.push(a);
        }
      }
      if (t.length === 0) return "";
      var i = e.length - t.length;
      return i > 0
        ? s
            ._(/*BTDS*/ "", [
              s._param("names", t.join(", ")),
              s._param("count", i),
            ])
            .toString()
        : t.join(", ");
    }
    async function T(e, t) {
      var n = [],
        a = [],
        i = o(
          "WAWebBizBroadcastAudienceDuplicateCheck",
        ).createImportAudienceDuplicateCheck(),
        l = i.countSavedAudience,
        s = i.markSaveFailed;
      return (
        await e.reduce(async function (e, i) {
          return (
            await e,
            D(i, l, t)
              .then(function (e) {
                a.push(e);
              })
              .catch(function (e) {
                (s(),
                  n.push(i),
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to save smart-import audience",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs(
                      "business-broadcast-smart-import-segment-save-failed",
                    ));
              })
          );
        }, Promise.resolve()),
        { failedAudiences: n, savedAudiences: a }
      );
    }
    async function D(e, t, n) {
      var r = e.contacts.map(function (e) {
          return { lid: e.lid, phone: e.phone };
        }),
        a = e.name.trim(),
        i = await o("WAWebBroadcastListAction").createBroadcastListAction({
          broadcastListName: a,
          contacts: r,
          creationDuplicateCheck: { countSavedAudience: t, entryPoint: n },
        });
      return {
        audienceExpression: o("WAWebAudienceExpressionTypes")
          .DEFAULT_AUDIENCE_EXPRESSION,
        broadcastJid: i,
        lastBroadcastTimestamp: null,
        name: a,
        recipientCount: r.length,
      };
    }
    function x(e, t, n) {
      var r = (function (e) {
          if (e === null)
            return {
              audienceId: "",
              errorType: "save_rejected",
              saveResult: "failure",
            };
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.status === "reviewChanged"
          )
            return {
              audienceId: "",
              errorType: "roster_changed",
              saveResult: "failure",
            };
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            "broadcastJid" in e &&
            "isNewAudience" in e &&
            e.status === "saved"
          ) {
            var t = e.broadcastJid,
              n = e.isNewAudience;
            return {
              audienceId: t,
              errorType: void 0,
              saveResult: n ? "success" : "reused",
            };
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(e),
        a = r.audienceId,
        i = r.errorType,
        l = r.saveResult;
      o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.createAudienceSaveResult(
        a,
        t,
        !1,
        l,
        i,
        n,
      );
    }
    ((l.MAX_AUDIENCE_NAME_LENGTH = c),
      (l.getBroadcastChatsAsAudiences = d),
      (l.getBroadcastChatsAsAudiencesExcept = m),
      (l.resolveCoreInboxListPick = p),
      (l.showCreateAudienceSuccessToast = b),
      (l.showAudienceCreatedWithoutChatToast = v),
      (l.showUpdateAudienceSuccessToast = S),
      (l.showImportAudienceEditContactSuccessToast = R),
      (l.showImportAudienceDeleteAllContactsSuccessToast = L),
      (l.showImportAudienceDeleteErrorSuccessToast = E),
      (l.buildAudienceNameForCard = k),
      (l.buildAudienceNameFromRecipients = I),
      (l.persistAudienceDraftsSequentially = T),
      (l.logCoreInboxListAudienceSaveResult = x));
  },
  226,
);
