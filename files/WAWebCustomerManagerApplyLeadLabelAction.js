__d(
  "WAWebCustomerManagerApplyLeadLabelAction",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebFindChatAction",
    "WAWebLabelCollection",
    "WAWebLabelConstants",
    "WAWebListsActions",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var r,
        a,
        i = o("WAWebLabelCollection").LabelCollection.findFirst(function (e) {
          return (
            e.predefinedId ===
            o("WAWebLabelConstants").PREDEFINED_LABEL_IDS.LEAD
          );
        });
      if (i == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[customer_manager] Lead label not found, skipping auto-apply",
            ])),
        );
        return;
      }
      var l =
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
      l != null &&
        (((a = l.labels) != null ? a : []).includes(i.id) ||
          (o("WAWebLabelCollection").LabelCollection.addOrRemoveLabels(
            [{ id: i.id, type: "add" }],
            [l],
          ),
          o("WAWebListsActions").logCtwaSignalsForChats([l], Number(i.id), n)));
    }
    l.customerManagerApplyLeadLabelToChat = u;
  },
  98,
);
