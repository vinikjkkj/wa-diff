__d(
  "WAWebCustomerManagerApplyLeadLabelAction",
  [
    "WALogger",
    "WAWebBizLabelUtils",
    "WAWebChatCollection",
    "WAWebFindChatAction",
    "WAWebLabelCollection",
    "WAWebLabelConstants",
    "WAWebListItemParentType",
    "WAWebListsActions",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var r,
        a = o("WAWebLabelCollection").LabelCollection.findFirst(function (e) {
          return (
            e.predefinedId ===
            o("WAWebLabelConstants").PREDEFINED_LABEL_IDS.LEAD
          );
        });
      if (a == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[customer_manager] Lead label not found, skipping auto-apply",
            ])),
        );
        return;
      }
      var i =
        (r = o("WAWebChatCollection").ChatCollection.get(t)) != null
          ? r
          : await o("WAWebFindChatAction")
              .findOrCreateLatestChat(
                o("WAWebWidFactory").createWid(t),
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
                        "[customer_manager] Failed to find or create chat for ",
                        ": ",
                        "",
                      ])),
                    t,
                    String(e),
                  ),
                  null
                );
              });
      i != null &&
        (o("WAWebBizLabelUtils").hasManualLabelAssociation(
          a,
          i.id.toString(),
          o("WAWebListItemParentType").LabelItemParentType.Chat,
        ) ||
          (o("WAWebLabelCollection").LabelCollection.addOrRemoveLabels(
            [{ id: a.id, type: "add" }],
            [i],
          ),
          o("WAWebListsActions").logCtwaSignalsForChats([i], Number(a.id), n)));
    }
    l.customerManagerApplyLeadLabelToChat = u;
  },
  98,
);
