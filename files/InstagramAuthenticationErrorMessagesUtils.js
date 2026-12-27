__d(
  "InstagramAuthenticationErrorMessagesUtils",
  ["fbt", "GeoLink.react", "isFalsey", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {};
    ((c.cannot_obtain_oauth_access_token = s._(/*BTDS*/ "")),
      (c.claim_instagram_account_failure = s._(/*BTDS*/ "")),
      (c.instagram_account_is_linked = s._(/*BTDS*/ "")),
      (c.invalid_access_token = c.cannot_obtain_oauth_access_token),
      (c.incorrect_username_or_password = s._(/*BTDS*/ "")),
      (c.invalid_phone_number = s._(/*BTDS*/ "")),
      (c.user_is_not_business_admin = s._(/*BTDS*/ "")),
      (c.user_is_not_page_admin = s._(/*BTDS*/ "")),
      (c.page_create_instagram_account_failure = s._(/*BTDS*/ "")),
      (c.page_link_instagram_account_failure = s._(/*BTDS*/ "")),
      (c.page_is_linked = s._(/*BTDS*/ "")),
      (c.page_unlink_instagram_account_failure = s._(/*BTDS*/ "")),
      (c.remove_existing_ownership_failure = s._(/*BTDS*/ "")),
      (c.two_factor_is_not_supported = s._(/*BTDS*/ "")),
      (c.account_is_checkpointed = s._(/*BTDS*/ "")),
      (c.owner_account_is_banhammered = s._(/*BTDS*/ "")),
      (c.target_account_is_banhammered = s._(/*BTDS*/ "")),
      (c.fb_user_is_banhammered = s._(/*BTDS*/ "")),
      (c.account_is_in_current_business = s._(/*BTDS*/ "")),
      (c.profesional_instagram_account_needed_for_pageless_ctd = s._(
        /*BTDS*/ "",
      )),
      (c.account_is_in_current_business_but_user_not_permitted_user = s._(
        /*BTDS*/ "",
        [
          s._param(
            "learnMore",
            u.jsx(r("GeoLink.react"), {
              href: "https://www.facebook.com/business/help/1125825714110549",
              target: "_blank",
              children: "Learn More",
            }),
          ),
        ],
      )),
      (c.instagram_account_is_already_linked_with_commerce_account = s._(
        /*BTDS*/ "",
      )),
      (c.business_is_high_value_compromised = s._(/*BTDS*/ "")));
    function d(e) {
      return r("isFalsey")(e) || !c[e] ? s._(/*BTDS*/ "") : c[e];
    }
    l.getMessage = d;
  },
  226,
);
