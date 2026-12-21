__d(
  "WAWebContactsAndGroupsDeleteContactsAction",
  [
    "fbt",
    "WAWebActionToast.react",
    "WAWebContactLogging",
    "WAWebContactUtils",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebContactsAndGroupsRequestPacers",
    "WAWebCustomerManagerGating",
    "WAWebDeleteContactAction",
    "WAWebFrontendContactGetters",
    "WAWebToastManager",
    "WDSConfirmDialog.react",
    "WDSDialogBridge",
    "err",
    "isStringNullOrEmpty",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      if (o("WAWebCustomerManagerGating").customerManagerEnabled()) return [];
      var t = e.filter(function (e) {
        return o("WAWebFrontendContactGetters").getIsMyContact(e);
      });
      return t.length <=
        o("WAWebContactsAndGroupsRequestPacers").DELETES_PER_WINDOW
        ? t
        : [];
    }
    function d(e, t, n) {
      var a = e.filter(function (e) {
          var t;
          return (
            ((t = o("WAWebContactUtils").getContactDataFromContactModel(e)) ==
            null
              ? void 0
              : t.syncToAddressbook) === !0
          );
        }).length,
        i = !1,
        l = function (a) {
          i ||
            ((i = !0),
            o("WDSDialogBridge").closeWDSDialog(),
            a && (t(), p(e, n)));
        };
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(r("WDSConfirmDialog.react"), {
          confirmLabel: s._(/*BTDS*/ ""),
          description: m(e.length, a),
          destructive: !0,
          onConfirm: function () {
            return l(!0);
          },
          onDismiss: function () {
            return l(!1);
          },
          open: !0,
          testid: "contacts-and-groups-delete-contacts-confirm",
          title: s._(/*BTDS*/ "", [s._plural(e.length, "count")]),
        }),
      );
    }
    function m(e, t) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._plural(e)])
        : t < e
          ? s._(/*BTDS*/ "", [s._plural(e)])
          : s._(/*BTDS*/ "", [s._plural(e)]);
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e, t) {
      var n = _(e.length),
        r = o("WAWebContactsAndGroupsRequestPacers").startDeleteBatch(e.length),
        a = o("WAWebContactsAndGroupsOneByOne")
          .runOneByOneForResult(
            e,
            f,
            r.pacer,
            o("WAWebContactsAndGroupsRequestPacers").deleteRateLimit.waitOut,
          )
          .finally(r.end),
        i = a.then(function (t) {
          var n = t.failedCount;
          return new (o("WAWebActionToast.react").ActionType)(
            h(e.length - n, n),
          );
        });
      (o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebActionToast.react").ActionToast, {
          initialAction: new (o("WAWebActionToast.react").ActionType)(n),
          pendingAction: i,
        }),
      ),
        a.then(t));
    }
    function _(e) {
      return e > o("WAWebContactsAndGroupsRequestPacers").getDeleteTurnsLeft()
        ? s._(/*BTDS*/ "", [s._plural(e, "count")])
        : s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    async function f(e) {
      var t = o("WAWebContactUtils").getContactDataFromContactModel(e),
        n = new (o("WAWebContactLogging").AddContactEvent)(
          o("WAWebContactLogging").ContactSourceType.ContactInfo,
          t,
        );
      try {
        await g(t);
      } catch (e) {
        throw (n.logDelete(e), e);
      }
      n.logDelete();
    }
    function g(e) {
      var t = e == null ? void 0 : e.phoneNumber;
      if (t != null)
        return o("WAWebDeleteContactAction").deleteContactAction({
          phoneNumber: t,
        });
      var n = e == null ? void 0 : e.lid,
        a = e == null ? void 0 : e.username;
      return n != null && a != null && !r("isStringNullOrEmpty")(a)
        ? o("WAWebDeleteContactAction").deleteContactAction({
            lid: n,
            username: a,
          })
        : Promise.reject(
            r("err")("the contact has no phone number or username"),
          );
    }
    function h(e, t) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._plural(e, "count")])
        : e === 0
          ? s._(/*BTDS*/ "", [s._plural(t, "count")])
          : s._(/*BTDS*/ "", [
              s._plural(e, "deletedCount"),
              s._plural(t, "notDeletedCount"),
            ]);
    }
    ((h.displayName = h.name + " [from " + i.id + "]"),
      (l.getContactsToDelete = c),
      (l.deleteContactsFromContactsAndGroups = d));
  },
  226,
);
