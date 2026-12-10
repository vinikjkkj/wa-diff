__d(
  "WAWebSmbAppointmentOpenCustomerChatAction",
  [
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebFindChatAction",
    "WAWebNavBarTypes",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t,
        n =
          (t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
            e,
          )) != null
            ? t
            : (
                await o("WAWebFindChatAction").findOrCreateLatestChat(
                  e,
                  "createChat",
                )
              ).chat;
      (o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ),
        await o("WAWebCmd").Cmd.openChatBottom({
          chat: n,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Deeplink,
        }));
    }
    l.openSmbAppointmentCustomerChat = e;
  },
  98,
);
