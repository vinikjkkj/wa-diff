__d(
  "MAIBAIGBoostClarificationCard",
  ["MAIBAIGBoostClarificationCard_message.graphql", "RelayHooks"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("MAIBAIGBoostClarificationCard_message.graphql"));
    function u(e) {
      var t, n;
      return (
        (t =
          (n = e.content) == null || (n = n.composed_text) == null
            ? void 0
            : n.content) != null
          ? t
          : []
      ).flatMap(function (e) {
        return e.entity_ranges.map(function (e) {
          return e.entity;
        });
      });
    }
    function c(e) {
      return (
        e.role === "ASSISTANT" &&
        e.message_origin === "STREAMING" &&
        (e.user_type == null || e.user_type === "ASSISTANT") &&
        e.streaming_state === "OVERALL_DONE"
      );
    }
    function d(e, t, n, r) {
      var a, i, l, d, m, p, _, f, g, h, y;
      if (r || e.length < 3 || t == null || t === "" || n === "") return null;
      var C = e.slice(-3).map(function (e) {
          return o("RelayHooks").readInlineData(s, e);
        }),
        b = C[0],
        v = C[1],
        S = C[2],
        R = b == null ? void 0 : b.offline_threading_id;
      if (
        b == null ||
        v == null ||
        S == null ||
        !c(b) ||
        !c(S) ||
        [b, v, S].some(function (e) {
          return e.external_conversation_id !== n;
        }) ||
        v.role !== "USER" ||
        v.selected_assets === void 0 ||
        ((a = (i = v.selected_assets) == null ? void 0 : i.length) != null
          ? a
          : 0) !== 0 ||
        v.user_media_attachments === void 0 ||
        ((l = (d = v.user_media_attachments) == null ? void 0 : d.length) !=
        null
          ? l
          : 0) !== 0 ||
        v.tool_calls === void 0 ||
        ((m = (p = v.tool_calls) == null ? void 0 : p.length) != null
          ? m
          : 0) !== 0 ||
        u(v).length !== 0 ||
        S.tool_calls === void 0 ||
        ((_ = (f = S.tool_calls) == null ? void 0 : f.length) != null
          ? _
          : 0) !== 0 ||
        ((g =
          (h = S.content) == null || (h = h.composed_text) == null
            ? void 0
            : h.content.length) != null
          ? g
          : 0) === 0 ||
        u(S).length !== 0 ||
        R == null ||
        R === ""
      )
        return null;
      var L = u(b).filter(function (e) {
          return (
            (e == null ? void 0 : e.__typename) === "MAIBASelectableCardsObject"
          );
        }),
        E = L[0],
        k =
          (y = S.metadata) == null ? void 0 : y.ig_boost_active_goal_request_id,
        I = E == null ? void 0 : E.target_asset,
        T = I == null ? void 0 : I.split(":");
      return L.length !== 1 ||
        E == null ||
        E.__typename !== "MAIBASelectableCardsObject" ||
        E.card_variant !== "ig_boost_goal_confirmation" ||
        E.selection_mode !== "single" ||
        k == null ||
        k === "" ||
        k !== E.request_id ||
        I == null ||
        T == null ||
        T.length !== 3 ||
        T[0] !== "ig_boost" ||
        T[1] !== t ||
        T[2] === ""
        ? null
        : {
            activeRequestID: k,
            adAccountID: t,
            cardOfflineThreadingID: R,
            targetAsset: I,
          };
    }
    l.getMAIBAIGBoostClarificationCard = d;
  },
  98,
);
