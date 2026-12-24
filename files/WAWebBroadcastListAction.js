__d(
  "WAWebBroadcastListAction",
  [
    "fbt",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolutionBridge",
    "WAWebBizBroadcastAudienceDuplicateCheck",
    "WAWebBizBroadcastAudienceFailureKind",
    "WAWebBizBroadcastCreationState",
    "WAWebBizBroadcastInboxListRecipients",
    "WAWebBizBroadcastProListUtils",
    "WAWebBizBroadcastRecipientLimitCommon",
    "WAWebBroadcastListIdUtils",
    "WAWebBroadcastListStorageUtils",
    "WAWebBroadcastListSync",
    "WAWebBroadcastMetadataCollection",
    "WAWebChatCollection",
    "WAWebContactGetters",
    "WAWebContactImportContactVerifier",
    "WAWebContactImportFileProcessor",
    "WAWebContactSyncErrorCodes",
    "WAWebContactSyncLogger",
    "WAWebDeleteChatSync",
    "WAWebFrontendContactGetters",
    "WAWebLogBizBroadcastAudienceDuplicateCheck",
    "WAWebNoop",
    "WAWebWidFactory",
    "WDSToastImperativeHost",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = "update",
      h = "delete";
    function y(e) {
      var t = e.map(function (e) {
        var t = o("WAWebContactGetters").getUserid(e);
        return {
          lid: t != null ? o("WAJids").toLidUserJid(t) : void 0,
          phone: o("WAWebFrontendContactGetters").getFormattedPhoneAndType(e)
            .displayName,
        };
      });
      return t;
    }
    async function C(t) {
      var n = t.filter(function (e) {
        return e.lid == null;
      });
      if (n.length === 0) return t;
      try {
        var a = n.map(function (e) {
            return o("WAWebContactImportFileProcessor").normalizePhoneNumber(
              e.phone,
            );
          }),
          i = await o("WAWebContactImportContactVerifier").verifyWhatsAppUsers(
            a,
            {
              errorCode: o("WAWebContactSyncErrorCodes").BIZ_BROADCAST_VERIFY,
              requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
                .BUSINESS_BROADCAST,
            },
          );
        return t.map(function (e) {
          if (e.lid != null) return e;
          var t = o("WAWebContactImportFileProcessor").normalizePhoneNumber(
              e.phone,
            ),
            n = i[t];
          return (n == null ? void 0 : n.isWhatsAppUser) === !0 && n.lid != null
            ? babelHelpers.extends({}, e, { lid: n.lid })
            : e;
        });
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:list-action] USync LID resolve failed",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("business-broadcast-lid-resolve-failed"),
          t
        );
      }
    }
    async function b(e, t, n, r, a) {
      var i = o("WAWebABProps").getABPropConfigValue(
        "smbw_bb_audience_picker_inbox_lists_enabled",
      );
      if (i && t.length === 0) {
        try {
          await v(function () {
            return o(
              "WAWebAudienceResolutionBridge",
            ).isCoreInboxListAudienceReadOnly(e);
          });
        } catch (e) {
          throw (S(), e);
        }
        return;
      }
      return R({
        audienceExpression: r,
        contacts: t,
        id: e,
        isWebCreatedList: a,
        listName: n,
        validateEdit: i
          ? function () {
              return v(function () {
                return o(
                  "WAWebAudienceResolutionBridge",
                ).isCoreInboxListAudienceReadOnlyInTransaction(e);
              });
            }
          : void 0,
      });
    }
    async function v(e) {
      var t;
      try {
        t = await e();
      } catch (e) {
        var n = o(
          "WAWebBizBroadcastAudienceFailureKind",
        ).getAudienceFailureKindForLogging(e);
        throw (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:list-action] Inbox List audience editability check failed: ",
                "",
              ])),
            n,
          ),
          r("err")("Could not update Inbox List audience")
        );
      }
      if (t) throw r("err")("Inbox List audiences cannot be edited");
    }
    function S() {
      o("WDSToastImperativeHost").showWDSToast({
        action: { label: s._(/*BTDS*/ ""), onPress: r("WAWebNoop") },
        message: s._(/*BTDS*/ ""),
      });
    }
    async function R(e) {
      var t = e.audienceExpression,
        n = e.contacts,
        a = e.creationDuplicateCheck,
        i = e.customAudienceFbid,
        l = e.id,
        s = e.isWebCreatedList,
        u = e.listName,
        m = e.validateEdit,
        p = i == null ? void 0 : i.trim(),
        _ = p != null && p.length > 0 ? p : void 0,
        f = _ != null ? { customAudienceFbid: _ } : {},
        h = o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(_);
      if (!(n.length === 0 && !h)) {
        var y = await C(n),
          b = o("WATimeUtils").unixTimeMs(),
          v = y.flatMap(function (e) {
            var t = o("WAWebContactImportFileProcessor").normalizePhoneNumber(
                e.phone,
              ),
              n = e.lid;
            if (n == null) return [];
            var r = {
              lidJid: n,
              pnJid: t !== "" ? o("WAJids").toPhoneUserJid(t) : void 0,
            };
            return [r];
          });
        v.length === 0 &&
          n.length > 0 &&
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:list-action] failed: no participants for jid ",
                  "",
                ])),
              l,
            )
            .sendLogs("business-broadcast-no-participants");
        try {
          var R =
              t != null
                ? t
                : o("WAWebAudienceExpressionTypes").createExplicitExpression(
                    v.flatMap(function (e) {
                      return e.lidJid != null ? [e.lidJid] : [];
                    }),
                  ),
            L = r("WAWebBroadcastListSync").getBroadcastListMutation(
              babelHelpers.extends({}, f, {
                expression: R,
                id: l,
                listName: u,
                participants: v,
                timestamp: b,
              }),
            ),
            E = await o(
              "WAWebBroadcastListStorageUtils",
            ).updateBroadcastListStorage(
              babelHelpers.extends({ audienceExpression: R }, f, {
                id: l,
                isBizBroadcastPro: h,
                isWebCreatedList: s,
                listName: u,
                shouldInsertInitialSystemMessages: !0,
                timestamp: o("WATimeUtils").castMilliSecondsToUnixTime(b),
                validateEdit: m,
              }),
              [L],
            );
          if (
            E &&
            a != null &&
            !h &&
            R.type ===
              o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT
          ) {
            var k;
            o(
              "WAWebLogBizBroadcastAudienceDuplicateCheck",
            ).logCoreAudienceDuplicateCheck(
              "creation",
              (k =
                a.countSavedAudience == null
                  ? void 0
                  : a.countSavedAudience(l, R.userJids)) != null
                ? k
                : o(
                    "WAWebBizBroadcastAudienceDuplicateCheck",
                  ).countMatchingCoreAudiences(new Set([l])),
              a.entryPoint,
            );
          }
        } catch (e) {
          throw (
            o("WALogger").ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:list-action] ",
                  " failed: ",
                  "",
                ])),
              g,
              e,
            ),
            h || S(),
            e
          );
        }
      }
    }
    async function L(e) {
      var t = o("WATimeUtils").unixTimeMs(),
        n = o("WAWebWidFactory").createWid(e);
      try {
        var a = r("WAWebBroadcastListSync").getDeleteBroadcastListMutation(
            e,
            t,
          ),
          i = await r("WAWebDeleteChatSync").getDeleteChatMutation(t, n);
        await o("WAWebBroadcastListStorageUtils").removeBroadcastListStorage(
          e,
          [a, i],
        );
      } catch (e) {
        throw (
          o("WALogger").ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:list-action] ",
                " failed: ",
                "",
              ])),
            h,
            e,
          ),
          e
        );
      }
    }
    async function E(e, t) {
      var n,
        a = o("WAWebWidFactory").createWid(e),
        i = r("WAWebBroadcastMetadataCollection").get(a),
        l =
          (n =
            i == null
              ? void 0
              : i.recipients.map(function (e) {
                  return e.contact;
                })) != null
            ? n
            : [],
        s = y(l);
      return b(e, s, t);
    }
    async function k(e, t) {
      var n,
        r = o("WAWebWidFactory").createWid(e),
        a = o("WAWebChatCollection").ChatCollection.get(r),
        i = (n = a == null ? void 0 : a.name.trim()) != null ? n : "",
        l = y(t);
      await b(e, l, i);
    }
    async function I(e) {
      var t = e.audienceExpression,
        n = e.broadcastListName,
        r = e.contacts,
        a = e.creationDuplicateCheck,
        i = e.customAudienceFbid,
        l = n.trim(),
        s = o("WAWebBroadcastListIdUtils").createBroadcastListJid(function (e) {
          var t = o("WAWebWidFactory").createWid(e);
          return o("WAWebChatCollection").ChatCollection.get(t) != null;
        });
      return (
        await R({
          audienceExpression: t,
          contacts: r,
          creationDuplicateCheck: a,
          customAudienceFbid: i,
          id: s,
          isWebCreatedList: !0,
          listName: l,
        }),
        s
      );
    }
    async function T(e) {
      var t = e.broadcastListName,
        n = e.listId,
        a = e.reviewedRecipientLids;
      try {
        var i, l;
        if (!$())
          return (
            o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:list-action] Inbox List audience save skipped because creation is disabled",
                ])),
            ),
            null
          );
        var s = o(
            "WAWebAudienceExpressionTypes",
          ).createLabelPredicateExpression([n]),
          u = a.map(function (e) {
            return e.toString();
          }),
          c = { result: null },
          d = await o("WAWebAudienceResolutionBridge").readCoreInboxListOwner(
            n,
          ),
          m = (i = d == null ? void 0 : d.name) != null ? i : t.trim(),
          g =
            (l = d == null ? void 0 : d.broadcastJid) != null
              ? l
              : o("WAWebBroadcastListIdUtils").createBroadcastListJid(
                  function (e) {
                    return (
                      o("WAWebChatCollection").ChatCollection.get(
                        o("WAWebWidFactory").createWid(e),
                      ) != null
                    );
                  },
                ),
          h = o("WATimeUtils").unixTimeMs(),
          y = r("WAWebBroadcastListSync").getBroadcastListMutation({
            expression: s,
            id: g,
            listName: m,
            participants: u.map(function (e) {
              return { lidJid: e };
            }),
            timestamp: h,
          }),
          C = await o(
            "WAWebBroadcastListStorageUtils",
          ).updateBroadcastListStorage(
            {
              audienceExpression: s,
              id: g,
              inboxListWrite: {
                additionalStores: o("WAWebBizBroadcastInboxListRecipients")
                  .CORE_INBOX_LIST_SOURCE_STORES,
                recipientJids: u,
                shouldWrite: async function () {
                  var e = await D(n, u);
                  if (!$()) return !1;
                  if (e !== "ready") return ((c.result = e), !1);
                  var t = await o(
                    "WAWebAudienceResolutionBridge",
                  ).readCoreInboxListOwnerInTransaction(n);
                  return d != null
                    ? t == null || t.broadcastJid !== g || t.name !== m || !$()
                      ? !1
                      : ((c.result = {
                          broadcastJid: g,
                          isNewAudience: !1,
                          name: m,
                          status: "saved",
                        }),
                        x(u, t.savedRecipientLids, t.storedRecipientJids))
                    : t == null &&
                        (await o(
                          "WAWebAudienceResolutionBridge",
                        ).canCreateCoreInboxListLinkInTransaction(g, n)) &&
                        $();
                },
              },
              isBizBroadcastPro: !1,
              isWebCreatedList: !0,
              listName: m,
              shouldInsertInitialSystemMessages: !0,
              timestamp: o("WATimeUtils").castMilliSecondsToUnixTime(h),
            },
            [y],
          );
        if (C)
          return {
            broadcastJid: g,
            isNewAudience: !0,
            name: m,
            status: "saved",
          };
        if (c.result != null) return c.result;
        o("WALogger").WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[broadcast:list-action] Inbox List audience save stopped by write validation",
            ])),
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:list-action] Inbox List audience save failed: ",
                "",
              ])),
            o(
              "WAWebBizBroadcastAudienceFailureKind",
            ).getAudienceFailureKindForLogging(e),
          )
          .sendLogs("business-broadcast-inbox-list-save-failed");
      }
      return null;
    }
    async function D(e, t) {
      if (!$()) return null;
      var n = await o(
        "WAWebBizBroadcastInboxListRecipients",
      ).readCoreInboxListSourceInTransaction(e);
      if (n == null || !$()) return null;
      var r = n.recipientLids;
      if (!P(t, r)) return { recipientLids: r, status: "reviewChanged" };
      var a = o("WAWebBizBroadcastRecipientLimitCommon").getRecipientLimit();
      return Number.isSafeInteger(a) &&
        r.length >= o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS &&
        r.length <= a
        ? "ready"
        : null;
    }
    function x(e, t, n) {
      return !P(e, t) || !N(e, n);
    }
    function $() {
      return (
        o("WAWebBizBroadcastCreationState").getBizBroadcastCreationState() ===
          o("WAWebBizBroadcastCreationState").BizBroadcastCreationState.CORE &&
        o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_audience_picker_inbox_lists_enabled",
        )
      );
    }
    function P(e, t) {
      return N(
        e,
        t.map(function (e) {
          return e.toString();
        }),
      );
    }
    function N(e, t) {
      var n = new Set(e),
        r = new Set(t);
      return (
        n.size === e.length &&
        n.size === r.size &&
        r.size === t.length &&
        t.every(function (e) {
          return n.has(e);
        })
      );
    }
    async function M(e, t) {
      t === void 0 && (t = "");
      var n = y(e),
        r = await I({ broadcastListName: t, contacts: n });
      return r;
    }
    ((l.editBroadcastListAction = b),
      (l.deleteBroadcastListAction = L),
      (l.renameBroadcastListAction = E),
      (l.updateBroadcastRecipientsAction = k),
      (l.createBroadcastListAction = I),
      (l.createCoreInboxListAudienceAction = T),
      (l.createBroadcastListFromContactModel = M));
  },
  226,
);
