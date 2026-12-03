__d(
  "WAWebBizAIPaymentInstructionsUpdateMutation",
  ["WAWebBizAIPaymentInstructionsUpdateMutation.graphql"],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizAIPaymentInstructionsUpdateMutation.graphql"));
    function u(e) {
      var t;
      return (
        (e == null || (t = e.xfb_meta_ai_biz_agent_wa_update_knowledge) == null
          ? void 0
          : t.success) === !0
      );
    }
    function c(e, t) {
      var n,
        r,
        o =
          (n =
            (r = e
              .getRoot()
              .getLinkedRecord("xfb_meta_ai_biz_agent_wa_ai_home")) == null
              ? void 0
              : r.getLinkedRecords("ordered_knowledge")) != null
            ? n
            : [];
      for (var a of o)
        a != null &&
          a.getValue("knowledge_type") === "PAYMENT_AGENT_MODE" &&
          a.setValue(t, "string_data");
    }
    ((l.PAYMENT_INSTRUCTIONS_UPDATE_MUTATION = s),
      (l.didUpdatePaymentInstructionsSucceed = u),
      (l.applyPaymentAgentModeToStore = c));
  },
  98,
);
