__d(
  "WAWebQueryBusinessProfileJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAWap",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebCommonParsersParseBusinessProfile",
    "WAWebCommsWapMd",
    "WAWebJidToWid",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "cr:17537",
    "cr:35113",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WADeprecatedWapParser"))(
      "businessProfileResponse",
      function (e) {
        (e.assertTag("iq"), e.assertFromServer());
        var t = e.child("business_profile"),
          n = [];
        return (
          t.forEachChildWithTag("profile", function (e) {
            var t,
              a = o("WAWebJidToWid").jidWithTypeToWid(e.attrJidWithType("jid")),
              i = e.attrString("tag"),
              l =
                (t = e.maybeChild("aea_account_type")) == null
                  ? void 0
                  : t.maybeAttrString("value"),
              s = r("WAWebCommonParsersParseBusinessProfile")(e);
            Object.keys(s).length
              ? n.push({ wid: a, tag: i, profile: s, aeaAccountType: l })
              : n.push({ wid: a, tag: i, aeaAccountType: l });
          }),
          n
        );
      },
    );
    async function s(t, r) {
      var a,
        i = u(t),
        l = i.requestedEntries,
        s = i.wireUsers,
        c = (a = o("WAWap")).wap(
          "iq",
          {
            to: a.S_WHATSAPP_NET,
            xmlns: "w:biz",
            id: a.generateId(),
            type: "get",
          },
          a.wap(
            "business_profile",
            { v: a.INT(r) },
            s.map(function (e) {
              return o("WAWap").wap("profile", {
                jid: o("WAWebCommsWapMd").USER_JID(e.wid),
                tag:
                  e.tag != null ? o("WAWap").INT(e.tag) : o("WAWap").DROP_ATTR,
              });
            }),
          ),
        ),
        d = await o("WADeprecatedSendIq").deprecatedSendIq(c, e);
      if (d.success) {
        var m = l == null ? d.result : p(d.result, l);
        return (
          n("cr:17537") == null ||
            n("cr:17537").observeAeaBusinessAccountTypes(m),
          m
        );
      } else
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(d.errorCode);
    }
    function u(e) {
      var t = r("justknobx")._("9175"),
        n = e.map(function (e) {
          return { user: e, wireWid: c(e.wid, t) };
        });
      if (
        n.every(function (e) {
          var t = e.user,
            n = e.wireWid;
          return n.equals(t.wid);
        })
      )
        return { wireUsers: e, requestedEntries: null };
      var o = n.some(function (e) {
          var t = e.wireWid;
          return d(t);
        }),
        a = n.some(function (e) {
          var t = e.wireWid;
          return m(t);
        });
      if (o && a) return { wireUsers: e, requestedEntries: null };
      var i = new Map(),
        l = [];
      for (var s of n) {
        var u = s.user,
          p = s.wireWid,
          _ = p.toString();
        l.push({ wid: u.wid, wireKey: _ });
        var f = i.get(_);
        f != null
          ? f.tag !== u.tag && (f.tag = void 0)
          : i.set(_, { wid: p, tag: u.tag });
      }
      return { wireUsers: Array.from(i.values()), requestedEntries: l };
    }
    function c(e, t) {
      if (e.isHosted()) return e;
      if (!e.isRegularUserPn())
        return (
          e.isPnBot() &&
            (n("cr:35113") == null ||
              n("cr:35113").incr("web.biz_profile.peer_pn_fallback.pn_bot")),
          e
        );
      if (o("WAWebUserUtils").isMePnUser(e)) {
        var r;
        return t && (r = o("WAWebUserUtils").getMaybeMeLidUser()) != null
          ? r
          : e;
      }
      var a = o("WAWebApiContact").getCurrentLid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
      return a != null
        ? a
        : (n("cr:35113") == null ||
            n("cr:35113").incr("web.biz_profile.peer_pn_fallback.unmapped"),
          e);
    }
    function d(e) {
      return (e.isRegularUserPn() || e.isPnBot()) && !e.isHostedLid();
    }
    function m(e) {
      return e.isLid() || e.isHostedLid();
    }
    function p(e, t) {
      var n = new Map();
      for (var r of e) n.set(r.wid.toString(), r);
      var o = new Set(),
        a = [];
      for (var i of t) {
        var l = i.wid,
          s = i.wireKey;
        {
          var u = n.get(s);
          u != null &&
            (o.add(s),
            a.push(
              l.equals(u.wid) ? u : babelHelpers.extends({}, u, { wid: l }),
            ));
        }
      }
      for (var c of e) o.has(c.wid.toString()) || a.push(c);
      return a;
    }
    l.default = s;
  },
  98,
);
