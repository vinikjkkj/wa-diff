__d(
  "WAWebHatchFirstPartyConnectors",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = Object.freeze({
        facebook: {
          avatarField: "profile_pic_url",
          idField: "fb_user_id",
          nameField: "name",
          wireValue: "facebook",
        },
        instagram: {
          avatarField: "profile_picture_url",
          idField: "user_fbid",
          nameField: "username",
          wireValue: "instagram",
        },
        instagram_messages: {
          avatarField: "profile_picture_url",
          idField: "user_fbid",
          nameField: "username",
          wireValue: "instagram_messages",
        },
        threads: {
          avatarField: "profile_pic_url",
          idField: "id",
          nameField: "username",
          wireValue: "threads",
        },
        threads_messages: {
          avatarField: "profile_pic_url",
          idField: "id",
          nameField: "username",
          wireValue: "threads_messages",
        },
        meta_business: {
          avatarField: "profile_picture_url",
          idField: "id",
          nameField: "label",
          wireValue: "meta_business",
        },
      }),
      l = new Map([
        [
          "facebook",
          f("facebook", "facebook", { isAccountsCenterManaged: !0 }),
        ],
        [
          "facebook_cli",
          f("facebook_cli", "facebook", { isAccountsCenterManaged: !0 }),
        ],
        [
          "instagram",
          f("instagram", "instagram", { isAccountsCenterManaged: !0 }),
        ],
        [
          "instagram_messages",
          f("instagram_messages", "instagram_messages", {
            canManageAccountSelection: !0,
            requiresAccountSelection: !0,
          }),
        ],
        [
          "meta_business",
          f("meta_business", "meta_business", { listsAccountsOnConsent: !0 }),
        ],
        ["threads", f("threads", "threads", { isAccountsCenterManaged: !0 })],
        [
          "threads_messages",
          f("threads_messages", "threads_messages", {
            canManageAccountSelection: !0,
            requiresAccountSelection: !0,
          }),
        ],
      ]),
      s = "https://accountscenter.meta.com/",
      u = Object.freeze({
        facebook: "HATCH_ACCOUNT_LINK_FB_UPSELL",
        instagram: "HATCH_ACCOUNT_LINK_IG_UPSELL",
        instagram_messages: "HATCH_ACCOUNT_LINK_IG_UPSELL",
        meta_business: "HATCH_ACCOUNT_LINK_FB_UPSELL",
        threads: "HATCH_ACCOUNT_LINK_TH_UPSELL",
        threads_messages: "HATCH_ACCOUNT_LINK_TH_UPSELL",
      });
    function c(e) {
      var t;
      return (t = l.get(e)) != null ? t : null;
    }
    function d() {
      return Array.from(l.keys());
    }
    function m(e) {
      return c(e) != null;
    }
    function p(t) {
      return e[t];
    }
    function _(e) {
      return s + "add_accounts?flow=" + u[e];
    }
    function f(e, t, n) {
      return babelHelpers.extends(
        {
          app: t,
          canManageAccountSelection: !1,
          connectorId: e,
          isAccountsCenterManaged: !1,
          listsAccountsOnConsent: !1,
          requiresAccountSelection: !1,
        },
        n,
      );
    }
    ((i.HATCH_ACCOUNTS_CENTER_HOME_URL = s),
      (i.getHatchFirstPartyConnector = c),
      (i.getHatchFirstPartyConnectorIds = d),
      (i.isHatchFirstPartyConnector = m),
      (i.getHatchFoaAppConfig = p),
      (i.getHatchAccountsCenterUrl = _));
  },
  66,
);
