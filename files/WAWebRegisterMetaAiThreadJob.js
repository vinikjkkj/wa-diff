__d(
  "WAWebRegisterMetaAiThreadJob",
  [
    "WALogger",
    "WAWebMaterializeMetaAiThreadJob",
    "WAWebRegisterMetaAiThreadGQLAction",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      var n,
        r,
        a = await o(
          "WAWebRegisterMetaAiThreadGQLAction",
        ).registerMetaAiThreadGQL(
          e,
          (n = t == null ? void 0 : t.descriptor) != null ? n : null,
        );
      if (a.type === "failure") return a;
      var i = await u(
        a,
        e,
        (r = t == null ? void 0 : t.jpeg) != null ? r : null,
      );
      return { type: "success", wid: a.wid, data: i };
    }
    async function u(t, n, a) {
      var i = t.hcaEntrypointId,
        l = t.wid;
      try {
        return await o(
          "WAWebMaterializeMetaAiThreadJob",
        ).persistMetaAiThreadCreationData(
          l,
          n,
          o("WAWebUserUtils").getMeLidUserOrThrow(),
          i,
          a,
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Registered Meta AI chat local data could not be stored",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-ai-thread-local-data-failed"),
          null
        );
      }
    }
    l.registerMetaAiThread = s;
  },
  98,
);
