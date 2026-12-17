__d(
  "WAWebGroupMemberAddingUserJourneyLogger",
  [
    "WARandomHex",
    "WATimeUtils",
    "WAWebBotUtils",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupMemberAddingUserJourneyWamEvent",
    "WAWebGroupMemberSuggestions",
    "WAWebUnifiedSession",
    "WAWebWamEnumGroupMemberAddingActionType",
    "WAWebWamEnumGroupMemberAddingMemberType",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e) {
        var t = e.entryPoint,
          n = e.isAdmin,
          r = e.uiSurface,
          a =
            r === void 0
              ? o("WAWebWamEnumTsSurface").TS_SURFACE
                  .GROUP_MEMBER_ADD_EXISTING_GROUP
              : r;
        ((this.$1 = o("WARandomHex").randomHex(16)),
          (this.$4 = o(
            "WAWebGroupMemberSuggestions",
          ).NO_GROUP_MEMBER_SUGGESTIONS),
          (this.$5 = !1),
          (this.$2 = t),
          (this.$3 = n),
          (this.$6 = a));
      }
      var t = e.prototype;
      return (
        (t.contactsPickerOpened = function () {
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACTS_PICKER_OPENED,
          });
        }),
        (t.contactsLoaded = function (t) {
          var e = t.offersOwnMuseAgent,
            n = t.suggestions,
            r = t.suggestionsEnabled;
          ((this.$4 = n),
            (this.$5 = r),
            this.$7({
              groupMemberAddingActionType: o(
                "WAWebWamEnumGroupMemberAddingActionType",
              ).GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACTS_LOADED,
              groupMemberAddingMemberType: e
                ? o("WAWebWamEnumGroupMemberAddingMemberType")
                    .GROUP_MEMBER_ADDING_MEMBER_TYPE.MUSE_AGENT
                : d(n.contacts),
              suggestedContactsCount: n.contacts.length,
            }));
        }),
        (t.contactSelectionChanged = function (t) {
          var e = t.contact,
            n = t.selected,
            r = this.$4,
            a = r.contacts,
            i = r.frequentContacts,
            l = r.recentContacts,
            d = a.indexOf(e),
            m =
              this.$5 &&
              o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(e.id);
          this.$7({
            groupMemberAddingActionType: s({
              isSuggested: d !== -1 || m,
              selected: n,
            }),
            frequentlyContactedIndex: u(i, e),
            groupMemberAddingMemberType: c([e]),
            recentlyContactedIndex: u(l, e),
            suggestedContactsCount: a.length,
            suggestedContactsIndex: d,
          });
        }),
        (t.addButtonClicked = function (t) {
          var e = t.selectedContacts;
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE.GROUP_MEMBER_ADD_BUTTON_CLICKED,
            groupMemberAddingMemberType: c(e),
            selectedMemberCnt: e.length,
          });
        }),
        (t.backButtonClicked = function (t) {
          var e = t.selectedContacts;
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE
              .MEMBER_SELECTOR_BACK_BUTTON_CLICKED,
            groupMemberAddingMemberType: d(e),
          });
        }),
        (t.discardDialogShown = function () {
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE
              .MEMBER_SELECTOR_BACK_DISCARD_CONFIRM_DIALOG_SHOWN,
          });
        }),
        (t.discardDialogDiscardClicked = function () {
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE
              .MEMBER_SELECTOR_BACK_DISCARD_CONFIRM_DIALOG_DISCARD_CLICKED,
          });
        }),
        (t.discardDialogCancelClicked = function () {
          this.$7({
            groupMemberAddingActionType: o(
              "WAWebWamEnumGroupMemberAddingActionType",
            ).GROUP_MEMBER_ADDING_ACTION_TYPE
              .MEMBER_SELECTOR_BACK_DISCARD_CONFIRM_DIALOG_CANCEL_CLICKED,
          });
        }),
        (t.$7 = function (t) {
          var e;
          new (o(
            "WAWebGroupMemberAddingUserJourneyWamEvent",
          ).GroupMemberAddingUserJourneyWamEvent)(
            babelHelpers.extends({}, t, {
              groupAddMemberEntryPoint: this.$2,
              isAdmin: this.$3,
              uiSurface: this.$6,
              unifiedSessionId:
                (e = o(
                  "WAWebUnifiedSession",
                ).UnifiedSessionManager.getSessionId()) != null
                  ? e
                  : void 0,
              userJourneyEventMs: o("WATimeUtils").unixTimeMs(),
              userJourneyFunnelId: this.$1,
            }),
          ).commit();
        }),
        e
      );
    })();
    function s(e) {
      var t = e.isSuggested,
        n = e.selected;
      return t
        ? n
          ? o("WAWebWamEnumGroupMemberAddingActionType")
              .GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACT_SUGGESTED_CLICKED
          : o("WAWebWamEnumGroupMemberAddingActionType")
              .GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACT_SUGGESTED_UNCLICKED
        : n
          ? o("WAWebWamEnumGroupMemberAddingActionType")
              .GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACT_NOT_SUGGESTED_CLICKED
          : o("WAWebWamEnumGroupMemberAddingActionType")
              .GROUP_MEMBER_ADDING_ACTION_TYPE.CONTACT_NOT_SUGGESTED_UNCLICKED;
    }
    function u(e, t) {
      var n = e.indexOf(t);
      return n === -1 ? void 0 : n;
    }
    function c(e) {
      return e.some(function (e) {
        return o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(
          e.id,
        );
      })
        ? o("WAWebWamEnumGroupMemberAddingMemberType")
            .GROUP_MEMBER_ADDING_MEMBER_TYPE.MUSE_AGENT
        : d(e);
    }
    function d(e) {
      var t;
      return (t = e
        .map(function (e) {
          return m(e);
        })
        .find(function (e) {
          return (
            e !==
            o("WAWebWamEnumGroupMemberAddingMemberType")
              .GROUP_MEMBER_ADDING_MEMBER_TYPE.WA_USER
          );
        })) != null
        ? t
        : o("WAWebWamEnumGroupMemberAddingMemberType")
            .GROUP_MEMBER_ADDING_MEMBER_TYPE.WA_USER;
    }
    function m(e) {
      return o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e.id)
        ? o("WAWebWamEnumGroupMemberAddingMemberType")
            .GROUP_MEMBER_ADDING_MEMBER_TYPE.TEE_BOT
        : o("WAWebBotUtils").isMetaAiBot(e.id)
          ? o("WAWebWamEnumGroupMemberAddingMemberType")
              .GROUP_MEMBER_ADDING_MEMBER_TYPE.OPEN_META_AI
          : o("WAWebWamEnumGroupMemberAddingMemberType")
              .GROUP_MEMBER_ADDING_MEMBER_TYPE.WA_USER;
    }
    l.default = e;
  },
  98,
);
