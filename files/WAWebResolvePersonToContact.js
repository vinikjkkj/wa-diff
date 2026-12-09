__d(
  "WAWebResolvePersonToContact",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebContactModel",
    "WAWebFrontendContactGetters",
    "WAWebOrgMemberContactName",
    "WAWebOrgMemberLidEligibility",
    "WAWebPersonRowPolicy",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(t, n, r) {
      if (!o("WAWebPersonRowPolicy").isPersonRowAllowed(t, n)) return null;
      var a =
        r != null ? r : o("WAWebPersonRowPolicy").getExistingPersonContact(t);
      if (a != null) return (g(a, t), a);
      var i = o("WAWebWidFactory").createUserLidOrThrow(t.lid, "lid"),
        l = m(i, t);
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-contact] created a contact for a picked member phone=",
              " username=",
              "",
            ])),
          String(l.phoneNumber != null),
          String(l.username != null),
        ),
        o("WAWebContactCollection").ContactCollection.gadd(
          babelHelpers.extends({ id: i }, l),
        )
      );
    }
    function d(e, t, n) {
      var r = [],
        a = new Map();
      for (var i of e) {
        var l;
        if (o("WAWebPersonRowPolicy").isPersonRowAllowed(i, t)) {
          var u =
            (l = n == null ? void 0 : n(i)) != null
              ? l
              : o("WAWebPersonRowPolicy").getExistingPersonContact(i);
          if (u != null) {
            (g(u, i), r.push(u));
            continue;
          }
          var c = o("WAWebWidFactory").createUserLidOrThrow(i.lid, "lid");
          (a.has(c) || a.set(c, babelHelpers.extends({ id: c }, m(c, i))),
            r.push(c));
        }
      }
      return (
        a.size > 0 &&
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-contact] created contacts for picked members count=",
                "",
              ])),
            a.size,
          ),
          o("WAWebContactCollection").ContactCollection.add(
            Array.from(a.values()),
            { merge: !0 },
          )),
        p(r)
      );
    }
    function m(e, t) {
      var n,
        r =
          (n = t.member) != null
            ? n
            : o("WAWebOrgMemberContactName").getKnownOrgMember(e);
      return r == null
        ? {
            phoneNumber: o("WAWebApiContact").getPnIfLidIsLatestMapping(e),
            username: null,
          }
        : y(e, r);
    }
    function p(e) {
      var t = [];
      for (var n of e) {
        var a =
          n instanceof r("WAWebContactModel")
            ? n
            : o("WAWebContactCollection").ContactCollection.get(n);
        a != null && t.push(a);
      }
      return t;
    }
    function _(e, t) {
      var n = o("WAWebContactCollection").ContactCollection.get(e);
      return n != null
        ? { phoneNumber: n.phoneNumber, username: h(n, t) }
        : y(e, t);
    }
    function f(e) {
      var t = o("WAWebOrgMemberLidEligibility").getWAWebOrgMemberLid(e),
        n = o("WAWebOrgMemberContactName").getKnownOrgMember(e);
      return t == null || n == null ? null : y(t, n);
    }
    function g(e, t) {
      var n,
        r =
          (n = t.member) != null
            ? n
            : o("WAWebOrgMemberContactName").getKnownOrgMember(
                o("WAWebPersonRowPolicy").toPersonLid(t),
              );
      e.username == null &&
        (r == null ? void 0 : r.username) != null &&
        !o("WAWebFrontendContactGetters").getIsMyContact(e) &&
        e.set({ username: r.username });
    }
    function h(e, t) {
      var n;
      return o("WAWebFrontendContactGetters").getIsMyContact(e)
        ? e.username
        : (n = e.username) != null
          ? n
          : t.username;
    }
    function y(e, t) {
      var n;
      return {
        phoneNumber:
          (n = o("WAWebApiContact").getPnIfLidIsLatestMapping(e)) != null
            ? n
            : C(e, t.phoneNumber),
        username: t.username,
      };
    }
    function C(e, t) {
      var n,
        a = (n = t == null ? void 0 : t.replace(/\D/g, "")) != null ? n : "";
      if (a === "") return null;
      var i;
      try {
        i = o("WAWebWidFactory").createUserWidOrThrow(a + "@c.us");
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-search] unparseable directory phone number",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-member-bad-phone-number"),
          null
        );
      }
      var l = o("WAWebApiContact").getCurrentLid(i);
      return l == null || l.equals(e) ? i : null;
    }
    ((l.resolvePersonToContact = c),
      (l.resolvePeopleToContacts = d),
      (l.getOrgMemberIdentifiers = _),
      (l.getKnownOrgMemberIdentifiers = f));
  },
  98,
);
