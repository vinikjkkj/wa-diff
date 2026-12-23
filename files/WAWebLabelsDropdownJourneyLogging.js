__d(
  "WAWebLabelsDropdownJourneyLogging",
  [
    "WAWebChatThreadLogging",
    "WAWebLabelCollection",
    "WAWebListsActions",
    "WAWebWamEnumLabelOperations",
    "WAWebWamEnumLabelTargets",
    "WAWebWamSmbListEventReporter",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      if (e != null) {
        e.logOpen(t);
        return;
      }
      o("WAWebChatThreadLogging")
        .getChatThreadIDHMAC(t.id.toString())
        .then(function (e) {
          o("WAWebWamSmbListEventReporter").logSmbListEvent({
            labelOperation: o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS
              .VIEW,
            labelTarget: o("WAWebWamEnumLabelTargets").LABEL_TARGETS
              .LABEL_CHAT_DIALOG,
            updateEntryPoint: n,
            threadIdHmac: e != null ? e : void 0,
          });
        });
    }
    function s(e, t, n, r) {
      e == null &&
        n.forEach(function (e) {
          var n,
            a = e.id,
            i = e.type,
            l = o("WAWebLabelCollection").LabelCollection.get(a);
          if (l != null) {
            var s = Number(a),
              u = String(s);
            o("WAWebListsActions").logUpdateMembersPerChat([t], {
              entryPoint: r,
              listId: s,
              customListTitle: (n = l.name) != null ? n : "",
              listsApplied: i === "add" ? u : void 0,
              listsRemoved: i === "remove" ? u : void 0,
            });
          }
        });
    }
    function u(e, t) {
      return e
        .filter(function (e) {
          return e.type === t;
        })
        .map(function (e) {
          var t = e.id;
          return t;
        });
    }
    ((l.logDropdownOpen = e),
      (l.logDefaultMembershipUpdates = s),
      (l.getUpdatedIds = u));
  },
  98,
);
