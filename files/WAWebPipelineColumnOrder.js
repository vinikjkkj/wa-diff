__d(
  "WAWebPipelineColumnOrder",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebContactGetters",
    "WAWebCustomerContactResolver",
    "WAWebCustomerManagerContactName",
    "WAWebFrontendContactGetters",
    "WAWebL10N",
    "WAWebLidMigrationUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e, t) {
      var n = _(),
        r = e.lastMessageT,
        o = t.lastMessageT;
      return r != null && o != null
        ? o - r || n.compare(e.sortName, t.sortName)
        : r != null
          ? -1
          : o != null
            ? 1
            : n.compare(e.sortName, t.sortName);
    }
    function c(e) {
      var t = new Map();
      for (var n of e) {
        var r = d(n);
        if (r != null) {
          var o = t.get(r.candidateLid);
          (o == null || (o.lastMessageT == null && r.lastMessageT != null)) &&
            t.set(r.candidateLid, r);
        }
      }
      return Array.from(t.values()).sort(u);
    }
    function d(e) {
      var t,
        n = m(e);
      if (n == null || !n.isUser()) return null;
      var r = n.isLid()
          ? o("WAWebChatCollection").ChatCollection.getChatByAccountLid(n)
          : o("WAWebChatCollection").ChatCollection.get(n),
        a =
          (t = r == null ? void 0 : r.accountLid) != null
            ? t
            : o("WAWebLidMigrationUtils").toUserLid(n);
      if (a == null) return null;
      var i = o("WAWebCustomerContactResolver").resolveCustomerContact(n);
      return {
        candidateLid: o("WAWebWidToJid").userLidtoLidUserJid(a),
        chatJid: e,
        lastMessageT: r == null ? void 0 : r.t,
        sortName: i != null ? p(i) : "",
      };
    }
    function m(t) {
      try {
        return o("WAWebWidFactory").createWid(t);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:pipeline] skipping unparseable chat jid from label_sublist",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("cm-pipeline-order-bad-chat-jid"),
          null
        );
      }
    }
    function p(e) {
      var t,
        n = o("WAWebFrontendContactGetters").getFormattedUserAndType(e),
        r = n.displayName,
        a = n.type;
      return (t = o(
        "WAWebCustomerManagerContactName",
      ).resolveCustomerManagerName({
        displayName: r,
        notifyName: o("WAWebContactGetters").getNotifyName(e),
        type: a,
      })) != null
        ? t
        : r;
    }
    function _() {
      var e = r("WAWebL10N").getFullLocale();
      return (
        (s == null || s.locale !== e) &&
          (s = {
            collator: new Intl.Collator(e, {
              numeric: !0,
              sensitivity: "base",
            }),
            locale: e,
          }),
        s.collator
      );
    }
    ((l.comparePipelineSortKeys = u), (l.orderColumnMembers = c));
  },
  98,
);
