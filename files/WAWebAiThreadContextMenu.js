__d(
  "WAWebAiThreadContextMenu",
  [
    "fbt",
    "WAWebAiThreadRenameModal.react",
    "WAWebBotGating",
    "WAWebDropdownItem.react",
    "WAWebDropdownItemSeparator.react",
    "WAWebModalManager",
    "WAWebResolveThreadForEntryPoint",
    "WAWebShowDeleteAiThreadConfirmation",
    "WDSIconIcDelete.react",
    "WDSIconIcEdit.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.activeThreadId,
        n = e.thread,
        a = [],
        i = function () {
          var e = n.id.key.remote;
          o("WAWebModalManager").ModalManager.open(
            u.jsx(o("WAWebAiThreadRenameModal.react").AiThreadRenameModal, {
              aiThread: n,
              chatId: e,
            }),
          );
        },
        l = function () {
          var e = n.id.key.remote,
            r = (t == null ? void 0 : t.toString()) === n.id.toString();
          o(
            "WAWebShowDeleteAiThreadConfirmation",
          ).showDeleteAiThreadConfirmation(e, n.id, r);
        };
      return (
        (!o("WAWebResolveThreadForEntryPoint").isDefaultThread(n.id) ||
          !o("WAWebBotGating").isDefaultThreadRoutingEnabled()) &&
          (a.push(
            u.jsx(
              o("WAWebDropdownItem.react").DropdownItem,
              {
                testid: "mi-rename-thread",
                action: i,
                icon: u.jsx(r("WDSIconIcEdit.react"), {
                  height: 24,
                  width: 24,
                }),
                children: s._(/*BTDS*/ ""),
              },
              "rename",
            ),
          ),
          a.push(u.jsx(r("WAWebDropdownItemSeparator.react"), {}, "divider"))),
        a.push(
          u.jsx(
            o("WAWebDropdownItem.react").DropdownItem,
            {
              testid: "mi-delete-thread",
              action: l,
              icon: u.jsx(r("WDSIconIcDelete.react"), {}),
              children: s._(/*BTDS*/ ""),
            },
            "delete",
          ),
        ),
        a
      );
    }
    l.getAiThreadContextMenuItems = c;
  },
  226,
);
