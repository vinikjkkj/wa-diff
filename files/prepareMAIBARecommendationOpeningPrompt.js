__d(
  "prepareMAIBARecommendationOpeningPrompt",
  [
    "fbt",
    "FBLogger",
    "MAIBAConversationStoreUpdaters",
    "RelayModern",
    "prepareMAIBARecommendationOpeningPromptMutation.graphql",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u =
        e !== void 0
          ? e
          : (e = n("prepareMAIBARecommendationOpeningPromptMutation.graphql"));
    function c(e, t, n) {
      return e === "start_your_day"
        ? {
            displayMessage: s
              ._(/*BTDS*/ "", [s._param("card title", n)])
              .toString(),
            message: s
              ._(/*BTDS*/ "", [s._param("recommendation", t)])
              .toString(),
          }
        : e === "fab"
          ? {
              displayMessage: s
                ._(/*BTDS*/ "", [s._param("notification title", n)])
                .toString(),
              message: s
                ._(/*BTDS*/ "", [s._param("recommendation", t)])
                .toString(),
            }
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function d(e, t, n, a, i, l) {
      o("RelayModern").commitMutation(e, {
        mutation: u,
        onCompleted: function (s) {
          var r = s.xfb_maiba_open_recommendation_thread,
            u = r == null ? void 0 : r.recommendation_text;
          if (
            (r == null ? void 0 : r.should_send_opening_prompt) === !0 &&
            u != null &&
            u !== ""
          ) {
            var d,
              m =
                a != null && a.trim() !== ""
                  ? a.trim()
                  : (d = r.card_title) != null
                    ? d
                    : u;
            (e.commitUpdate(function (e) {
              return o(
                "MAIBAConversationStoreUpdaters",
              ).ensureMAIBALocalConversationRecord(e, null, t);
            }),
              i(c(n, u, m)));
          } else l();
        },
        onError: function (t) {
          (l(),
            r("FBLogger")("maiba", "recommendation_opening_prompt")
              .catching(t)
              .warn(
                "Could not prepare the %s recommendation thread opening prompt",
                n,
              ));
        },
        variables: { input: { external_conversation_id: t, surface: n } },
      });
    }
    l.default = d;
  },
  226,
);
