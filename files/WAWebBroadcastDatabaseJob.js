__d(
  "WAWebBroadcastDatabaseJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolver",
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
              a = await o("WAWebSchemaBroadcastMetadata")
                .getBroadcastMetadataTable()
                .get(String(e.broadcastWid));
            if (!a) return null;
            var i = await u(a),
              l = await o("WAWebAudienceResolver").resolveAudienceExpression(i);
            return {
              audienceExpression: i,
              customAudienceFbid: a.customAudienceFbid,
              id: a.id,
              isWebCreatedList: (t = a.isWebCreatedList) != null ? t : !1,
              labels: Array.from(
                o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(i),
              ),
              recipients: l,
              senderKeyDevices: (n = a.senderKeyDevices) != null ? n : [],
              senderKeyRotate: (r = a.senderKeyRotate) != null ? r : !1,
            };
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted({ broadcastWid: e });
    }
    async function u(t) {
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
