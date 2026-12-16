__d(
  "prepareMAIBARecommendationOpeningPrompt",
  [
    "fbt",
    "FBLogger",
    "MAIBAConversationStoreUpdaters",
    "RelayModern",
    "clearTimeout",
    "intlList",
    "prepareMAIBARecommendationOpeningPromptMutation.graphql",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u =
        e !== void 0
          ? e
          : (e = n("prepareMAIBARecommendationOpeningPromptMutation.graphql")),
      c = 1500,
      d = 5e3,
      m = new Set();
    function p(e) {
      var t = (e != null ? e : []).flatMap(function (e) {
        var t,
          n,
          r,
          o,
          a =
            (t = e == null || (n = e.id) == null ? void 0 : n.trim()) != null
              ? t
              : "",
          i =
            (r =
              e == null || (o = e.name) == null
                ? void 0
                : o.replace(/[{}]/g, "").trim()) != null
              ? r
              : "";
        return a === "" || i === "" ? [] : ["{" + a + ":" + i + "}"];
      });
      return t.length === 0
        ? null
        : String(r("intlList")(t, r("intlList").CONJUNCTIONS.AND));
    }
    function _(e) {
      var t,
        n = e.adObjects,
        r = e.cardBody,
        o = e.cardTitle,
        a =
          (t = r == null ? void 0 : r.trim().replace(/\.+$/, "")) != null
            ? t
            : "",
        i = p(n);
      return a !== "" && i != null
        ? s
            ._(/*BTDS*/ "", [
              s._param("card title", o),
              s._param("card description", a),
              s._param("ad objects", i),
            ])
            .toString()
        : a !== ""
          ? s
              ._(/*BTDS*/ "", [
                s._param("card title", o),
                s._param("card description", a),
              ])
              .toString()
          : i != null
            ? s
                ._(/*BTDS*/ "", [
                  s._param("card title", o),
                  s._param("ad objects", i),
                ])
                .toString()
            : s._(/*BTDS*/ "", [s._param("card title", o)]).toString();
    }
    function f(e, t, n) {
      return e === "null_state"
        ? { displayMessage: t, message: _(n) }
        : e === "start_your_day"
          ? {
              displayMessage: s
                ._(/*BTDS*/ "", [s._param("card title", t)])
                .toString(),
              message: _(babelHelpers.extends({}, n, { cardTitle: t })),
            }
          : e === "fab"
            ? {
                displayMessage: s
                  ._(/*BTDS*/ "", [s._param("notification title", t)])
                  .toString(),
                message: _(babelHelpers.extends({}, n, { cardTitle: t })),
              }
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function g(e, t, n, a, i, l) {
      if (n !== "null_state") {
        if (m.has(t)) {
          l(t, "no_prompt");
          return;
        }
        m.add(t);
      }
      var s = function (n, r) {
          (m.delete(t), l(n, r));
        },
        p = !1,
        _ = function (t) {
          p || ((p = !0), r("clearTimeout")(g), t());
        },
        g = r("setTimeout")(
          function () {
            return _(function () {
              return s(t, "timeout");
            });
          },
          n === "null_state" ? c : d,
        );
      o("RelayModern").commitMutation(e, {
        mutation: u,
        onCompleted: function (l) {
          return _(function () {
            var r,
              u,
              c = l.xfb_maiba_open_recommendation_thread,
              d =
                (c == null ? void 0 : c.conversation_id) != null &&
                c.conversation_id !== ""
                  ? c.conversation_id
                  : t,
              m = c == null ? void 0 : c.recommendation_text;
            if (
              (c == null ? void 0 : c.should_send_opening_prompt) !== !0 ||
              m == null ||
              m === ""
            ) {
              s(
                d,
                (c == null ? void 0 : c.conversation_id) == null ||
                  c.conversation_id === ""
                  ? "not_recommendation_thread"
                  : "no_prompt",
              );
              return;
            }
            var p =
              a != null && a.trim() !== ""
                ? a.trim()
                : (r = c.card_title) != null
                  ? r
                  : m;
            (o(
              "MAIBAConversationStoreUpdaters",
            ).retainMAIBALocalConversationRecord(
              e,
              null,
              d,
              n === "null_state" ? c.card_title : p,
            ),
              i(
                f(n, p, {
                  adObjects: c.ad_objects,
                  cardBody: c.card_body,
                  cardTitle: (u = c.card_title) != null ? u : m,
                }),
                d,
              ));
          });
        },
        onError: function (o) {
          (_(function () {
            return s(t, "error");
          }),
            r("FBLogger")("maiba", "recommendation_opening_prompt")
              .catching(o)
              .warn(
                "Could not prepare the %s recommendation thread opening prompt",
                n,
              ));
        },
        variables: { input: { external_conversation_id: t, surface: n } },
      });
    }
    l.default = g;
  },
  226,
);
