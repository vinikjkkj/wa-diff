__d(
  "WAWebChatLockUtils",
  [
    "fbt",
    "WAWebChatCollection",
    "WAWebChatLockCrypto",
    "WAWebChatLockSettings",
    "WAWebChatLockState",
    "WAWebChatLockWAMUtils",
    "WAWebCmd",
    "WAWebFlexBox.react",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderHeldBackToast",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSIconWdsIcChatlockOutline.react",
    "WDSIconWdsIcChatlockUnlockedOutline.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "locked-toast",
      d = "unlocked-toast";
    function m() {
      var e = o("WAWebChatLockSettings").getChatLockSettings();
      return (e == null ? void 0 : e.secretCode) != null;
    }
    function p(e) {
      return e.isLocked
        ? o("WAWebChatLockState").lockedChatsAreAccessible()
        : !0;
    }
    function _(e) {
      if (
        (o("WAWebChatLockState").updateLockedChatsAccess({ isAccessible: !1 }),
        (e == null ? void 0 : e.showToast) !== !1)
      ) {
        var t = r("WDSIconWdsIcChatlockOutline.react");
        (o("WAWebToastManager").ToastManager.close(d),
          o("WAWebPathfinderHeldBackToast").openHeldBackToast(
            o("WAWebPathfinderHeldBackSurface").HeldBackSurface
              .CHAT_LOCK_SECRET_CODE,
            function () {
              return o("WAWebToastManager").ToastManager.open(
                u.jsx(o("WAWebToast.react").Toast, {
                  id: c,
                  msg: s._(/*BTDS*/ "", [
                    s._implicitParam(
                      "=m0",
                      u.jsx(o("WAWebFlexBox.react").FlexRow, {
                        gap: 8,
                        align: "center",
                        children: s._(/*BTDS*/ "", [
                          s._implicitParam(
                            "=m1",
                            u.jsx(t, {
                              width: 20,
                              height: 20,
                              children: s._(/*BTDS*/ ""),
                            }),
                          ),
                        ]),
                      }),
                    ),
                  ]),
                }),
              );
            },
          ));
      }
      o("WAWebCmd").Cmd.trigger("chatlock:lock");
    }
    function f() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      e != null && e.isLocked && o("WAWebCmd").Cmd.closeActiveChat();
    }
    function g() {
      (f(), o("WAWebChatLockState").lockedChatsAreAccessible() && _());
    }
    async function h(e) {
      var t = o("WAWebChatLockSettings").getChatLockSettings();
      return t.secretCode == null
        ? !1
        : o("WAWebChatLockCrypto").validateChatLockSecretCode(e, t.secretCode);
    }
    async function y(e, t) {
      var n = r("WDSIconWdsIcChatlockUnlockedOutline.react");
      return (await h(e))
        ? (t.unlockAppOnSuccess &&
            (o("WAWebChatLockState").updateLockedChatsAccess({
              isAccessible: !0,
            }),
            o("WAWebChatLockWAMUtils").chatLockUnlockedWAMEvent({
              unlockEntryPoint: t.unlockEntryPoint,
              landingSurface: t.landingSurface,
            }),
            o("WAWebToastManager").ToastManager.close(c),
            o("WAWebPathfinderHeldBackToast").openHeldBackToast(
              o("WAWebPathfinderHeldBackSurface").HeldBackSurface
                .CHAT_LOCK_SECRET_CODE,
              function () {
                return o("WAWebToastManager").ToastManager.open(
                  u.jsx(o("WAWebToast.react").Toast, {
                    id: d,
                    msg: s._(/*BTDS*/ "", [
                      s._implicitParam(
                        "=m0",
                        u.jsx(o("WAWebFlexBox.react").FlexRow, {
                          gap: 8,
                          align: "center",
                          children: s._(/*BTDS*/ "", [
                            s._implicitParam(
                              "=m1",
                              u.jsx(n, {
                                width: 20,
                                height: 20,
                                children: s._(/*BTDS*/ ""),
                              }),
                            ),
                          ]),
                        }),
                      ),
                    ]),
                  }),
                );
              },
            ),
            o("WAWebCmd").Cmd.trigger("chatlock:unlock")),
          !0)
        : !1;
    }
    function C() {
      return o("WAWebChatCollection").ChatCollection.filter(function (e) {
        return e.isLocked;
      });
    }
    function b() {
      return C().length > 0;
    }
    ((l.hasChatlockSecretCode = m),
      (l.chatIsAccessible = p),
      (l.lockChats = _),
      (l.closeActiveChatIfLocked = f),
      (l.leaveLockedChats = g),
      (l.validateSecretCode = y),
      (l.getLockedChats = C),
      (l.shouldShowChatLockEntryPoints = b));
  },
  226,
);
