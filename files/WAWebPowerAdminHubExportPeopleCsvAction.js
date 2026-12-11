__d(
  "WAWebPowerAdminHubExportPeopleCsvAction",
  [
    "fbt",
    "WAWebABProps",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebFileSaver",
    "WAWebFileSaverTypes",
    "WAWebFrontendContactGetters",
    "WAWebOrgAdminRosterUploadCsv",
    "WAWebPhoneUtils",
    "WAWebPowerAdminHubPeopleDisplayName",
    "WAWebPowerAdminHubPeopleGroupsCell.react",
    "WAWebPowerAdminHubPeoplePhoneVisibility",
    "WAWebPowerAdminHubPeopleUsernameLookup",
    "WAWebUsernameGatingUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "people",
      u = {
        isPnSharedWithMe: !1,
        learnedPnState: null,
        phoneNumber: null,
        username: null,
      };
    function c(t, n, r) {
      if (
        o("WAWebWorkFeature").isWork() ||
        !o("WAWebABProps").getABPropConfigValue("web_admin_hub") ||
        !t.length
      )
        return 0;
      var a = d(t, n, r);
      return (
        o("WAWebFileSaver").FileSaver.downloadData(
          new Blob(["\uFEFF" + a], { type: "text/csv;charset=utf-8" }),
          e,
          o("WAWebFileSaverTypes").AllowedFileExtensions.CSV,
        ),
        t.length
      );
    }
    function d(e, t, n) {
      var r = o("WAWebUsernameGatingUtils").usernameDisplayedEnabled();
      return o("WAWebOrgAdminRosterUploadCsv").getOrgAdminRosterUploadCsv(
        m(r),
        e.map(function (e) {
          return p(e, t, n, r);
        }),
      );
    }
    function m(e) {
      var t = s._(/*BTDS*/ "").toString(),
        n = s._(/*BTDS*/ "").toString(),
        r = s._(/*BTDS*/ "").toString();
      if (!e) return [t, n, r];
      var o = s._(/*BTDS*/ "").toString();
      return [t, n, o, r];
    }
    function p(e, t, n, r) {
      var a = o("WAWebContactCollection").ContactCollection.get(e.wid),
        i = _(e.wid, a),
        l = o("WAWebPowerAdminHubPeopleGroupsCell.react")
          .getPersonGroupNames(e, t)
          .map(function (e) {
            return e.name;
          })
          .join("; "),
        s = f(a, i);
      return r ? [s, i, g(e, n), l] : [s, i, l];
    }
    function _(e, t) {
      var n =
          t == null
            ? u
            : {
                isPnSharedWithMe: o(
                  "WAWebFrontendContactGetters",
                ).getIsPnSharedWithMe(t),
                learnedPnState: o(
                  "WAWebFrontendContactGetters",
                ).getLearnedPnState(t),
                phoneNumber: o("WAWebFrontendContactGetters").getPhoneNumber(t),
                username: o("WAWebFrontendContactGetters").getUsername(t),
              },
        r = o("WAWebPowerAdminHubPeoplePhoneVisibility").getPeopleVisiblePhone(
          e,
          n,
        );
      return r == null ? "" : o("WAWebPhoneUtils").formatPhone(r.user);
    }
    function f(e, t) {
      if (e == null) return t;
      var n = o("WAWebFrontendContactGetters").getFormattedNameAndType(e),
        r = o("WAWebPowerAdminHubPeopleDisplayName").getPeopleDisplayName({
          formattedName: n.displayName,
          formattedNameType: n.type,
          isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(e),
          notifyName: o("WAWebContactGetters").getNotifyName(e),
          usernameOrPhone: o(
            "WAWebFrontendContactGetters",
          ).getFormattedUsernameOrPhone(e),
        });
      return n.type ===
        o("WAWebWamEnumOppositeVisibleIdentificationType")
          .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER &&
        r === n.displayName
        ? t
        : r;
    }
    function g(e, t) {
      var n,
        r = o("WAWebPowerAdminHubPeopleUsernameLookup").getLookupLid(e);
      return r == null ? "" : (n = t.get(r)) != null ? n : "";
    }
    ((l.exportPeopleCsv = c), (l.getPeopleCsv = d));
  },
  226,
);
