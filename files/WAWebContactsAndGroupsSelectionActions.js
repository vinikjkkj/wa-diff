__d(
  "WAWebContactsAndGroupsSelectionActions",
  [
    "fbt",
    "Promise",
    "WALogger",
    "WAWebAddToFavoritesAction",
    "WAWebApiContact",
    "WAWebCommunitySubgroupInviteLinkRestriction",
    "WAWebContactsAndGroupsContactName",
    "WAWebContactsAndGroupsContacts",
    "WAWebContactsAndGroupsFavoritesText",
    "WAWebContactsAndGroupsListActions",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebFbtIntlList",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupStringsAction",
    "WAWebMiscGatingUtils",
    "WAWebModalManager",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSendContactsModalLoadable",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUsernameTypes",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
    "WAWebWidFactory",
    "WDSIconIcFavorite.react",
    "WDSIconIcInfo.react",
    "WDSIconIcUnfavourite.react",
    "WDSToastImperativeHost",
    "compactMap",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    function m(e) {
      return r("compactMap")(
        e,
        o("WAWebContactsAndGroupsContacts").getContactChat,
      );
    }
    function p(e) {
      var t = e.groupMetadata;
      return (
        t != null &&
        t.participants.canAdd() &&
        !o(
          "WAWebCommunitySubgroupInviteLinkRestriction",
        ).isSubgroupAddRestrictedByParentCommunity(t)
      );
    }
    function _(e) {
      var t = e.groupMetadata;
      return t == null
        ? 0
        : Math.max(
            0,
            o("WAWebMiscGatingUtils").getGroupSizeLimit(
              o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(t),
            ) - t.participants.length,
          );
    }
    function f(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      return t.filter(function (e) {
        return (
          (r == null
            ? void 0
            : r.userIsMember(o("WAWebWidFactory").asUserWidOrThrow(e.id))) !==
          !0
        );
      });
    }
    function g(e, t) {
      return (
        e.id.isFbidBot() ||
        o("WAWebGroupMutationParticipantUtils").lookUpGroupMutationParticipant(
          e,
          t,
        ).type === "found"
      );
    }
    var h = 3,
      y = 0;
    function C(e) {
      return e.length > h
        ? o("WAWebGroupStringsAction").addPartialFailedString()
        : o("WAWebGroupStringsAction").addFailedString({
            _status: y,
            memberNames: r("WAWebFbtIntlList")(
              e.map(function (e) {
                return o(
                  "WAWebContactsAndGroupsContactName",
                ).getContactsAndGroupsShortName(e);
              }),
              r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
              r("WAWebFbtIntlList").DELIMITERS.COMMA,
            ).toString(),
            plural: e.length,
          });
    }
    function b(e, t) {
      var n = [],
        r = [];
      for (var o of e) g(o, t) ? n.push(o) : r.push(o);
      return [n, r];
    }
    function v() {
      return o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()
        ? (o("WAWebModalManager").ModalManager.open(
            d.jsx(
              o("WAWebReachoutTimelockRestrictedModalLoadable")
                .ReachoutTimelockRestrictedModalLoadable,
              {},
            ),
          ),
          !1)
        : !0;
    }
    function S(e) {
      var t = m(e);
      if (t.length !== 0) {
        o(
          "WAWebContactsAndGroupsListActions",
        ).openListsEditorForChatsFromContactsAndGroups(t);
        var n = e.length - t.length;
        n > 0 &&
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "default",
            Icon: r("WDSIconIcInfo.react"),
            message: s._(/*BTDS*/ "", [s._plural(n, "count")]),
          });
      }
    }
    function R(e) {
      return (
        e.length === 0 ||
        e.some(function (e) {
          return !E(e);
        })
      );
    }
    function L(t, a) {
      var i = t.filter(function (e) {
        return E(e) !== a;
      });
      if (i.length === 0)
        return (u || (u = n("Promise"))).resolve(
          o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(0, null),
        );
      var l = o("WAWebWamEnumFavoritesUpdateEntryPoint")
        .FAVORITES_UPDATE_ENTRY_POINT.CONTACT_INFO;
      return (
        a
          ? o("WAWebAddToFavoritesAction").addToFavoritesAction(i.map(k), {
              entryPoint: l,
              suppressToast: !0,
            })
          : o("WAWebRemoveFromFavoritesAction").removeFromFavoritesAction(
              i.flatMap(I),
              { entryPoint: l, suppressToast: !0 },
            )
      )
        .then(function () {
          var e = i.filter(function (e) {
            return E(e) !== a;
          }).length;
          return (
            e === 0 &&
              o("WDSToastImperativeHost").showWDSToast({
                testid: "toast-body",
                align: "start",
                type: "default",
                Icon: r(
                  a ? "WDSIconIcFavorite.react" : "WDSIconIcUnfavourite.react",
                ),
                message: a
                  ? o(
                      "WAWebContactsAndGroupsFavoritesText",
                    ).getAddedToFavoritesText()
                  : o(
                      "WAWebContactsAndGroupsFavoritesText",
                    ).getRemovedFromFavoritesText(),
              }),
            o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(e, null)
          );
        })
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "favoriteContactsFromContactsAndGroups: updating Favorites failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t)),
            o("WAWebToastManager").ToastManager.open(
              d.jsx(o("WAWebToast.react").Toast, {
                msg: o(
                  "WAWebContactsAndGroupsFavoritesText",
                ).getFavoritesUpdateFailedText(),
              }),
            ),
            o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(
              i.length,
              o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(t),
            )
          );
        });
    }
    function E(e) {
      var t = o("WAWebContactsAndGroupsContacts").getContactChat(e);
      return t != null
        ? o("WAWebFrontendChatGetters").getIsFavorite(t)
        : o("WAWebContactsAndGroupsContacts").isChatlessFavorite(e);
    }
    function k(e) {
      var t, n;
      return (t =
        (n = o("WAWebContactsAndGroupsContacts").getContactChat(e)) == null
          ? void 0
          : n.id) != null
        ? t
        : e.id;
    }
    function I(e) {
      var t = o("WAWebContactsAndGroupsContacts").getContactChat(e);
      return t != null
        ? [t.id]
        : o("WAWebContactsAndGroupsContacts").getStoredChatlessFavoriteIds(e);
    }
    function T(e) {
      return e.filter(x);
    }
    function D(e, t) {
      var n = T(e),
        a = e.length - n.length;
      (a > 0 &&
        o("WDSToastImperativeHost").showWDSToast({
          testid: "toast-body",
          align: "start",
          type: "default",
          Icon: r("WDSIconIcInfo.react"),
          message: s._(/*BTDS*/ "", [s._plural(a, "count")]),
        }),
        o("WAWebModalManager").ModalManager.open(
          d.jsx(o("WAWebSendContactsModalLoadable").SendContactsModalLoadable, {
            contactIds: n.map(function (e) {
              return e.id;
            }),
            onContactsSent: function (n) {
              n != null && t();
            },
          }),
        ));
    }
    function x(e) {
      var t = e.id;
      return t.isRegularUserPn() ||
        (t.isLid() &&
          o("WAWebApiContact").getPhoneNumber(
            o("WAWebWidFactory").asUserLidOrThrow(t),
          ) != null)
        ? !0
        : o("WAWebUsernameTypes").isPresentUsername(
            o("WAWebFrontendContactGetters").getUsername(e),
          );
    }
    ((l.getSelectedChats = m),
      (l.canAddMembers = p),
      (l.getRoomLeft = _),
      (l.getContactsToAdd = f),
      (l.canAddToGroup = g),
      (l.getNotAddedPeopleText = C),
      (l.partitionAddableToGroup = b),
      (l.canCreateGroupFromContactsAndGroups = v),
      (l.addContactsToListFromContactsAndGroups = S),
      (l.shouldFavoriteContacts = R),
      (l.favoriteContactsFromContactsAndGroups = L),
      (l.getShareableContacts = T),
      (l.shareContactsFromContactsAndGroups = D));
  },
  226,
);
