__d(
  "WAWebProductListOwnerValidation",
  [
    "WAWebFrontendMsgGetters",
    "WAWebLidMigrationUtils",
    "WAWebMsgGetters",
    "WAWebODS",
    "WAWebUserPrefsMeUser",
    "WAWebWidFactory",
    "WAWebWidValidator",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return c(d(e));
    }
    function s(e) {
      var t = d(e);
      return (u(t), c(t));
    }
    function u(e) {
      e: {
        if (e === "enforcement_off") {
          r("WAWebODS").incr(
            "web.biz_catalog.product_list_open.enforcement_off",
          );
          break e;
        }
        if (e === "allowed") {
          r("WAWebODS").incr(
            "web.biz_catalog.product_list_open.enforcement_on.allowed",
          );
          break e;
        }
        if (e === "missing_identity_context") {
          r("WAWebODS").incr(
            "web.biz_catalog.product_list_open.enforcement_on.missing_identity_context",
          );
          break e;
        }
        if (e === "rejected") {
          r("WAWebODS").incr(
            "web.biz_catalog.product_list_open.enforcement_on.rejected",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function c(e) {
      return e === "enforcement_off" || e === "allowed";
    }
    function d(e) {
      var t;
      if (!r("justknobx")._("7731")) return "enforcement_off";
      var n = m(
        (t = e.list) == null || (t = t.productListInfo) == null
          ? void 0
          : t.businessOwnerJid,
      );
      if (n == null) return "rejected";
      var a = p(e);
      if (a == null) return "missing_identity_context";
      if (n.equals(a)) return "allowed";
      if (n.isLid() === a.isLid()) return "rejected";
      var i = o("WAWebLidMigrationUtils").toUserLid(n),
        l = i != null ? o("WAWebLidMigrationUtils").toUserLid(a) : null;
      return i == null || l == null
        ? "missing_identity_context"
        : i.equals(l)
          ? "allowed"
          : "rejected";
    }
    function m(e) {
      if (
        typeof e != "string" ||
        !/^\d+@(c\.us|s\.whatsapp\.net|lid)$/.test(e) ||
        !o("WAWebWidValidator").validateWid(e)
      )
        return null;
      var t = o("WAWebWidFactory").createUserWidOrThrow(e);
      return t.isRegularUser() ? t : null;
    }
    function p(e) {
      var t,
        n = e.id.remote;
      if (!n.isRegularUser() && !n.isGroup()) return null;
      if (o("WAWebMsgGetters").getIsSentByMe(e))
        return o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      if (n.isGroup()) {
        var r = o("WAWebMsgGetters").getAuthor(e);
        return r == null || !r.isRegularUser()
          ? null
          : o("WAWebWidFactory").asUserWidOrThrow(r);
      }
      return (t = o("WAWebFrontendMsgGetters").getMaybeChat(e)) == null
        ? void 0
        : t.accountLid;
    }
    ((l.isProductListOwnerValid = e), (l.isProductListOpenAllowed = s));
  },
  98,
);
