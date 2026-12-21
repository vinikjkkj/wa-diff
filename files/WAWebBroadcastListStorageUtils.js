__d(
  "WAWebBroadcastListStorageUtils",
  [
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
    async function e(e, t) {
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
    function s(e) {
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
    async function u(t, n) {
      var r,
        a = t.audienceExpression,
        i = t.customAudienceFbid,
        l = t.id,
        u = t.inboxListWrite,
        c = t.isBizBroadcastPro,
        d = t.listName,
        m = t.shouldInsertInitialSystemMessages,
        p = t.timestamp,
        _ = o("WAWebWidFactory").createWid(l),
        f =
          u != null
            ? Array.from(u.recipientJids)
            : await o("WAWebAudienceResolver").resolveAudienceExpression(a),
        g = s(a),
        h = { id: _, name: d },
        y = !1,
        C = !1,
        b = i;
      return (
        await o("WAWebSyncdCoreApi").lockForSync(
          ["chat", "broadcast-metadata", "contact"].concat(
            (r = u == null ? void 0 : u.additionalStores) != null ? r : [],
          ),
          n != null ? n : [],
          async function (e) {
            var n,
              r,
              s,
              u,
              c,
              m = e[0],
              _ = e[1],
              v = e[2],
              S = await m.get(l);
            (S == null && ((y = !0), (h.t = p)),
              await m.createOrMerge(l, babelHelpers.extends({}, h, { id: l })),
              await v.createOrMerge(l, { id: l, name: d }));
            var R = await o("WAWebSchemaBroadcastMetadata")
              .getBroadcastMetadataTable()
              .get(l);
            ((b =
              (n = R == null ? void 0 : R.customAudienceFbid) != null ? n : i),
              await _.createOrReplace({
                audienceExpression: a,
                customAudienceFbid: b,
                id: l,
                isWebCreatedList:
                  (r =
                    (s = t.isWebCreatedList) != null
                      ? s
                      : R == null
                        ? void 0
                        : R.isWebCreatedList) != null
                    ? r
                    : !1,
                labels: g,
                recipients: f,
                senderKeyDevices:
                  (u = R == null ? void 0 : R.senderKeyDevices) != null
                    ? u
                    : [],
                senderKeyRotate:
                  (c = R == null ? void 0 : R.senderKeyRotate) != null ? c : !1,
              }),
              (C = !0));
          },
          "updateBroadcastList",
          u == null ? void 0 : u.shouldWrite,
        ),
        u != null && !C
          ? !1
          : (y && m && (await e(_, c)),
            o("WAWebBackendApi").frontendFireAndForget("updateBroadcastList", {
              broadcastMetadata: {
                audienceExpression: a,
                customAudienceFbid: b,
                id: _,
                recipients: f.map(function (e) {
                  return { id: o("WAWebWidFactory").createWid(e) };
                }),
              },
              chat: h,
              contact: { id: _, name: d },
            }),
            y)
      );
    }
    async function c(e, t) {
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
    ((l.updateBroadcastListStorage = u), (l.removeBroadcastListStorage = c));
  },
  98,
);
