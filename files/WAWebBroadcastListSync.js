__d(
  "WAWebBroadcastListSync",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastProListUtils",
    "WAWebBroadcastListStorageUtils",
    "WAWebProtobufsServerSync.pb",
    "WAWebSyncdAction",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdIndexUtils",
    "WAWebUserPrefsHistorySync",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebAudienceResolutionBridge",
      ).__setRef("WAWebBroadcastListSync"),
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.collectionName = o("WAWebSyncdConst").CollectionName.Regular),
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
            return o("WAWebSyncdConst").Actions.BusinessBroadcastList;
          }),
          (r.applyMutations = async function (n, r) {
            var t = this,
              a = 0,
              i = new Map();
            for (var l of (u =
              r == null ? void 0 : r.allSupportedSetMutations) != null
              ? u
              : []) {
              var u;
              l.actionName === this.getAction() &&
                l.version === this.getVersion() &&
                i.set(l.index, l.timestamp);
            }
            var c = await Promise.all(
              n.map(async function (e) {
                try {
                  var n = e.indexParts,
                    r = n[1];
                  if (!r) return t.malformedActionIndex();
                  e: {
                    var l = e;
                    if (
                      ((typeof l == "object" && l !== null) ||
                        typeof l == "function") &&
                      l.operation === "set" &&
                      "value" in l &&
                      "timestamp" in l
                    ) {
                      var u = l.value,
                        c = l.timestamp,
                        d = u.businessBroadcastListAction;
                      if (!d)
                        return (
                          a++,
                          o("WAWebSyncdIndexUtils").malformedActionValue(
                            t.collectionName,
                          )
                        );
                      var m = d.audienceExpression,
                        p = d.customAudienceFbid,
                        _ = d.labelIds,
                        f = d.listName,
                        g = d.participants,
                        h = p == null ? void 0 : p.trim(),
                        y = h != null && h.length > 0 ? h : void 0,
                        C = o("WAWebUserUtils")
                          .getMeLidUserOrThrow()
                          .toString(),
                        b = (g != null ? g : []).filter(function (e) {
                          return e.lidJid !== C;
                        }),
                        v =
                          m != null
                            ? o(
                                "WAWebAudienceExpressionTypes",
                              ).parseAudienceExpressionJson(m)
                            : null,
                        S =
                          v != null
                            ? v
                            : (_ != null ? _ : []).length > 0
                              ? o(
                                  "WAWebAudienceExpressionTypes",
                                ).createLabelPredicateExpression(
                                  _ != null ? _ : [],
                                )
                              : o(
                                  "WAWebAudienceExpressionTypes",
                                ).createExplicitExpression(
                                  b.map(function (e) {
                                    return e.lidJid;
                                  }),
                                ),
                        R =
                          v != null &&
                          o(
                            "WAWebAudienceExpressionTypes",
                          ).getLabelIdsFromExpression(v).length === 1 &&
                          i.get(JSON.stringify(n)) === c
                            ? (await s.load()).getCoreInboxListIdFromWebSet(
                                d,
                                v,
                              )
                            : null;
                      return (
                        await o(
                          "WAWebBroadcastListStorageUtils",
                        ).updateBroadcastListStorage(
                          babelHelpers.extends(
                            {
                              audienceExpression: S,
                              customAudienceFbid: y,
                              id: r,
                              isBizBroadcastPro: o(
                                "WAWebBizBroadcastProListUtils",
                              ).isBizBroadcastProList(y),
                              listName: f != null ? f : "",
                              shouldInsertInitialSystemMessages: o(
                                "WAWebUserPrefsHistorySync",
                              ).getInitialHistorySyncComplete(),
                            },
                            R != null ? { syncedInboxListId: R } : {},
                          ),
                        ),
                        {
                          actionState:
                            o("WAWebSyncdConst").SyncActionState.Success,
                        }
                      );
                      break e;
                    }
                    if (
                      ((typeof l == "object" && l !== null) ||
                        typeof l == "function") &&
                      l.operation === "remove"
                    ) {
                      return (
                        await o(
                          "WAWebBroadcastListStorageUtils",
                        ).removeBroadcastListStorage(r),
                        {
                          actionState:
                            o("WAWebSyncdConst").SyncActionState.Success,
                        }
                      );
                      break e;
                    }
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        l,
                    );
                  }
                } catch (e) {
                  return {
                    actionState: o("WAWebSyncdConst").SyncActionState.Failed,
                  };
                }
              }),
            );
            return (
              a > 0 &&
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "broadcast list sync: ",
                      " malformed mutations",
                    ])),
                  a,
                ),
              c
            );
          }),
          (r.getBroadcastListMutation = function (t) {
            var e = t.customAudienceFbid,
              n = t.expression,
              r = t.id,
              a = t.listName,
              i = t.participants,
              l = t.timestamp,
              s = {
                businessBroadcastListAction: babelHelpers.extends(
                  {},
                  e != null ? { customAudienceFbid: e } : {},
                  {
                    participants: i,
                    listName: a,
                    labelIds: [],
                    audienceExpression: o(
                      "WAWebAudienceExpressionTypes",
                    ).serializeAudienceExpression(n),
                  },
                ),
              };
            return o("WAWebSyncdActionUtils").buildPendingMutation({
              action: this.getAction(),
              indexArgs: [r],
              collection: this.collectionName,
              value: s,
              version: this.getVersion(),
              operation: o("WAWebProtobufsServerSync.pb")
                .SyncdMutation$SyncdOperation.SET,
              timestamp: l,
            });
          }),
          (r.getDeleteBroadcastListMutation = function (t, n) {
            return o("WAWebSyncdActionUtils").buildPendingMutation({
              action: this.getAction(),
              indexArgs: [t],
              collection: this.collectionName,
              value: {},
              version: this.getVersion(),
              operation: o("WAWebProtobufsServerSync.pb")
                .SyncdMutation$SyncdOperation.REMOVE,
              timestamp: n,
            });
          }),
          n
        );
      })(o("WAWebSyncdAction").AccountSyncdActionBase),
      c = new u();
    l.default = c;
  },
  98,
);
