__d(
  "WAWebCustomerManagerBulkAddToListAction",
  [
    "WALogger",
    "WAWebCustomerManagerListChangeOperation",
    "WAWebCustomerManagerMembershipSaveQpl",
    "WAWebCustomerManagerWamLogging",
    "WAWebFindChatAction",
    "WAWebLabelCollection",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var r = o(
          "WAWebCustomerManagerWamLogging",
        ).captureCustomerManagerJourneyAttribution(),
        a = await Promise.allSettled(
          t.map(function (e) {
            return o("WAWebFindChatAction")
              .findOrCreateLatestChat(
                o("WAWebWidFactory").createWid(e),
                "contactManager",
              )
              .then(function (e) {
                var t = e.chat;
                return t;
              });
          }),
        ),
        i = [],
        l = [];
      for (var s of a)
        s.status === "fulfilled" ? i.push(s.value) : l.push(s.reason);
      var c = l.length;
      c > 0 &&
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] bulkAddToList: ",
                " of ",
                " find-or-create calls failed",
              ])),
            c,
            a.length,
          )
          .sendLogs("customer_manager_bulk_add_to_list_find_or_create_failed");
      var d = i.filter(function (e) {
          var t;
          return !((t = e.labels) != null ? t : []).includes(n);
        }).length,
        m = o(
          "WAWebCustomerManagerListChangeOperation",
        ).beginCustomerManagerListChange({
          affectedCustomerCount: c + d,
          attribution: r,
          membershipOperation: "add",
          source: "bulk_add_to_list",
        });
      if (i.length === 0) {
        m == null ||
          m.settle({ error: l[0], failureCount: c, successCount: 0 });
        return;
      }
      var p = [{ id: n, type: "add" }],
        _ = o(
          "WAWebLabelCollection",
        ).LabelCollection.addOrRemoveLabelsWithResult(p, i);
      (o(
        "WAWebCustomerManagerMembershipSaveQpl",
      ).observeCustomerManagerMembershipWrite({
        changes: _,
        labels: p,
        targetCount: t.length,
      }),
        _.then(function (e) {
          return u(m, e, {
            joiningCount: d,
            resolveError: l[0],
            unresolvedCount: c,
          });
        }));
    }
    function u(e, t, n) {
      var r = n.joiningCount,
        o = n.resolveError,
        a = n.unresolvedCount;
      if (t == null) {
        e == null || e.settle({ failureCount: a + r, successCount: 0 });
        return;
      }
      e == null || e.settle({ error: o, failureCount: a, successCount: r });
    }
    l.bulkAddCustomersToList = s;
  },
  98,
);
