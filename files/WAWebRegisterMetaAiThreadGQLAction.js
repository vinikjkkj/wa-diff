__d(
  "WAWebRegisterMetaAiThreadGQLAction",
  [
    "WALogger",
    "WAWebGraphQLServerError",
    "WAWebRegisterMetaAiThreadGQL",
    "WAWebRelayClient",
    "WAWebWassBotProfileMapper",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 5171001,
      d = 2e4;
    async function m(t, n) {
      n === void 0 && (n = null);
      var a;
      try {
        var i = await Promise.race([
            p(t, n),
            new Promise(function (e) {
              a = self.setTimeout(function () {
                return e(null);
              }, d);
            }),
          ]),
          l = i == null ? void 0 : i.wass_account_register,
          c = l == null ? void 0 : l.bot_fbid;
        return c == null || !/^[1-9][0-9]*$/.test(c)
          ? (o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Meta AI thread registration returned no usable identity",
                  ])),
              )
              .sendLogs("meta-ai-thread-register-unknown-outcome"),
            { type: "failure", reason: "failed" })
          : {
              type: "success",
              wid: o("WAWebWidFactory").asBotWidOrThrow(
                o("WAWebWidFactory").createWid(c + "@bot"),
              ),
              hcaEntrypointId: o("WAWebWassBotProfileMapper").emptyToNull(
                l == null ? void 0 : l.hca_entrypoint_id,
              ),
            };
      } catch (e) {
        var m = _(e);
        return (
          m === "cap-reached"
            ? o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Meta AI thread registration rejected at the bot cap",
                  ])),
              )
            : o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "Meta AI thread registration failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("meta-ai-thread-register-failed"),
          { type: "failure", reason: m }
        );
      } finally {
        a != null && self.clearTimeout(a);
      }
    }
    function p(e, t) {
      return o("WAWebRelayClient").commitMutation(
        r("WAWebRegisterMetaAiThreadGQL"),
        {
          input: {
            product: "META_AI_THREAD",
            reg_profile: { name: e, profile_pic: t },
          },
        },
        { environmentType: "whatsapp_web" },
      );
    }
    function _(e) {
      return e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return t === c;
        })
        ? "cap-reached"
        : "failed";
    }
    l.registerMetaAiThreadGQL = m;
  },
  98,
);
