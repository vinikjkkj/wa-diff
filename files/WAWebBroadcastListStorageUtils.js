__d(
  "WAWebBroadcastListStorageUtils",
  [
    "JSResourceForInteraction",
    "WAWebABProps",
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolver",
    "WAWebBackendApi",
    "WAWebBroadcastSystemMsg",
    "WAWebHandleMsgTypes",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebInitialSystemMsg",
    "WAWebSchemaBroadcastMetadata",
    "WAWebSyncdCoreApi",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
      "WAWebAudienceResolutionBridge",
    ).__setRef("WAWebBroadcastListStorageUtils");
    async function s(e, t) {
      var n = t ? [] : await r("WAWebInitialSystemMsg")(e, null, null),
        a = t
          ? o("WAWebBroadcastSystemMsg").genBroadcastProCreateSystemMsg(e)
          : o("WAWebBroadcastSystemMsg").genBroadcastCreateSystemMsg(e),
        i = [].concat(n, [a]);
      await Promise.all(
        i.map(function (t) {
          return o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: e,
            handleSingleMsgOrigin: "createChat",
            messageOverwriteOption: o("WAWebHandleMsgTypes")
              .MessageOverwriteOption.NO_OVERWRITE,
            newMsg: t,
            preserveOrder: !1,
          });
        }),
      );
    }
    function u(e) {
      if (
        e.type ===
          o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE &&
        e.predicateType ===
          o("WAWebAudienceExpressionTypes").PREDICATE_TYPE_LABEL
      ) {
        var t, n;
        return Array.from(
          (t = (n = e.params) == null ? void 0 : n.labelIds) != null ? t : [],
        );
      }
      return [];
    }
    async function c(t, n) {
      var r,
        a,
        i,
        l,
        c = t.audienceExpression,
        d = t.customAudienceFbid,
        m = t.id,
        p = t.inboxListWrite,
        _ = t.isBizBroadcastPro,
        f = t.listName,
        g = t.shouldInsertInitialSystemMessages,
        h = t.syncedInboxListId,
        y = t.timestamp,
        C = t.validateEdit,
        b = o("WAWebWidFactory").createWid(m),
        v =
          (r = p == null ? void 0 : p.recipientJids) != null
            ? r
            : h == null
              ? await o("WAWebAudienceResolver").resolveAudienceExpression(c)
              : [],
        S = u(c),
        R = { id: b, name: f },
        L = !1,
        E = !1,
        k = d,
        I = h == null ? null : await e.load();
      if (
        (await o("WAWebSyncdCoreApi").lockForSync(
          ["chat", "broadcast-metadata", "contact"].concat(
            (a =
              (i = p == null ? void 0 : p.additionalStores) != null
                ? i
                : I == null
                  ? void 0
                  : I.CORE_INBOX_LIST_SOURCE_STORES) != null
              ? a
              : [],
          ),
          n != null ? n : [],
          async function (e) {
            var n,
              r,
              a,
              i,
              l,
              s = e[0],
              u = e[1],
              p = e[2],
              _ = await s.get(m);
            (_ == null && ((L = !0), (R.t = y)),
              await s.createOrMerge(m, babelHelpers.extends({}, R, { id: m })),
              await p.createOrMerge(m, { id: m, name: f }));
            var g = await o("WAWebSchemaBroadcastMetadata")
              .getBroadcastMetadataTable()
              .get(m);
            k = (n = g == null ? void 0 : g.customAudienceFbid) != null ? n : d;
            var C = null;
            (h != null &&
              I != null &&
              ((C =
                k == null
                  ? await I.readEligibleCoreInboxListRecipientJidsInTransaction(
                      h,
                    )
                  : null),
              (v =
                C != null &&
                o("WAWebABProps").getABPropConfigValue(
                  "smbw_bb_audience_picker_inbox_lists_enabled",
                )
                  ? C
                  : await o("WAWebAudienceResolver").resolveAudienceExpression(
                      c,
                    ))),
              await u.createOrReplace({
                audienceExpression: c,
                customAudienceFbid: k,
                id: m,
                isWebCreatedList:
                  (r =
                    (a = t.isWebCreatedList) != null
                      ? a
                      : g == null
                        ? void 0
                        : g.isWebCreatedList) != null
                    ? r
                    : !1,
                labels: S,
                recipients: C != null ? C : v,
                senderKeyDevices:
                  (i = g == null ? void 0 : g.senderKeyDevices) != null
                    ? i
                    : [],
                senderKeyRotate:
                  (l = g == null ? void 0 : g.senderKeyRotate) != null ? l : !1,
              }),
              (E = !0));
          },
          "updateBroadcastList",
          (l = p == null ? void 0 : p.shouldWrite) != null
            ? l
            : C == null
              ? void 0
              : async function () {
                  return (await C(), !0);
                },
        ),
        p != null && !E)
      )
        return !1;
      L && g && (await s(b, _));
      var T = {
        broadcastMetadata: {
          audienceExpression: c,
          customAudienceFbid: k,
          id: b,
          recipients: v.map(function (e) {
            return { id: o("WAWebWidFactory").createWid(e) };
          }),
        },
        chat: R,
        contact: { id: b, name: f },
      };
      return (
        p != null
          ? await o("WAWebBackendApi").frontendSendAndReceive(
              "updateBroadcastList",
              T,
            )
          : o("WAWebBackendApi").frontendFireAndForget(
              "updateBroadcastList",
              T,
            ),
        L
      );
    }
    async function d(e, t) {
      var n = typeof e == "string" ? e : e.toString(),
        r = typeof e == "string" ? o("WAWebWidFactory").createWid(e) : e;
      (await o("WAWebSyncdCoreApi").lockForSync(
        ["chat", "broadcast-metadata"],
        t != null ? t : [],
        async function (e) {
          var t = e[0],
            r = e[1];
          (await t.remove(n), await r.remove(n));
        },
        "removeBroadcastList",
      ),
        o("WAWebBackendApi").frontendFireAndForget("removeBroadcastList", {
          id: r,
        }));
    }
    ((l.updateBroadcastListStorage = c), (l.removeBroadcastListStorage = d));
  },
  98,
);
