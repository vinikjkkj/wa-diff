__d(
  "WAWebBizBroadcastsRecipientUtils",
  [
    "WAJids",
    "WAWebApiContact",
    "WAWebAudienceResolver",
    "WAWebBizBroadcastRecipientLimitCommon",
    "WAWebContactCollection",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return _({
        id: e.id,
        name: o("WAWebContactGetters").getName(e),
        phoneNumber: e.phoneNumber,
      });
    }
    function s(e) {
      return u({
        displayName: o("WAWebFrontendContactGetters").getDisplayName(e),
        id: e.id,
        name: o("WAWebContactGetters").getName(e),
        phoneNumber: e.phoneNumber,
      });
    }
    function u(e) {
      var t;
      return (t = _(e)) != null ? t : e.displayName;
    }
    function c(e) {
      var t = new Map(
        e.map(function (e) {
          var t;
          return [e, (t = f(e)) != null ? t : e];
        }),
      );
      return [].concat(e).sort(function (e, n) {
        var r, a;
        return o("WAWebContactComparator").ContactComparator(
          (r = t.get(e)) != null ? r : e,
          (a = t.get(n)) != null ? a : n,
        );
      });
    }
    function d(e, t, n) {
      n === void 0 && (n = !1);
      var r = t.trim();
      if (r === "") return e;
      var o = r.toLowerCase(),
        a = r.replace(/\D/g, "");
      return e.filter(function (e) {
        var t, r;
        return (
          (!n && s(e).toLowerCase().includes(o)) ||
          (a !== "" &&
            ((t = (r = h(e.id, e.phoneNumber)) == null ? void 0 : r.user) !=
            null
              ? t
              : ""
            ).includes(a))
        );
      });
    }
    async function m(e) {
      var t = await o("WAWebAudienceResolver").resolveAudienceExpression(e),
        n = t.length;
      return (
        n >= o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS &&
        n <= o("WAWebBizBroadcastRecipientLimitCommon").getRecipientLimit()
      );
    }
    function p(e) {
      try {
        var t,
          n = o("WAWebWidFactory").createUserWidOrThrow(
            o("WAJids").toLidUserJid(e),
          ),
          r = o("WAWebContactCollection").ContactCollection.get(n);
        if (r != null) return r;
        var a = o("WAWebWidFactory").createUserWidOrThrow(
          o("WAJids").toPhoneUserJid(e),
        );
        return (t = o("WAWebContactCollection").ContactCollection.get(a)) !=
          null
          ? t
          : null;
      } catch (e) {
        return null;
      }
    }
    function _(e) {
      var t = e.id,
        n = e.name,
        r = e.phoneNumber,
        o = C(n);
      if (o != null) return o;
      var a = g(t, r);
      return a == null ? null : y(a);
    }
    function f(e) {
      return y(e) != null ? e : g(e.id, e.phoneNumber);
    }
    function g(e, t) {
      if (!e.isLid()) return null;
      var n = h(e, t),
        r =
          n == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(n);
      return r != null && y(r) != null ? r : null;
    }
    function h(e, t) {
      return e.isLid()
        ? t != null
          ? t
          : o("WAWebApiContact").getAlternateUserWid(e)
        : e;
    }
    function y(e) {
      return C(o("WAWebContactGetters").getName(e));
    }
    function C(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    ((l.MIN_RECIPIENTS = o(
      "WAWebBizBroadcastRecipientLimitCommon",
    ).MIN_RECIPIENTS),
      (l.getRecipientLimit = o(
        "WAWebBizBroadcastRecipientLimitCommon",
      ).getRecipientLimit),
      (l.getSavedRecipientName = e),
      (l.getRecipientPickerDisplayName = s),
      (l.getRecipientPickerDisplayNameFor = u),
      (l.sortByRecipientPickerName = c),
      (l.filterByRecipientPickerQuery = d),
      (l.isPredicateEligibleForSuggestedCard = m),
      (l.getContactByUserId = p));
  },
  98,
);
