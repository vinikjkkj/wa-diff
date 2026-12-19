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
      return f({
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
      return (t = f(e)) != null ? t : e.displayName;
    }
    function c(e) {
      var t = new Map(
        e.map(function (e) {
          var t;
          return [e, (t = g(e)) != null ? t : e];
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
            ((t = (r = y(e.id, e.phoneNumber)) == null ? void 0 : r.user) !=
            null
              ? t
              : ""
            ).includes(a))
        );
      });
    }
    async function m(e) {
      var t = await o("WAWebAudienceResolver").resolveAudienceExpression(e);
      return p(t.length);
    }
    function p(e) {
      return (
        e >= o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS &&
        e <= o("WAWebBizBroadcastRecipientLimitCommon").getRecipientLimit()
      );
    }
    function _(e) {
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
    function f(e) {
      var t = e.id,
        n = e.name,
        r = e.phoneNumber,
        o = b(n);
      if (o != null) return o;
      var a = h(t, r);
      return a == null ? null : C(a);
    }
    function g(e) {
      return C(e) != null ? e : h(e.id, e.phoneNumber);
    }
    function h(e, t) {
      if (!e.isLid()) return null;
      var n = y(e, t),
        r =
          n == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(n);
      return r != null && C(r) != null ? r : null;
    }
    function y(e, t) {
      return e.isLid()
        ? t != null
          ? t
          : o("WAWebApiContact").getAlternateUserWid(e)
        : e;
    }
    function C(e) {
      return b(o("WAWebContactGetters").getName(e));
    }
    function b(e) {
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
      (l.isSuggestedAudienceCountEligible = p),
      (l.getContactByUserId = _));
  },
  98,
);
