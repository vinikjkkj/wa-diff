__d(
  "WAWebApplyServerLeadStage",
  [
    "WAWebBackendApi",
    "WAWebCustomerManagerGating",
    "WAWebDBLabelAssociationDatabaseApi",
    "WAWebDBLabelSublistDatabaseApi",
    "WAWebLabelSublistSync",
    "WAWebLeadListConstants",
    "WAWebLeadStage",
    "WAWebListItemParentType",
    "WAWebSchemaChat",
    "WAWebSchemaLabel",
    "WAWebSchemaLabelAssociation",
    "WAWebSchemaLabelSublist",
    "WAWebSyncBootstrap",
    "WAWebSyncdCoreApi",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      if (!o("WAWebCustomerManagerGating").customerManagerEnabled())
        return "gate_off";
      if (r("WAWebSyncBootstrap").isSyncDBootstrapInProcess())
        return "labels_syncing";
      if (t === "") return u(e);
      var n = o("WAWebLeadStage").getLeadStageFromServerId(t);
      if (n == null) return "unknown_stage";
      var a = await s(e);
      if (a.kind === "rejected") return a.outcome;
      var i = a.chatJid,
        l = await m();
      if (l == null) return "no_lead_list";
      var c = await p(i, n, l);
      return c == null
        ? "unchanged"
        : (await _({ chatJid: i, manualLabelId: l, threadLid: e, write: c }),
          "applied");
    }
    async function s(e) {
      if (
        !r("WAWebWid").isWid(e) ||
        !o("WAWebCustomerManagerGating").isWidEligibleForCustomerFields(
          o("WAWebWidFactory").createWid(e),
        )
      )
        return { kind: "rejected", outcome: "ineligible" };
      var t = await r("WAWebLabelSublistSync").resolveChatJid(e);
      return t == null
        ? { kind: "rejected", outcome: "unresolved_chat" }
        : { kind: "resolved", chatJid: t };
    }
    async function u(e) {
      var t = await s(e);
      if (t.kind === "rejected") return t.outcome;
      var n = t.chatJid,
        r = await c(n),
        a = r.removedRow,
        i = r.wasMember;
      if (!i)
        return (
          a &&
            o("WAWebBackendApi").frontendFireAndForget(
              "removeLeadSublistFromCollection",
              {
                predefinedId: o("WAWebLeadListConstants")
                  .LEAD_LIST_PREDEFINED_ID,
                chatJid: n,
              },
            ),
          "unchanged"
        );
      var l = await m();
      return (
        l != null &&
          o("WAWebBackendApi").frontendFireAndForget(
            "applyLabelAssociationChanges",
            {
              removals: [{ parentId: n, labelId: l, parentType: await d(n) }],
              additions: [],
            },
          ),
        o("WAWebBackendApi").frontendFireAndForget("serverLeadStageApplied", {
          profileChatJid: e,
        }),
        "cleared"
      );
    }
    async function c(e) {
      var t = !1,
        n = !1;
      return (
        await o("WAWebSyncdCoreApi").lockForSync(
          ["label-association", "label_sublist", "label"],
          [],
          async function () {
            var r = new Set(
                (await o("WAWebSchemaLabel").getLabelTable().all())
                  .filter(function (e) {
                    return o("WAWebLeadListConstants").isLeadListPredefinedId(
                      e.predefinedId,
                    );
                  })
                  .map(function (e) {
                    return e.id;
                  }),
              ),
              a = await o(
                "WAWebDBLabelAssociationDatabaseApi",
              ).queryLocalLabelAssociations([
                {
                  associationId: e,
                  type: o("WAWebSchemaLabelAssociation").LabelAssociationType
                    .Jid,
                },
              ]),
              i = a
                .map(function (e) {
                  return e.labelId;
                })
                .filter(function (e) {
                  return r.has(e);
                });
            (i.length > 0 &&
              (await o(
                "WAWebDBLabelAssociationDatabaseApi",
              ).removeLabelAssociations(
                i.map(function (t) {
                  return o(
                    "WAWebSchemaLabelAssociation",
                  ).createLabelAssociationPrimaryKey({
                    labelId: t,
                    associationId: e,
                    type: o("WAWebSchemaLabelAssociation").LabelAssociationType
                      .Jid,
                  });
                }),
              ),
              (t = !0)),
              (n =
                (await o(
                  "WAWebDBLabelSublistDatabaseApi",
                ).getLabelSublistByChat(
                  o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID,
                  e,
                )) != null),
              await o("WAWebDBLabelSublistDatabaseApi").removeLabelSublist(
                o("WAWebSchemaLabelSublist").createLabelSublistPrimaryKey({
                  predefinedId: o("WAWebLeadListConstants")
                    .LEAD_LIST_PREDEFINED_ID,
                  chatJid: e,
                }),
              ));
          },
          "clearLeadStage",
        ),
        { removedRow: n, wasMember: t }
      );
    }
    async function d(e) {
      return (await o("WAWebSchemaChat").getChatTable().get(e, !1)) != null
        ? o("WAWebListItemParentType").LabelItemParentType.Chat
        : o("WAWebListItemParentType").LabelItemParentType.Contact;
    }
    async function m() {
      var e;
      return (e = (await o("WAWebSchemaLabel").getLabelTable().all()).find(
        function (e) {
          return (
            e.predefinedId ===
            o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
          );
        },
      )) == null
        ? void 0
        : e.id;
    }
    async function p(e, t, n) {
      var r = null;
      return (
        await o("WAWebSyncdCoreApi").lockForSync(
          ["label-association", "label_sublist", "label"],
          [],
          async function () {
            var a,
              i = await o(
                "WAWebDBLabelAssociationDatabaseApi",
              ).queryLocalLabelAssociations([
                {
                  associationId: e,
                  type: o("WAWebSchemaLabelAssociation").LabelAssociationType
                    .Jid,
                },
              ]),
              l = i.some(function (e) {
                return e.labelId === n;
              }),
              s = await o(
                "WAWebDBLabelSublistDatabaseApi",
              ).getLabelSublistByChat(
                o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID,
                e,
              );
            if (
              !(
                l &&
                ((a = s == null ? void 0 : s.subListId) != null
                  ? a
                  : o("WAWebLeadStage").LeadStage.NEW_LEAD) === t
              )
            ) {
              l ||
                (await o(
                  "WAWebDBLabelAssociationDatabaseApi",
                ).addOrEditLabelAssociations([
                  {
                    labelId: n,
                    associationId: e,
                    type: o("WAWebSchemaLabelAssociation").LabelAssociationType
                      .Jid,
                  },
                ]));
              var u = {
                predefinedId: o("WAWebLeadListConstants")
                  .LEAD_LIST_PREDEFINED_ID,
                chatJid: e,
                subListId: t,
              };
              (await o("WAWebDBLabelSublistDatabaseApi").addOrEditLabelSublist(
                u,
              ),
                (r = { addedMembership: !l }));
            }
          },
          "writeLeadStage",
        ),
        r
      );
    }
    async function _(e) {
      var t = e.chatJid,
        n = e.manualLabelId,
        r = e.threadLid,
        a = e.write;
      (a.addedMembership &&
        o("WAWebBackendApi").frontendFireAndForget(
          "applyLabelAssociationChanges",
          {
            removals: [],
            additions: [{ parentId: t, labels: [n], parentType: await d(t) }],
          },
        ),
        o("WAWebBackendApi").frontendFireAndForget("serverLeadStageApplied", {
          profileChatJid: r,
        }));
    }
    l.applyServerLeadStage = e;
  },
  98,
);
