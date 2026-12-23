__d(
  "WAWebApplyLeadStageSublistAction",
  [
    "WAJids",
    "WALogger",
    "WAWebApiContact",
    "WAWebBizLabelUtils",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebFindChatAction",
    "WAWebLabelCollection",
    "WAWebLabelSublistSync",
    "WAWebLeadListConstants",
    "WAWebLeadSublistGating",
    "WAWebLidMigrationUtils",
    "WAWebListItemParentType",
    "WAWebListsActions",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t) {
      var n,
        r = t.chatJid,
        a = t.newStage,
        i = t.options,
        l = t.prevStage;
      if (l != null && a === l) {
        _(i, "no_change");
        return;
      }
      var u = o("WAWebLabelCollection").LabelCollection.findFirst(function (e) {
        return (
          e.predefinedId === o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
        );
      });
      if (u == null) {
        (o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[customer_manager] preset Lead list not found; skipping sub-list write",
            ])),
        ),
          _(i, "blocked"));
        return;
      }
      var c =
        (n = o("WAWebChatCollection").ChatCollection.get(r)) != null
          ? n
          : await o("WAWebFindChatAction")
              .findOrCreateLatestChat(
                o("WAWebWidFactory").createWid(r),
                "contactManager",
              )
              .then(function (e) {
                return e.chat;
              })
              .catch(function (e) {
                return (
                  o("WALogger").WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[customer_manager] failed to find/create chat: ",
                        "",
                      ])),
                    String(e),
                  ),
                  null
                );
              });
      if (c == null) {
        _(i, "blocked");
        return;
      }
      (h(c, u) ||
        (o("WAWebLabelCollection").LabelCollection.addOrRemoveLabels(
          [{ id: u.id, type: "add" }],
          [c],
          { suppressSuccessToast: !0 },
        ),
        (i == null ? void 0 : i.logLeadSignal) === !0 &&
          o("WAWebListsActions").logCtwaSignalsForChats(
            [c],
            Number(u.id),
            a,
            i.isDataSharingEnabled,
          )),
        await p(r, a, i));
    }
    async function d(e, t, n, r) {
      var a = y(e);
      return a == null
        ? m(e, t, n, r)
        : o("WAWebLeadSublistGating").isChatEligibleForLeadSublist(a)
          ? (await c({
              chatJid: o("WAJids").unsafeCoerceToChatJid(a.id.toString()),
              newStage: t,
              options: r,
              prevStage: n,
            }),
            !0)
          : (_(r, "blocked"), !1);
    }
    async function m(e, t, n, r) {
      var a = o("WAWebLabelCollection").LabelCollection.findFirst(function (e) {
          return (
            e.predefinedId ===
            o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
          );
        }),
        i = g(e);
      return a == null ||
        i == null ||
        !o("WAWebLeadSublistGating").isContactEligibleForLeadSublist(i) ||
        !f(e, a)
        ? (_(r, "blocked"), !1)
        : (n == null || t !== n ? await p(e, t, r) : _(r, "no_change"), !0);
    }
    async function p(e, t, n) {
      if ((n == null ? void 0 : n.onLocalReceipt) == null) {
        await r("WAWebLabelSublistSync").sendLabelSublistUpdate(
          o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID,
          e,
          t,
        );
        return;
      }
      var a = !1;
      (await r("WAWebLabelSublistSync").sendLabelSublistUpdate(
        o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID,
        e,
        t,
        function () {
          ((a = !0), _(n, "written"));
        },
      ),
        a || _(n, "unknown"));
    }
    function _(e, t) {
      try {
        e == null || e.onLocalReceipt == null || e.onLocalReceipt(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] Lead stage receipt observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("customer_manager_lead_receipt_observer_failed");
      }
    }
    function f(e, t) {
      return [
        o("WAWebListItemParentType").LabelItemParentType.Chat,
        o("WAWebListItemParentType").LabelItemParentType.Contact,
      ].some(function (n) {
        return o("WAWebBizLabelUtils")
          .getLabelsForModelAnyAddressingMode(e, n)
          .includes(t.id);
      });
    }
    function g(e) {
      var t,
        n = o("WAWebWidFactory").createWid(e);
      if (!n.isUser()) return null;
      var r = o("WAWebWidFactory").asUserWidOrThrow(n),
        a = o("WAWebApiContact").getAlternateUserWid(r);
      return (t = o("WAWebContactCollection").ContactCollection.get(r)) != null
        ? t
        : a != null
          ? o("WAWebContactCollection").ContactCollection.get(a)
          : null;
    }
    function h(e, t) {
      return o("WAWebBizLabelUtils").hasManualLabelAssociation(
        t,
        e.id.toString(),
        o("WAWebListItemParentType").LabelItemParentType.Chat,
      );
    }
    function y(e) {
      var t = o("WAWebWidFactory").createWid(e);
      if (!t.isUser()) return null;
      var n = o("WAWebLidMigrationUtils").toUserLid(t);
      return n != null
        ? o("WAWebChatCollection").ChatCollection.getChatByAccountLid(n)
        : null;
    }
    ((l.applyLeadStageSublist = c),
      (l.applyLeadStageSublistForProfile = d),
      (l.isOnLeadList = f));
  },
  98,
);
