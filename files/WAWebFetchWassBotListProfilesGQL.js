__d(
  "WAWebFetchWassBotListProfilesGQL",
  [
    "WALogger",
    "WAWebFetchWassBotListProfilesGQLQuery.graphql",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebRelayClient",
    "WAWebWassBotProfileMapper",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebFetchWassBotListProfilesGQLQuery.graphql"));
    async function c() {
      await r("WAWebNetworkStatus").waitIfOffline();
      try {
        var e = await o("WAWebRelayClient").fetchQuery(
            u,
            {},
            { environmentType: "whatsapp_web" },
          ),
          t = [];
        for (var n of (a = e == null ? void 0 : e.wass_account_list_profiles) !=
        null
          ? a
          : []) {
          var a,
            i = n.bot_fbid;
          i == null ||
            i === "" ||
            t.push({
              botFbid: i,
              creatorLid: o("WAWebWassBotProfileMapper").emptyToNull(
                n.creator_lid,
              ),
              generatedEmoji: o("WAWebWassBotProfileMapper").emptyToNull(
                n.generated_emoji,
              ),
              hcaEntrypointId: o("WAWebWassBotProfileMapper").emptyToNull(
                n.hca_entrypoint_id,
              ),
              name: o("WAWebWassBotProfileMapper").emptyToNull(n.name),
              profilePicThumbUrl: o("WAWebWassBotProfileMapper").emptyToNull(
                n.profile_pic_thumb_url,
              ),
              profilePicFullUrl: o("WAWebWassBotProfileMapper").emptyToNull(
                n.profile_pic_full_url,
              ),
              profilePicState: o(
                "WAWebWassBotProfileMapper",
              ).toBotProfilePicState(n.profile_pic_state),
              isDeprecated: n.is_deprecated,
              product: o(
                "WAWebWassBotProfileMapper",
              ).mapWassProductToBotProduct(n.product),
            });
        }
        return { type: "success", profiles: t };
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[fetchWassBotListProfilesGQL] failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sbp-list-fetch-error"),
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? { type: "graphql-error" }
            : { type: "error" }
        );
      }
    }
    l.fetchWassBotListProfilesGQL = c;
  },
  98,
);
