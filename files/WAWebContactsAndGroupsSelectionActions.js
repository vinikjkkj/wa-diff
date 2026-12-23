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
    "WAWebGroupMetadataGetters",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupStringsAction",
    "WAWebMiscGatingUtils",
    "WAWebModalManager",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSendContactsModalLoadable",
    "WAWebUsernameTypes",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
    "WAWebWamEnumOppositeVisibleIdentificationType",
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
      ).filter(function (e) {
        return !e.isLocked;
      });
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
              o("WAWebGroupMetadataGetters").getGroupType(t),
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
      return o("WAWebFrontendContactGetters").getIsContactBlocked(e)
        ? !1
        : e.id.isFbidBot() ||
            o(
              "WAWebGroupMutationParticipantUtils",
            ).lookUpGroupMutationParticipant(e, t).type === "found";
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
    function S(e, t) {
      t === void 0 && (t = []);
      var n = m(e),
        a = [].concat(n, t);
      if (a.length !== 0) {
        o(
          "WAWebContactsAndGroupsListActions",
        ).openListsEditorForChatsFromContactsAndGroups(a);
        var i = R(e);
        i > 0 &&
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "default",
            Icon: r("WDSIconIcInfo.react"),
            message: s._(/*BTDS*/ "", [s._plural(i, "count")]),
          });
      }
    }
    function R(e) {
      return e.filter(function (e) {
        return o("WAWebContactsAndGroupsContacts").getContactChat(e) == null;
      }).length;
    }
    function L(e, t) {
      return e.filter(function (e) {
        return F(e) && T(e) !== t;
      });
    }
    function E(e, t) {
      return e.filter(function (e) {
        return (
          !e.isLocked && o("WAWebFrontendChatGetters").getIsFavorite(e) !== t
        );
      });
    }
    function k(e, t) {
      t === void 0 && (t = []);
      var n = e.filter(F),
        r = t.filter(function (e) {
          return !e.isLocked;
        });
      return (
        n.length + r.length === 0 ||
        n.some(function (e) {
          return !T(e);
        }) ||
        r.some(function (e) {
          return !o("WAWebFrontendChatGetters").getIsFavorite(e);
        })
      );
    }
    function I(t, a, i) {
      i === void 0 && (i = []);
      var l = L(t, a),
        s = E(i, a);
      if (l.length + s.length === 0)
        return (u || (u = n("Promise"))).resolve(
          o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(0, null),
        );
      var c = o("WAWebWamEnumFavoritesUpdateEntryPoint")
          .FAVORITES_UPDATE_ENTRY_POINT.CONTACT_INFO,
        d = s.map(function (e) {
          return e.id;
        });
      return (
        a
          ? o("WAWebAddToFavoritesAction").addToFavoritesAction(
              [].concat(l.map(D), d),
              { entryPoint: c, suppressToast: !0 },
            )
          : o("WAWebRemoveFromFavoritesAction").removeFromFavoritesAction(
              [].concat(l.flatMap(x), d),
              { entryPoint: c, suppressToast: !0 },
            )
      )
        .then(function () {
          var e =
            l.filter(function (e) {
              return T(e) !== a;
            }).length +
            s.filter(function (e) {
              return o("WAWebFrontendChatGetters").getIsFavorite(e) !== a;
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
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "error",
              message: o(
                "WAWebContactsAndGroupsFavoritesText",
              ).getFavoritesUpdateFailedText(),
            }),
            o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(
              l.length + s.length,
              o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(t),
            )
          );
        });
    }
    function T(e) {
      var t = o("WAWebContactsAndGroupsContacts").getContactChat(e);
      return t != null
        ? o("WAWebFrontendChatGetters").getIsFavorite(t)
        : o("WAWebContactsAndGroupsContacts").isChatlessFavorite(e);
    }
    function D(e) {
      var t, n;
      return (t =
        (n = o("WAWebContactsAndGroupsContacts").getContactChat(e)) == null
          ? void 0
          : n.id) != null
        ? t
        : e.id;
    }
    function x(e) {
      var t = o("WAWebContactsAndGroupsContacts").getContactChat(e);
      return t != null
        ? [t.id]
        : o("WAWebContactsAndGroupsContacts").getStoredChatlessFavoriteIds(e);
    }
    function $(e) {
      return e.filter(N);
    }
    function P(e, t) {
      var n = $(e),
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
            contactOptions: n.map(M),
            onContactsSent: function (n) {
              n != null && t();
            },
          }),
        ));
    }
    function N(e) {
      var t = M(e),
        n = t.includePhoneNumber,
        r = t.includeUsername;
      return n || r;
    }
    function M(e) {
      return {
        includePhoneNumber: A(e) && w(e),
        includeUsername: o("WAWebUsernameTypes").isPresentUsername(
          o("WAWebFrontendContactGetters").getUsername(e),
        ),
      };
    }
    function w(e) {
      return (
        o("WAWebFrontendContactGetters").getIsPnSharedWithMe(e) ||
        (o("WAWebFrontendContactGetters").getFormattedUsernameOrPhoneAndType(e)
          .type !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.USERNAME &&
          !o("WAWebFrontendContactGetters").getIsUsernameContact(e))
      );
    }
    function A(e) {
      var t = e.id;
      return (
        t.isRegularUserPn() ||
        (t.isLid() &&
          o("WAWebApiContact").getPhoneNumber(
            o("WAWebWidFactory").asUserLidOrThrow(t),
          ) != null)
      );
    }
    function F(e) {
      var t;
      return (
        ((t = o("WAWebContactsAndGroupsContacts").getContactChat(e)) == null
          ? void 0
          : t.isLocked) !== !0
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
      (l.countContactsWithoutChat = R),
      (l.getContactsToFavorite = L),
      (l.getGroupsToFavorite = E),
      (l.shouldFavoriteContacts = k),
      (l.favoriteContactsFromContactsAndGroups = I),
      (l.getShareableContacts = $),
      (l.shareContactsFromContactsAndGroups = P));
  },
  226,
);
