__d(
  "WAWebContactInfoListsDropdownLogging",
  [
    "WAWebChooseListLogging",
    "WAWebCustomerManagerListsManagerJourneyLogger",
    "WAWebLabelCollection",
    "WAWebListsLogging",
    "WAWebListsUtil",
    "WAWebNoop",
    "WAWebWamEnumLabelOperations",
    "WAWebWamEnumLabelTargets",
    "WAWebWamEnumListAction",
    "WAWebWamLabelEventReporter",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = !1,
        n = !1,
        a = { addedLabelIds: [], isStageCommitted: !1, removedLabelIds: [] };
      return {
        isClosed: function () {
          return n;
        },
        logClose: function (r, o) {
          var t = s(r);
          (u(t, e),
            (a = {
              addedLabelIds: [].concat(a.addedLabelIds, t.addedLabelIds),
              isStageCommitted: a.isStageCommitted || t.isStageCommitted,
              removedLabelIds: [].concat(a.removedLabelIds, t.removedLabelIds),
            }));
          var i = function () {
            n ||
              ((n = !0), c(babelHelpers.extends({}, a, { chat: t.chat }), e));
          };
          if (o == null) {
            i();
            return;
          }
          o.then(function (e) {
            e || i();
          });
        },
        logOpen: function () {
          t ||
            ((t = !0),
            o("WAWebChooseListLogging").logChooseListOpen(
              1,
              o("WAWebWamEnumLabelTargets").LABEL_TARGETS.LABEL_CHAT_DIALOG,
              e,
            ));
        },
        logStageCommit: r("WAWebNoop"),
        logStagePick: r("WAWebNoop"),
        logStageRowOpen: function () {
          return o(
            "WAWebCustomerManagerListsManagerJourneyLogger",
          ).clickManageListsLeadStageRow(e);
        },
      };
    }
    function s(e) {
      var t = e.addedLabelIds,
        n = e.drawerAddedListId,
        r = e.removedLabelIds;
      return n == null || t.includes(n)
        ? e
        : babelHelpers.extends({}, e, { removedLabelIds: [].concat(r, [n]) });
    }
    function u(e, t) {
      var n = e.addedLabelIds,
        r = e.chat,
        a = e.drawerAddedListId,
        i = e.removedLabelIds,
        l = n.filter(function (e) {
          return e !== a;
        });
      (l.length === 0 && i.length === 0) ||
        (l.forEach(function (e) {
          return d(e, r, t, "add");
        }),
        i.forEach(function (e) {
          return d(e, r, t, "remove");
        }),
        o("WAWebChooseListLogging").logChatListMembersUpdate({
          bulkLabeling: !1,
          chat: r,
          entryPoint: t,
          listsApplied: p(l),
          listsRemoved: p(i),
        }));
    }
    function c(e, t) {
      var n = e.addedLabelIds,
        r = e.chat,
        a = e.isStageCommitted,
        i = e.removedLabelIds,
        l = n.length > 0,
        s = i.length > 0;
      if (!l && !s && !a) {
        o("WAWebWamLabelEventReporter").logLabelOperationEvent(
          o("WAWebWamEnumLabelOperations").LABEL_OPERATIONS.CLICK_NEGATIVE,
          1,
          o("WAWebWamEnumLabelTargets").LABEL_TARGETS.LABEL_CHAT_DIALOG,
        );
        return;
      }
      (o("WAWebListsUtil").logLabelOperationEventsForModels([r]),
        o("WAWebChooseListLogging").logChooseListDone(t, l, s));
    }
    function d(e, t, n, r) {
      var a = o("WAWebLabelCollection").LabelCollection.get(e);
      a != null &&
        o("WAWebListsLogging").logListUpdate({
          listId: Number(e),
          listAction: o("WAWebWamEnumListAction").LIST_ACTION.UPDATE_MEMBERS,
          entryPoint: n,
          chatsBeforeUpdate: m(a, t, r),
          addedChats: r === "add" ? [t] : void 0,
          removedChats: r === "remove" ? [t] : void 0,
        });
    }
    function m(e, t, n) {
      var r = o("WAWebListsUtil")
        .getAllChatsInList(e)
        .filter(function (e) {
          return e.id.toString() !== t.id.toString();
        });
      return n === "add" ? r : [].concat(r, [t]);
    }
    function p(e) {
      return e.length > 0 ? e.join("+") : null;
    }
    l.createContactInfoListsDropdownLogging = e;
  },
  98,
);
