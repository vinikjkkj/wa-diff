__d(
  "WAWebBroadcastDatabaseJob",
  [
    "JSResourceForInteraction",
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebABProps",
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolver",
    "WAWebModelStorageUtils",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebProtobufSyncAction.pb",
    "WAWebSchemaBroadcastMetadata",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdDb",
    "decodeProtobuf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "getBroadcastMetadata",
          async function (e) {
            var t,
              n,
              r,
              a = String(e.broadcastWid),
              i = await o("WAWebSchemaBroadcastMetadata")
                .getBroadcastMetadataTable()
                .get(a),
              l = null;
            if (
              i != null &&
              o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
                i.audienceExpression,
              ).length === 1 &&
              o("WAWebABProps").getABPropConfigValue(
                "smbw_bb_audience_picker_inbox_lists_enabled",
              )
            ) {
              var s = await u(a);
              ((l = s.inboxListRecipients), (i = s.record));
            }
            if (!i) return null;
            var d = await c(i),
              m =
                l != null
                  ? l
                  : await o("WAWebAudienceResolver").resolveAudienceExpression(
                      d,
                    );
            return babelHelpers.extends(
              {
                audienceExpression: d,
                customAudienceFbid: i.customAudienceFbid,
                id: i.id,
              },
              l != null ? { isLinkedCoreInboxList: !0 } : {},
              {
                isWebCreatedList: (t = i.isWebCreatedList) != null ? t : !1,
                labels: Array.from(
                  o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
                    d,
                  ),
                ),
                recipients: m,
                senderKeyDevices: (n = i.senderKeyDevices) != null ? n : [],
                senderKeyRotate: (r = i.senderKeyRotate) != null ? r : !1,
              },
            );
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted({ broadcastWid: e });
    }
    async function u(e) {
      var t = await r("JSResourceForInteraction")(
          "WAWebAudienceResolutionBridge",
        )
          .__setRef("WAWebBroadcastDatabaseJob")
          .load(),
        n = t.CORE_INBOX_LIST_SOURCE_STORES,
        a = t.readLinkedCoreInboxListRecipientJidsInTransaction;
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          [].concat(n, ["broadcast-metadata", "sync-actions"]),
          async function () {
            var t = await o("WAWebSchemaBroadcastMetadata")
              .getBroadcastMetadataTable()
              .get(e);
            return { record: t, inboxListRecipients: await a(t) };
          },
          "readBroadcastMetadataForResolution",
        );
    }
    async function c(t) {
      var n = t.audienceExpression;
      if (
        n.type !== o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT ||
        n.userJids.length !== 0 ||
        n.params != null ||
        t.isWebCreatedList
      )
        return n;
      try {
        var a,
          i = await o("WAWebSyncdDb").getSyncAction(
            o("WAWebSyncdActionUtils").buildIndex(
              o("WAWebSyncdConst").Actions.BusinessBroadcastList,
              [t.id],
            ),
          );
        if (
          i == null ||
          i.actionState !== o("WAWebSyncdConst").SyncActionState.Success
        )
          return n;
        var l = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
            i.binarySyncData,
          ),
          s = l.value,
          u =
            s == null || (a = s.businessBroadcastListAction) == null
              ? void 0
              : a.audienceExpression,
          c =
            u == null
              ? null
              : o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(
                  u,
                );
        if (
          c != null &&
          o("WAWebAudienceExpressionTypes").isRetiredInboxListAudience(c)
        )
          return c;
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:metadata] could not recover retirement marker",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("broadcast-metadata-retirement-recovery-failed");
      }
      return n;
    }
    l.getBroadcastMetadataJob = s;
  },
  98,
);
