__d(
  "WAWebWassBotProfileMapper",
  ["WAWebBotProduct"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null || e === ""
        ? null
        : e === "THIRD_PARTY"
          ? o("WAWebBotProduct").BotProduct.THIRD_PARTY.valueOf()
          : e === "META_AI_THREAD"
            ? o("WAWebBotProduct").BotProduct.META_AI_THREAD.valueOf()
            : e === "MANUS"
              ? o("WAWebBotProduct").BotProduct.MANUS.valueOf()
              : e === "MUSE"
                ? o("WAWebBotProduct").BotProduct.MUSE.valueOf()
                : e === "GROUP_MUSE"
                  ? o("WAWebBotProduct").BotProduct.GROUP_MUSE.valueOf()
                  : e;
    }
    function s(t) {
      var n, r;
      return t == null
        ? { type: "deleted" }
        : {
            type: "exists",
            value: {
              creatorLid: u(t.creator_lid),
              generatedEmoji: u(t.generated_emoji),
              hcaEntrypointId: u(t.hca_entrypoint_id),
              groupTosRequirements:
                t.tos == null ? null : (n = t.tos.group) != null ? n : [],
              isDeprecated: (r = t.is_deprecated) != null ? r : null,
              name: u(t.name),
              product: e(t.product),
              profilePicThumbUrl: u(t.profile_pic_thumb_url),
              profilePicFullUrl: u(t.profile_pic_full_url),
              profilePicState: c(t.profile_pic_state),
            },
          };
    }
    function u(e) {
      return e != null && e !== "" ? e : null;
    }
    function c(e) {
      return e === "PRESENT"
        ? "PRESENT"
        : e === "ABSENT"
          ? "ABSENT"
          : e === "UNAVAILABLE"
            ? "UNAVAILABLE"
            : null;
    }
    ((l.mapWassProductToBotProduct = e),
      (l.toWassBotProfileResult = s),
      (l.emptyToNull = u),
      (l.toBotProfilePicState = c));
  },
  98,
);
