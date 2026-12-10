__d(
  "WAWebCreateMetaAiThreadAction",
  [
    "WALogger",
    "WAWebBotGating",
    "WAWebBotProfileCollection",
    "WAWebMaterializeMetaAiThreadJob",
    "WAWebMetaAiThreadCreationName",
    "WAWebMetaAiThreadCreationRequest",
    "WAWebMetaAiThreadPresenceLatch",
    "WAWebNetworkStatus",
    "WAWebProfilePicThumbCollection",
    "WAWebRegisterMetaAiThreadJob",
    "WAWebUploadMetaAiThreadPhoto",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(e, t) {
      var n = o("WAWebMetaAiThreadCreationName").getMetaAiThreadCreationName(e);
      return n == null
        ? { type: "failure", reason: "failed" }
        : o("WAWebBotGating").isMetaAiThreadWebCreationEnabled()
          ? r("WAWebNetworkStatus").isOnline()
            ? o(
                "WAWebMetaAiThreadCreationRequest",
              ).coordinateMetaAiThreadCreation(function () {
                return d(n, t);
              })
            : { type: "failure", reason: "offline" }
          : { type: "failure", reason: "disabled" };
    }
    async function d(e, t) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.init();
      var n = await m(t);
      if (n.type === "failure") return n;
      var r = await o("WAWebRegisterMetaAiThreadJob").registerMetaAiThread(
        e,
        n.uploaded,
      );
      return r.type === "failure"
        ? r
        : (p(r.wid, r.data), await g(r.wid), { type: "success", wid: r.wid });
    }
    async function m(t) {
      if (t == null) return { type: "uploaded", uploaded: null };
      try {
        return {
          type: "uploaded",
          uploaded: await o(
            "WAWebUploadMetaAiThreadPhoto",
          ).uploadMetaAiThreadPhoto(t),
        };
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta AI creation photo upload failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-ai-thread-photo-upload-failed"),
          { type: "failure", reason: "photo-upload-failed" }
        );
      }
    }
    function p(e, t) {
      if (t != null)
        try {
          _(e, t);
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Registered Meta AI chat models could not be updated",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("meta-ai-thread-local-data-failed");
        }
    }
    function _(e, t) {
      var n = t.profile;
      (o("WAWebBotProfileCollection")
        .BotProfileCollection.gadd({ id: e })
        .set({
          name: n.name,
          product: n.product,
          creatorLid: n.creatorLid,
          hcaEntrypointId: n.hcaEntrypointId,
          isDeleted: n.isDeleted,
          isDeprecated: n.isDeprecated,
        }),
        f(e, t.picture));
      var r =
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
        ) === !0;
      (o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.applyCommittedSet(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
        !0,
      ),
        r ||
          o(
            "WAWebMetaAiThreadPresenceLatch",
          ).metaAiThreadPresenceLatchEmitter.trigger("change"));
    }
    function f(e, t) {
      t != null &&
        o("WAWebProfilePicThumbCollection")
          .ProfilePicThumbCollection.gadd(e)
          .set(
            babelHelpers.extends({}, t, {
              id: e,
              raw: null,
              stale: !1,
              eurlStale: !1,
            }),
          );
    }
    async function g(e) {
      try {
        await o("WAWebMaterializeMetaAiThreadJob").materializeMetaAiThreadChat(
          e,
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Registered Meta AI chat local conversation could not complete",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("meta-ai-thread-local-chat-failed");
      }
    }
    l.createMetaAiThread = c;
  },
  98,
);
