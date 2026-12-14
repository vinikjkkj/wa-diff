__d(
  "WAWebCustomerManagerExportData",
  [
    "WAWebApiContact",
    "WAWebCustomerContactResolver",
    "WAWebCustomerManagerChatResolver",
    "WAWebFrontendContactGetters",
    "WAWebLabelCollection",
    "WAWebListItemParentType",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      n === void 0 && (n = new Map());
      var r = u();
      return e.map(function (e) {
        var o;
        return s(e, t, (o = n.get(String(e.chatJid))) != null ? o : [], r);
      });
    }
    function s(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u = String(e.chatJid),
        m = o("WAWebWidFactory").createWid(u),
        g = o("WAWebCustomerContactResolver").resolveCustomerContact(m),
        h = c(u, m),
        y = Array.from(
          new Set(
            [].concat(
              d(r, o("WAWebListItemParentType").LabelItemParentType.Chat, h),
              (a = g == null ? void 0 : g.labels) != null ? a : [],
              d(r, o("WAWebListItemParentType").LabelItemParentType.Contact, h),
            ),
          ),
        ),
        C = y.flatMap(function (e) {
          var t,
            n =
              (t = o("WAWebLabelCollection").LabelCollection.get(e)) == null
                ? void 0
                : t.name;
          return n != null ? [_(n)] : [];
        });
      return {
        displayName:
          g != null
            ? o("WAWebFrontendContactGetters").getContactDisplayName(g)
            : "",
        phone:
          g != null
            ? p(
                o("WAWebFrontendContactGetters").getFormattedPhoneAndType(g)
                  .displayName,
              )
            : "",
        username: g != null ? f(g) : "",
        email: e.email,
        leadStage: e.leadStage,
        acquisitionSource: e.acquisitionSource,
        notes: (i = t.get(u)) != null ? i : null,
        birthday: e.birthday,
        birthdayIso: e.birthdayIso,
        lastOrderDescription: e.lastOrderDescription,
        lastMessage:
          (l =
            (s = o(
              "WAWebCustomerManagerChatResolver",
            ).resolveCustomerManagerChat(e.chatJid)) == null
              ? void 0
              : s.t) != null
            ? l
            : null,
        address: e.address,
        altPhoneNumbers:
          e.altPhoneNumbers != null ? p(e.altPhoneNumbers) : null,
        lists: C,
        createdAt: e.createdAt,
        modifiedAt: e.modifiedAt,
        customFieldValues: n,
      };
    }
    function u() {
      var e = new Map();
      for (var t of o("WAWebLabelCollection").LabelCollection.getModelsArray())
        for (var n of t.labelItemCollection.getModelsArray()) {
          var r = m(n.parentType, n.parentId),
            a = e.get(r);
          a != null ? a.push(t.id) : e.set(r, [t.id]);
        }
      return e;
    }
    function c(e, t) {
      if (!t.isUser()) return [e];
      var n = o("WAWebWidFactory").asUserWidOrThrow(t),
        r = n.isLid()
          ? o("WAWebApiContact").getPnIfLidIsLatestMapping(n)
          : o("WAWebApiContact").getCurrentLid(n);
      return r != null ? [e, r.toString()] : [e];
    }
    function d(e, t, n) {
      return n.flatMap(function (n) {
        var r;
        return (r = e.get(m(t, n))) != null ? r : [];
      });
    }
    function m(e, t) {
      return e + ":" + t;
    }
    function p(e) {
      return e.replace(/\+(?=\d)/g, "");
    }
    function _(e) {
      return e.replace(
        /^[\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]+|[\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]+$/g,
        "",
      );
    }
    function f(e) {
      var t = o("WAWebFrontendContactGetters").getUsername(e);
      return o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
        o("WAWebUsernameTypes").isPresentUsername(t)
        ? o("WAWebUsernameTypes").serializeUsername(t)
        : "";
    }
    l.buildCustomerExportRecords = e;
  },
  98,
);
