__d(
  "WAWebMaterializeMetaAiThreadJob",
  [
    "WABase64",
    "WALogger",
    "WATimeUtils",
    "WAWebApiHydrateWidsUtil",
    "WAWebBackendApi",
    "WAWebBotProduct",
    "WAWebContactSystemMsg",
    "WAWebCreateChat",
    "WAWebDBProcessMessage",
    "WAWebFileUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebUserPrefsKeys",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "META_AI_THREAD_CREATED";
    async function c(e, t, n, a, i) {
      var l = {
        id: e.toString(),
        name: t,
        product: o("WAWebBotProduct").BotProduct.META_AI_THREAD.valueOf(),
        creatorLid: n.user,
        hcaEntrypointId: a,
        isDeleted: !1,
        isDeprecated: !1,
      };
      await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["bot-profile", "user-prefs"],
          async function (e) {
            var t = e[0],
              n = e[1];
            (await t.bulkCreateOrMerge([l]),
              await n.bulkCreateOrMerge([
                {
                  key: o("WAWebUserPrefsKeys").KEYS
                    .WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
                  value: !0,
                },
              ]));
          },
          "persistMetaAiThreadCreationData",
        );
      var s = await o("WAWebModelStorageUtils")
          .getStorage()
          .table("bot-profile")
          .get(e.toString()),
        u = await d(e, i);
      return { profile: r("nullthrows")(s), picture: u };
    }
    async function d(t, n) {
      try {
        var a = await m(t, n);
        return a == null
          ? null
          : (await o("WAWebModelStorageUtils")
              .getStorage()
              .lock(
                ["profile-pic-thumb"],
                function (e) {
                  var t = e[0];
                  return t.bulkCreateOrMerge([a]);
                },
                "storePickedPhotoBestEffort",
              ),
            a);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta AI thread picked photo could not be stored locally",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-ai-thread-picked-photo-store-failed"),
          null
        );
      }
    }
    async function m(e, t) {
      if (t == null) return null;
      var n =
        "data:image/jpeg;base64," +
        o("WABase64").encodeB64(await o("WAWebFileUtils").blobToArrayBuffer(t));
      return {
        id: e.toString(),
        tag: "meta-ai-thread-picked",
        eurl: n,
        previewEurl: n,
        timestamp: o("WATimeUtils").unixTimeMs(),
        previewDirectPath: null,
        fullDirectPath: null,
        filehash: null,
      };
    }
    async function p(e) {
      var t = await o("WAWebModelStorageUtils")
        .getStorage()
        .table("chat")
        .get(e.toString());
      (t != null &&
        o("WAWebBackendApi").frontendFireAndForget("chatCollectionGadd", {
          chat: babelHelpers.extends(
            {},
            o("WAWebApiHydrateWidsUtil").hydrateWids(t),
            { id: e },
          ),
        }),
        t == null &&
          (await o("WAWebCreateChat").createChat({
            createChatOrigin: "createChat",
            destination: { chatId: e },
            initialProps: { id: e, createdLocally: !0 },
          })),
        await _(e));
    }
    async function _(e) {
      try {
        await f(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Meta AI thread creation card could not be stored or published",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("meta-ai-thread-creation-card-failed");
      }
    }
    async function f(e) {
      var t = o("WAWebContactSystemMsg").genNotificationMsg(e, {
        id: new (r("WAWebMsgKey"))({ fromMe: !1, remote: e, id: u }),
        type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
        kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
        subtype: "meta_ai_thread_created",
        templateParams: [],
        t: o("WATimeUtils").unixTime(),
      });
      (await o("WAWebDBProcessMessage").storeMessages([t], e),
        await o("WAWebBackendApi").frontendSendAndReceive(
          "processMultipleMessages",
          {
            chatId: e,
            msgObjs: [
              babelHelpers.extends({}, t, { recvFresh: !0, isNewMsg: !0 }),
            ],
            meta: { add: "after", isHistory: !1 },
            processMessagesOrigin: "createChat",
            chatMsgsCollection: null,
            preserveOrder: !0,
          },
        ));
    }
    ((l.persistMetaAiThreadCreationData = c),
      (l.materializeMetaAiThreadChat = p));
  },
  98,
);
