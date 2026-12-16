__d(
  "WAWebBizBroadcastProContactRecipientUtils",
  [
    "WAWebBizBroadcastsRecipientUtils",
    "WAWebContactCollection",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebLidMigrationUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.flatMap(function (e) {
        var t;
        return (t = o("WAWebContactCollection").ContactCollection.get(e)) !=
          null
          ? t
          : [];
      });
    }
    function s(e, t) {
      var n = [];
      for (var r of e) {
        var a = o("WAWebBizBroadcastsRecipientUtils").getContactByUserId(r);
        if (a != null) {
          var i = c(a);
          i != null &&
            n.push(babelHelpers.extends({}, d(a, t), { phone: i.user }));
        }
      }
      return n;
    }
    function u(e) {
      return c(e) != null;
    }
    function c(e) {
      return o("WAWebLidMigrationUtils").toPn(e.id);
    }
    function d(e, t) {
      if (t) return { first_name: null, last_name: null };
      var n = o("WAWebBizBroadcastsRecipientUtils").getSavedRecipientName(e);
      if (n == null) return { first_name: null, last_name: null };
      var r = o("WAWebContactImportTemplateParsingUtils").splitFullName(n),
        a = r.firstName,
        i = r.lastName;
      return { first_name: a, last_name: i === "" ? null : i };
    }
    ((l.resolveRecipientContacts = e),
      (l.toAudienceRecipientsFromContactIds = s),
      (l.hasRecipientPhone = u));
  },
  98,
);
