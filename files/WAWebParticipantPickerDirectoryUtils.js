__d(
  "WAWebParticipantPickerDirectoryUtils",
  [
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebOrgGroupContactPolicy",
    "WAWebOrgTimelock",
    "WAWebParticipantPickerContactUtils",
    "WAWebParticipantPickerEnterTarget",
    "WAWebParticipantPickerFocus",
    "WAWebPersonRowPolicy",
    "WAWebReachoutTimelockUtils",
    "WAWebWorkDirectory.react",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      return [].concat(
        (r ? n : t).flatMap(function (e) {
          var t;
          return (t = o("WAWebContactCollection").ContactCollection.get(e)) !=
            null
            ? t
            : [];
        }),
        e,
      );
    }
    function s(e, t) {
      return t
        ? {
            selectionPresentation: "compact",
            selectedLids: o(
              "WAWebOrgGroupContactPolicy",
            ).getSelectedOrgGroupLids(e),
          }
        : {};
    }
    function u(e, t, n) {
      return babelHelpers.extends({}, e, {
        isAllowed: function (a) {
          return (
            (!n || !t.has(o("WAWebPersonRowPolicy").toPersonLid(a))) &&
            (e == null || e.isAllowed == null ? void 0 : e.isAllowed(a)) !== !1
          );
        },
      });
    }
    function c(e, t, n, r, a) {
      var i = o("WAWebPersonRowPolicy").toPersonLid(e);
      return (
        (r || a || !t.has(i)) &&
        (n == null || n.isAllowed == null ? void 0 : n.isAllowed(e)) !== !1
      );
    }
    function d(e, t) {
      var n = t.isPersonChecked,
        r = t.isPersonDisabled,
        o = t.selectedCount,
        a = t.selectionSizeLimit;
      return !r(e) && (n(e) || o < a);
    }
    function m(e, t, n) {
      return t || n ? e : null;
    }
    function p(e) {
      return e.refreshedPresentation
        ? o(
            "WAWebParticipantPickerEnterTarget",
          ).getRefreshedParticipantPickerEnterTarget({
            contacts: e.contacts,
            separateContacts: e.separateContacts,
            people: e.people,
            directoryContacts: e.directoryContacts,
            participantIds: e.participantIds,
            selectedOutContactIds: e.selectedOutContactIds,
            allowOutContacts: e.allowOutContacts,
            canSelectUnknown: e.canSelectUnknown && !e.unknownAlreadySelected,
          })
        : o(
            "WAWebParticipantPickerEnterTarget",
          ).getParticipantPickerEnterTarget({
            separateContacts: e.separateContacts,
            contacts: e.contacts,
            filteredOutContacts: e.filteredOutContacts,
            people: e.people,
            directoryContacts: e.directoryContacts,
            canSelectUnknown: e.canSelectUnknown,
          });
    }
    function _(e, t, n, r) {
      return n
        ? e.filter(function (e) {
            return L(e.lid, t, n, r);
          })
        : e;
    }
    function f(e, t) {
      var n = o("WAWebOrgGroupContactPolicy").getExistingOrgGroupContact(e),
        r = n == null ? o("WAWebApiContact").getPhoneNumber(e) : n.phoneNumber,
        a = r == null ? null : o("WAWebApiContact").getCurrentLid(r);
      return a == null || a.equals(e)
        ? { allowed: !0, existingContact: n }
        : {
            allowed: n != null && (t == null ? void 0 : t(n, e)) === !0,
            existingContact: n,
          };
    }
    function g(e, t, n, r) {
      return !n ||
        o(
          "WAWebParticipantPickerContactUtils",
        ).findSelectedParticipantPickerContact(t, e.lid) != null
        ? !1
        : !f(e.lid, r).allowed;
    }
    function h(e) {
      var t = e.directoryContact,
        n = e.isBusy,
        r = e.isDirectoryRecipientAllowed,
        o = e.participantIds,
        a = e.retainSelected,
        i = e.selectedCount,
        l = e.selectionSizeLimit;
      return a
        ? R({
            directoryContact: t,
            isBusy: n,
            isDirectoryRecipientAllowed: r,
            participantIds: o,
            selectedCount: i,
            selectionSizeLimit: l,
          })
        : S(t);
    }
    function y(e, t) {
      e: {
        var n = e;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "remove" &&
          "contactId" in n
        ) {
          var r = n.contactId;
          t.onRemove(r);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "select" &&
          "contact" in n
        ) {
          var o = n.contact;
          t.onSelect(o);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "limit"
        ) {
          t.onLimit();
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "none"
        )
          return;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    function C(e, t, n, r) {
      return n ? (t != null ? t : r) : e;
    }
    function b(e, t, n) {
      return function (r) {
        return g(r, e, t, n);
      };
    }
    function v(e) {
      return function (t, n) {
        var r = h({
          directoryContact: n,
          isBusy: e.isBusy,
          isDirectoryRecipientAllowed: e.isDirectoryRecipientAllowed,
          participantIds: e.participantIds,
          retainSelected: e.retainSelected,
          selectedCount: e.getSelectedCount(),
          selectionSizeLimit: e.selectionSizeLimit,
        });
        y(r, {
          onRemove: function (r) {
            return e.onRemove(
              r,
              o(
                "WAWebParticipantPickerFocus",
              ).shouldFocusParticipantPickerSearch(t, e.retainSelected),
            );
          },
          onSelect: function (r) {
            return e.onSelect(t, r);
          },
          onLimit: e.onLimit,
        });
      };
    }
    function S(e) {
      var t = o("WAWebWorkDirectory.react").getWorkDirectoryContactModel(e);
      return t == null ? { kind: "none" } : { kind: "select", contact: t };
    }
    function R(e) {
      var t,
        n = e.directoryContact,
        r = e.isBusy,
        a = e.isDirectoryRecipientAllowed,
        i = e.participantIds,
        l = e.selectedCount,
        s = e.selectionSizeLimit,
        u = o(
          "WAWebParticipantPickerContactUtils",
        ).findSelectedParticipantPickerContact(i, n.lid);
      if (u != null) return { kind: "remove", contactId: u };
      if (r || k(n.lid)) return { kind: "none" };
      var c = f(n.lid, a);
      if (!c.allowed) return { kind: "none" };
      if (l >= s) return { kind: "limit" };
      var d =
        (t = c.existingContact) != null
          ? t
          : o("WAWebWorkDirectory.react").getWorkDirectoryContactModel(n);
      return d == null ? { kind: "none" } : { kind: "select", contact: d };
    }
    function L(e, t, n, r) {
      return !n || (E(e, t, n) && f(e, r).allowed);
    }
    function E(e, t, n) {
      return (
        !n ||
        (o(
          "WAWebParticipantPickerContactUtils",
        ).findSelectedParticipantPickerContact(t, e) == null &&
          !k(e))
      );
    }
    function k(e) {
      return (
        o("WAWebReachoutTimelockUtils").isUserReachoutTimelockedAndVisible() &&
        !o("WAWebOrgTimelock").canMessageOrgMemberWhileTimelocked(e)
      );
    }
    ((l.getParticipantPickerDirectoryExclusions = e),
      (l.getParticipantPickerDirectoryPresentation = s),
      (l.getParticipantPickerPersonRules = u),
      (l.getParticipantPickerPersonListed = c),
      (l.isParticipantPickerPersonSelectable = d),
      (l.getParticipantPickerPersonChecked = m),
      (l.getParticipantPickerSearchEnterTarget = p),
      (l.getParticipantPickerWorkEnterCandidates = _),
      (l.getParticipantPickerDirectoryEligibility = f),
      (l.isParticipantPickerDirectoryContactDisabled = g),
      (l.getParticipantPickerDirectorySelection = h),
      (l.applyParticipantPickerDirectorySelection = y),
      (l.getParticipantPickerSearchFocusTarget = C),
      (l.getParticipantPickerDirectoryDisabledChecker = b),
      (l.getParticipantPickerWorkDirectoryClickHandler = v));
  },
  98,
);
