__d(
  "WAWebPowerAdminHubCreateGroupAction",
  [
    "fbt",
    "WALogger",
    "WARandomHex",
    "WAWebActionToast.react",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebContactCollection",
    "WAWebCreateGroupAction",
    "WAWebDrawerManagerGlobalContext",
    "WAWebEphemeralityResolver",
    "WAWebFindChatAction",
    "WAWebGroupModifyInfoJob",
    "WAWebGroupSettingsService",
    "WAWebOpenLastActiveChatAction",
    "WAWebOrgAdminNavigation",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWorkFeature",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = 8;
    async function p(e, t, n) {
      var r,
        a =
          (r = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "left",
          )) == null
            ? void 0
            : r.getCurrentDrawerId(),
        i = await o("WAWebCreateGroupAction").createGroup(
          {
            announce: !0,
            ephemeralDuration: h(),
            full: null,
            memberAddMode: !0,
            memberShareGroupHistoryMode: !0,
            membershipApprovalMode: !1,
            restrict: !0,
            thumb: null,
            title: e,
          },
          n.map(function (e) {
            return o("WAWebContactCollection").ContactCollection.gadd(e);
          }),
          [],
          void 0,
          {
            getCreatedAction: function (n) {
              return _(n, e, a);
            },
            offerRetry: !1,
            openChat: !1,
          },
        );
      return (i != null && t.trim() !== "" && g(i, t), i);
    }
    function _(e, t, n) {
      return new (o("WAWebActionToast.react").ActionType)(
        s._(/*BTDS*/ "", [s._param("group name", t)]),
        {
          actionHandler: async function () {
            o("WAWebOrgAdminNavigation").leaveOrgAdminPage(function () {
              return void f(e, n);
            });
          },
          actionText: s._(/*BTDS*/ ""),
          testid: "power_admin_hub_group_created_view",
        },
      );
    }
    async function f(t, n) {
      try {
        var r,
          a = await o("WAWebFindChatAction").findOrCreateLatestChat(
            t,
            "powerAdminHub",
          ),
          i = a.chat,
          l = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "mid",
          ),
          s =
            n != null &&
            ((r = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null
              ? void 0
              : r.isCurrentDrawer(n)) === !0
              ? l == null
                ? void 0
                : l.getCurrentDrawerId()
              : null;
        o("WAWebOpenLastActiveChatAction").cancelPendingLastActiveChatRestore();
        var u = await o("WAWebCmd").Cmd.openChatBottom({
          chat: i,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
            .NewGroupCreation,
        });
        u &&
          s != null &&
          l != null &&
          l.isCurrentDrawer(s) &&
          (await l.closeDrawer(s));
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[power-admin-hub] new group View failed",
            ])),
        );
      }
    }
    async function g(e, t) {
      var n = t.trim();
      try {
        var a;
        (await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupSettingsService").GroupSettingsService,
              ).setGroupDescription
            : o("WAWebGroupModifyInfoJob").setGroupDescription
        )({
          desc: n,
          groupWid: e,
          newDescId: o("WARandomHex").randomHex(m),
          prevDescId: null,
        }),
          (a = o("WAWebChatCollection").ChatCollection.get(e)) == null ||
            (a = a.groupMetadata) == null ||
            a.set({ desc: n }));
      } catch (e) {
        (o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] new group description dropped",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("power-admin-hub-new-group-description-failed"),
          o("WAWebToastManager").ToastManager.open(
            d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ));
      }
    }
    function h() {
      var e;
      return o("WAWebWorkFeature").isWork()
        ? 0
        : (e = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              o("WAWebContactCollection").ContactCollection.getMeContact(),
            )) != null
          ? e
          : 0;
    }
    l.createPowerAdminHubGroup = p;
  },
  226,
);
