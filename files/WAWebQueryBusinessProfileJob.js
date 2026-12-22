__d(
  "WAWebQueryBusinessProfileJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAWap",
    "WAWebAeaModuleLoadObserver",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebCommonParsersParseBusinessProfile",
    "WAWebCommsWapMd",
    "WAWebJidToWid",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "cr:17537",
    "cr:35113",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "BusinessAccountType",
        function () {
          return n("cr:17537");
        },
      ),
      s = new (r("WADeprecatedWapParser"))("businessProfileResponse", function (
        e,
      ) {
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
      });
    async function u(t, n) {
      var r,
        a = c(t),
        i = a.requestedEntries,
        l = a.wireUsers,
        u = (r = o("WAWap")).wap(
          "iq",
          {
            to: r.S_WHATSAPP_NET,
            xmlns: "w:biz",
            id: r.generateId(),
            type: "get",
          },
          r.wap(
            "business_profile",
            { v: r.INT(n) },
            l.map(function (e) {
              return o("WAWap").wap("profile", {
                jid: o("WAWebCommsWapMd").USER_JID(e.wid),
                tag:
                  e.tag != null ? o("WAWap").INT(e.tag) : o("WAWap").DROP_ATTR,
              });
            }),
          ),
        ),
        d = await o("WADeprecatedSendIq").deprecatedSendIq(u, s);
      if (d.success) {
        var m,
          p = i == null ? d.result : _(d.result, i);
        return ((m = e()) == null || m.observeAeaBusinessAccountTypes(p), p);
      } else
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(d.errorCode);
    }
    function c(e) {
      var t = e.map(function (e) {
        return { user: e, wireWid: d(e.wid) };
      });
      if (
        t.every(function (e) {
          var t = e.user,
            n = e.wireWid;
          return n.equals(t.wid);
        })
      )
        return { wireUsers: e, requestedEntries: null };
      var n = t.some(function (e) {
          var t = e.wireWid;
          return m(t);
        }),
        r = t.some(function (e) {
          var t = e.wireWid;
          return p(t);
        });
      if (n && r) return { wireUsers: e, requestedEntries: null };
      var o = new Map(),
        a = [];
      for (var i of t) {
        var l = i.user,
          s = i.wireWid,
          u = s.toString();
        a.push({ wid: l.wid, wireKey: u });
        var c = o.get(u);
        c != null
          ? c.tag !== l.tag && (c.tag = void 0)
          : o.set(u, { wid: s, tag: l.tag });
      }
      return { wireUsers: Array.from(o.values()), requestedEntries: a };
    }
    function d(e) {
      if (e.isHosted()) return e;
      if (!e.isRegularUserPn())
        return (
          e.isPnBot() &&
            (n("cr:35113") == null ||
              n("cr:35113").incr("web.biz_profile.peer_pn_fallback.pn_bot")),
          e
        );
      if (o("WAWebUserUtils").isMePnUser(e)) {
        var t;
        return (t = o("WAWebUserUtils").getMaybeMeLidUser()) != null ? t : e;
      }
      var r = o("WAWebApiContact").getCurrentLid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
      return r != null
        ? r
        : (n("cr:35113") == null ||
            n("cr:35113").incr("web.biz_profile.peer_pn_fallback.unmapped"),
          e);
    }
    function m(e) {
      return (e.isRegularUserPn() || e.isPnBot()) && !e.isHostedLid();
    }
    function p(e) {
      return e.isLid() || e.isHostedLid();
    }
    function _(e, t) {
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
    l.default = u;
  },
  98,
);
