__d(
  "WAWebCustomerProfileToCustomerData",
  [
    "WATimeUtils",
    "WAWebContactType",
    "WAWebCustomerDataCollection",
    "WAWebCustomerDataModel",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        t === void 0 && (t = e.leadStage),
        new (o("WAWebCustomerDataModel").CustomerData)(p(e, t))
      );
    }
    function s(e, t, n) {
      var r,
        a,
        i = t == null ? _(e) : p(t, t.leadStage);
      return new (o("WAWebCustomerDataModel").CustomerData)(
        n == null
          ? i
          : babelHelpers.extends({}, i, {
              address: (r = i.address) != null ? r : n.address,
              altPhoneNumbers: n.altPhoneNumbers,
              birthday: (a = i.birthday) != null ? a : n.birthday,
              createdAt: n.createdAt,
            }),
      );
    }
    function u(e, t) {
      return new (o("WAWebCustomerDataModel").CustomerData)({
        acquisitionSource: e.acquisitionSource,
        address: e.address,
        altPhoneNumbers: e.altPhoneNumbers,
        birthday: e.birthday,
        birthdayIso: e.birthdayIso,
        chatJid: e.chatJid,
        contactType: e.contactType,
        createdAt: e.createdAt,
        email: e.email,
        id: String(e.id),
        lastOrder: e.lastOrder,
        lastOrderDescription: e.lastOrderDescription,
        leadStage: t,
        modifiedAt: e.modifiedAt,
      });
    }
    function c(e) {
      var t = o(
        "WAWebCustomerDataCollection",
      ).CustomerDataCollection.maybeGetCustomerDataByChatJid(e.chatJid);
      return d(
        e,
        t == null
          ? null
          : {
              address: t.address,
              altPhoneNumbers: t.altPhoneNumbers,
              birthday: t.birthday,
              createdAt: t.createdAt,
            },
      );
    }
    function d(e, t) {
      var n, r;
      return t == null
        ? e
        : new (o("WAWebCustomerDataModel").CustomerData)({
            acquisitionSource: e.acquisitionSource,
            address: (n = e.address) != null ? n : t.address,
            altPhoneNumbers: t.altPhoneNumbers,
            birthday: (r = e.birthday) != null ? r : t.birthday,
            birthdayIso: e.birthdayIso,
            chatJid: e.chatJid,
            contactType: e.contactType,
            createdAt: t.createdAt,
            email: e.email,
            id: e.id,
            lastOrder: e.lastOrder,
            lastOrderDescription: e.lastOrderDescription,
            leadStage: e.leadStage,
            modifiedAt: e.modifiedAt,
          });
    }
    function m(e) {
      return new (o("WAWebCustomerDataModel").CustomerData)(_(e));
    }
    function p(e, t) {
      return {
        acquisitionSource: e.acquisitionSource,
        address: e.address,
        altPhoneNumbers: null,
        birthday: e.birthday,
        birthdayIso: e.birthdayIso,
        chatJid: e.chatJid,
        contactType: o("WAWebContactType").ContactType.CUSTOMER,
        createdAt: e.modifiedAt,
        email: e.email,
        id: String(e.chatJid),
        lastOrderDescription: e.lastOrderDescription,
        leadStage: t,
        modifiedAt: e.modifiedAt,
      };
    }
    function _(e) {
      var t = o("WATimeUtils").castToUnixTime(0);
      return {
        acquisitionSource: null,
        address: null,
        altPhoneNumbers: null,
        birthday: null,
        birthdayIso: null,
        chatJid: e,
        contactType: o("WAWebContactType").ContactType.NONE,
        createdAt: t,
        email: null,
        id: String(e),
        lastOrder: null,
        lastOrderDescription: null,
        leadStage: null,
        modifiedAt: t,
      };
    }
    ((l.customerDataFromProfileRecord = e),
      (l.customerDataForContact = s),
      (l.customerDataWithLeadStage = u),
      (l.withClientOnlyFields = c),
      (l.withClientOnlyFieldsSnapshot = d),
      (l.emptyCustomerData = m));
  },
  98,
);
