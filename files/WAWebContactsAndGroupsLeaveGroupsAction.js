__d(
  "WAWebContactsAndGroupsLeaveGroupsAction",
  [
    "fbt",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebConfirmPopup.react",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebContactsAndGroupsRequestPacers",
    "WAWebExitGroupAction",
    "WAWebFbtIntlList",
    "WAWebFrontendChatGetters",
    "WAWebModalManager",
    "WAWebNoop",
    "WAWebToastManager",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = 3;
    function m(e) {
      return e.filter(function (e) {
        return (
          !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
          !o("WAWebChatGroupUtils").isCommunityAnnouncementGroup(e) &&
          !o("WAWebChatGetters").getIsReadOnly(e)
        );
      });
    }
    function p(e, t) {
      t === void 0 && (t = r("WAWebNoop"));
      var n = m(e),
        a = e.filter(function (e) {
          return (
            o("WAWebFrontendChatGetters").getIsCommunity(e) ||
            o("WAWebChatGroupUtils").isCommunityAnnouncementGroup(e)
          );
        }).length,
        i = e.length - n.length - a;
      if (n.length === 0) {
        o("WDSToastImperativeHost").showWDSToast({
          testid: "toast-body",
          align: "start",
          type: "error",
          message: a > 0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        });
        return;
      }
      o("WAWebModalManager").ModalManager.open(
        c.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
          okText: s._(/*BTDS*/ ""),
          onCancel: o("WAWebModalManager").closeModalManager,
          onOK: function () {
            (o("WAWebModalManager").closeModalManager(), g(n, t));
          },
          testid: "contacts-and-groups-leave-groups-confirm",
          title: s._(/*BTDS*/ "", [s._plural(n.length, "count")]),
          children: c.jsx(y, {
            alreadyLeftCount: i,
            groups: n,
            skippedCount: a,
          }),
        }),
      );
    }
    function _(e, t) {
      return (t === void 0 && (t = r("WAWebNoop")), f(e, 0, t));
    }
    async function f(t, n, a) {
      var i = t[n];
      if (i == null)
        return { failedCount: 0, leftCount: 0, stoppedAtLimit: !1 };
      try {
        (await o(
          "WAWebContactsAndGroupsRequestPacers",
        ).leaveGroupPacer.waitForTurn(),
          await o("WAWebExitGroupAction").sendExitGroupWithoutToast(i));
      } catch (i) {
        if (
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "leaveGroups: leaving a group failed",
                ])),
            )
            .catching(r("getErrorSafe")(i)),
          a(i),
          o("WAWebContactsAndGroupsOneByOne").isRateLimited(i))
        )
          return { failedCount: 1, leftCount: 0, stoppedAtLimit: !0 };
        var l = await f(t, n + 1, a);
        return babelHelpers.extends({}, l, { failedCount: l.failedCount + 1 });
      }
      var s = await f(t, n + 1, a);
      return babelHelpers.extends({}, s, { leftCount: s.leftCount + 1 });
    }
    function g(e, t) {
      var n = null,
        a = _(e, function (e) {
          n != null ||
            (n = o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(e));
        });
      a.then(function (r) {
        var a = r.leftCount;
        return t(
          o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(
            e.length - a,
            n,
          ),
        );
      });
      var i = a.then(function (e) {
        return new (o("WAWebActionToast.react").ActionType)(L(e));
      });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: new (o("WAWebActionToast.react").ActionType)(
              h(e.length),
            ),
            pendingAction: i,
          }),
        ),
        i.then(r("WAWebNoop"))
      );
    }
    function h(e) {
      return e > o("WAWebContactsAndGroupsRequestPacers").LEAVES_PER_WINDOW
        ? s._(/*BTDS*/ "", [s._plural(e, "count")])
        : s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    function y(e) {
      var t = e.alreadyLeftCount,
        n = e.groups,
        a = e.skippedCount,
        i = n.slice(0, d),
        l = r("WAWebFbtIntlList")(
          i.map(function (e) {
            return o(
              "WAWebContactsAndGroupsGroupTitle",
            ).getContactsAndGroupsGroupTitle(e);
          }),
          "NONE",
          i.some(C) ? "SEMICOLON" : "COMMA",
        ),
        u = n.length - d;
      return c.jsxs(c.Fragment, {
        children: [
          c.jsx("div", {
            "data-testid": "contacts-and-groups-leave-groups-names",
            children:
              u > 0
                ? s._(/*BTDS*/ "", [
                    s._plural(u, "count"),
                    s._param("names", l),
                  ])
                : l,
          }),
          S(n).map(function (e) {
            var t = e.community,
              n = e.groups;
            return c.jsx(
              "div",
              {
                "data-testid": "contacts-and-groups-leave-groups-community",
                children: c.jsx(b, { community: t, groups: n }),
              },
              t.id.toString(),
            );
          }),
          c.jsx("div", {
            "data-testid": "contacts-and-groups-leave-groups-notice",
            children: s._(/*BTDS*/ ""),
          }),
          a > 0 &&
            c.jsx("div", {
              "data-testid": "contacts-and-groups-leave-groups-skipped",
              children: s._(/*BTDS*/ "", [s._plural(a, "count")]),
            }),
          t > 0 &&
            c.jsx("div", {
              "data-testid": "contacts-and-groups-leave-groups-already-left",
              children: s._(/*BTDS*/ "", [s._plural(t, "count")]),
            }),
        ],
      });
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      return (
        o("WAWebContactsAndGroupsGroupTitle").getUnnamedGroupMetadata(
          e.groupMetadata,
        ) != null
      );
    }
    function b(e) {
      var t = e.community,
        n = e.groups,
        r = t.title();
      return n.length === 1
        ? c.jsx(v, {
            communityName: r,
            groupName: o(
              "WAWebContactsAndGroupsGroupTitle",
            ).getContactsAndGroupsGroupTitle(n[0]),
          })
        : r !== ""
          ? s._(/*BTDS*/ "", [
              s._plural(n.length, "count"),
              s._param("community_name", r),
            ])
          : s._(/*BTDS*/ "", [s._plural(n.length, "count")]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e) {
      var t = e.communityName,
        n = e.groupName;
      return t !== ""
        ? s._(/*BTDS*/ "", [
            s._param("group_name", n),
            s._param("community_name", t),
          ])
        : s._(/*BTDS*/ "", [s._param("group_name", n)]);
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = (n = e.groupMetadata) == null ? void 0 : n.getParentGroupChat();
          if (r != null) {
            var o;
            t.set(r, [].concat((o = t.get(r)) != null ? o : [], [e]));
          }
        }),
        Array.from(t, function (e) {
          var t = e[0],
            n = e[1];
          return { community: t, groups: n };
        }).filter(function (e) {
          var t = e.community,
            n = e.groups;
          return R(t, n);
        })
      );
    }
    function R(e, t) {
      var n,
        r,
        o =
          (n = (r = e.groupMetadata) == null ? void 0 : r.joinedSubgroups) !=
          null
            ? n
            : [];
      return (
        o.length > 0 &&
        o.every(function (e) {
          return t.some(function (t) {
            return t.id.equals(e);
          });
        })
      );
    }
    function L(e) {
      var t = e.failedCount,
        n = e.leftCount,
        r = e.stoppedAtLimit;
      return r
        ? s._(/*BTDS*/ "", [
            s._plural(n, "leftCount"),
            s._param("failedCount", t, [0]),
          ])
        : t === 0
          ? s._(/*BTDS*/ "", [s._plural(n, "count")])
          : s._(/*BTDS*/ "", [
              s._plural(n, "leftCount"),
              s._param("failedCount", t, [0]),
            ]);
    }
    ((L.displayName = L.name + " [from " + i.id + "]"),
      (l.getLeavableGroups = m),
      (l.leaveGroupsFromContactsAndGroups = p),
      (l.leaveGroups = _));
  },
  226,
);
