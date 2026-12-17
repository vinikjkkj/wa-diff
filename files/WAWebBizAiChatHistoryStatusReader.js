__d(
  "WAWebBizAiChatHistoryStatusReader",
  ["WAWebBizAiChatHistoryStatusReaderQuery.graphql", "WAWebBizAiRelayClient"],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizAiChatHistoryStatusReaderQuery.graphql"));
    async function u(e) {
      var t,
        n = await o("WAWebBizAiRelayClient").fetchQuery(
          s,
          {},
          { fetchPolicy: "network-only", signal: e },
        );
      return (function (e) {
        return e === "IN_PROGRESS" || e === "COMPLETE"
          ? "shared"
          : e === "NOT_STARTED"
            ? "not_shared"
            : e === "NOT_ALLOWED"
              ? "not_allowed"
              : "unknown_status";
      })(
        n == null || (t = n.xfb_meta_ai_biz_agent_wa_ai_home) == null
          ? void 0
          : t.chat_history_export_status,
      );
    }
    l.default = u;
  },
  98,
);
