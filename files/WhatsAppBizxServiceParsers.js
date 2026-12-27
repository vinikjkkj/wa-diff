__d(
  "WhatsAppBizxServiceParsers",
  [
    "WhatsAppBizxPlatformParsingUtils",
    "WhatsAppVerticalUtils.facebook",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t, n) {
        var e = n.logger;
        return o("WhatsAppBizxPlatformParsingUtils").parseWithLogging(t, {
          parser: _,
          logger: e,
          namespace: "PHONE_PROFILE_RESONSE_PARSE",
        });
      },
      s = function (t, n, r, a, i) {
        var e,
          l = t.business_profile,
          s = t.code_verification_status,
          u = t.country_code,
          c = t.display_name,
          d = t.display_phone_number,
          m = t.id,
          p = t.messaging_api_contact_sync_pool_state,
          _ = t.messaging_limit,
          f = t.national_phone_number,
          g = t.platform_type,
          h = t.status,
          y = l == null ? void 0 : l.vertical_class,
          C = l == null ? void 0 : l.websites,
          b = (e = C == null ? void 0 : C[0]) != null ? e : null,
          v = p;
        if (m != null) {
          var S, R, L, E, k;
          return {
            id: m,
            name: c,
            category: o("WhatsAppVerticalUtils.facebook").toJSEnum(y),
            description: l == null ? void 0 : l.description,
            isVerified: s === "VERIFIED",
            phoneCountryCode: u != null ? u : void 0,
            phoneNumber: (S = f != null ? f : d) != null ? S : "",
            displayPhoneNumber: (R = d != null ? d : f) != null ? R : "",
            website: b,
            status: h,
            profilePictureURL: l == null ? void 0 : l.profile_picture_url,
            messagingLimit: _,
            platformType: g,
            isContactCollectionAllowedForAdAccount:
              (L = v == null ? void 0 : v.is_contact_collection_allowed) != null
                ? L
                : !1,
            collectionTemplateTypes:
              (E =
                v == null || (k = v.collection_template_types) == null
                  ? void 0
                  : k.map(function (e) {
                      return e;
                    })) != null
                ? E
                : [],
            wabaName: n,
            wabaID: r,
            ownerBusinessID: a,
            ownerBusinessName: i,
          };
        }
      },
      u = function (t, n) {
        var e, r;
        n === void 0 && (n = !1);
        var o =
            t == null || (e = t.xfb_whatsapp_business_account_list) == null
              ? void 0
              : e.whatsapp_business_accounts,
          a = [];
        if (o != null && (r = o.nodes) != null && r.length)
          for (var i of o == null ? void 0 : o.nodes) {
            var l = i.bsp_partner_businesses_names,
              s = i.businesses_with_access,
              u = i.can_add_phone_number_disable_reason,
              d =
                i.has_permissions_to_create_message_marketing_campaign_on_ads_manager,
              m = i.id,
              p = i.is_available_on_ads_manager,
              _ = i.is_mm_lite_enabled,
              f = i.is_rejected,
              g = i.is_reused_on_ads_manager,
              h = i.is_shared_waba_eligible_for_migration,
              y = i.name,
              C = i.owner_business,
              b = i.phone_numbers,
              v = i.products,
              S = i.wa_biz_role,
              R = i.waba_sharing_error;
            m != null &&
              y != null &&
              a.push(
                c({
                  id: m,
                  name: y,
                  migrationEligible: h,
                  isAvaliableOnAdsManager: p,
                  isReusedOnAdsManager: g,
                  isMMLiteEnabled: _,
                  isRejected: f,
                  hasPermissionsToCreateMessageMarketingCampaigns: d,
                  canAddPhoneNumberDisableReason: u,
                  products: v,
                  waBizRole: S,
                  phoneProfiles: b,
                  includePhoneProfiles: n,
                  bspPartnerBusinessName: l,
                  ownerBusinessID: C == null ? void 0 : C.id,
                  ownerBusinessName: C == null ? void 0 : C.name,
                  businessesWithAccessIDs:
                    s == null
                      ? void 0
                      : s
                          .map(function (e) {
                            return e == null ? void 0 : e.id;
                          })
                          .filter(Boolean),
                  wabaSharingError: R,
                }),
              );
          }
        return a;
      },
      c = function (t) {
        var e = t.bspPartnerBusinessName,
          n = t.businessesWithAccessIDs,
          r = t.canAddPhoneNumberDisableReason,
          o = t.hasPermissionsToCreateMessageMarketingCampaigns,
          a = t.id,
          i = t.includePhoneProfiles,
          l = t.isAvaliableOnAdsManager,
          u = t.isMMLiteEnabled,
          c = t.isRejected,
          d = t.isReusedOnAdsManager,
          m = t.migrationEligible,
          p = t.name,
          _ = t.ownerBusinessID,
          f = t.ownerBusinessName,
          g = t.phoneProfiles,
          h = t.products,
          y = t.wabaSharingError,
          C = t.waBizRole,
          b = {
            id: a,
            name: p,
            migrationEligible: m,
            isAvaliableOnAdsManager: l,
            isReusedOnAdsManager: d,
            isMMLiteEnabled: u,
            isRejected: c,
            hasPermissionsToCreateMessageMarketingCampaigns: o,
            canAddPhoneNumberDisableReason: r,
            products: h,
            waBizRole: C,
            ownerBusinessID: _,
            ownerBusinessName: f,
            businessesWithAccessIDs: n,
            wabaSharingError: y,
          };
        if (i) {
          var v = ((g == null ? void 0 : g.nodes) || [])
            .map(function (e) {
              return s(e, p, a, _, f);
            })
            .filter(Boolean);
          b.phoneProfiles = v;
        }
        return (e != null && (b.bspPartnerBusinessesNames = e), b);
      },
      d = function (t, n) {
        var e,
          r,
          o,
          a,
          i =
            t == null || (e = t.xfb_whatsapp_business_account_list) == null
              ? void 0
              : e.whatsapp_business_accounts;
        if (i != null && (r = i.nodes) != null && r.length) {
          var l,
            c = i.nodes[0].id,
            d = i.nodes[0].name,
            m = (l = i.nodes[0].phone_numbers) == null ? void 0 : l.nodes;
          if (
            c != null &&
            d != null &&
            ((o = { id: c, name: d }), m != null && m.length)
          ) {
            var p = m[0];
            p.id != null &&
              p.country_code != null &&
              p.national_phone_number != null &&
              (a = s(p));
          }
        }
        return { waba: o, phoneProfile: a, allWabas: n ? u(t, !0) : null };
      },
      m = function (t) {
        var e,
          n,
          o,
          a,
          i =
            (e = t.xfb_create_whatsapp_business_api_account) == null ||
            (e = e.whatsapp_business_account) == null
              ? void 0
              : e.id,
          l =
            (n = t.xfb_create_whatsapp_business_api_account) == null ||
            (n = n.whatsapp_business_account) == null
              ? void 0
              : n.name,
          s =
            (o = t.xfb_create_whatsapp_business_api_account) == null ||
            (o = o.whatsapp_business_account) == null ||
            (o = o.billing_payment_account) == null
              ? void 0
              : o.id;
        return {
          id: r("nullthrows")(i, "id"),
          name: r("nullthrows")(l, "name"),
          paymentAccountID: s,
          isNewlyCreated:
            (a = t.xfb_create_whatsapp_business_api_account) == null
              ? void 0
              : a.is_newly_created,
        };
      },
      p = function (t, n) {
        var e = n.logger;
        return o("WhatsAppBizxPlatformParsingUtils").parseWithLogging(t, {
          parser: m,
          logger: e,
          namespace: "WABA_RESONSE_PARSE",
        });
      },
      _ = function (t) {
        var e,
          n,
          o,
          a,
          i,
          l =
            (e = t.xfb_create_whatsapp_business_phone_number) == null ||
            (e = e.phone_number) == null
              ? void 0
              : e.id,
          s =
            (n =
              (o = t.xfb_create_whatsapp_business_phone_number) == null
                ? void 0
                : o.allow_transfer) != null
              ? n
              : !1,
          u =
            (a =
              (i = t.xfb_create_whatsapp_business_phone_number) == null
                ? void 0
                : i.is_verified) != null
              ? a
              : !1;
        return {
          id: r("nullthrows")(l, "phone id"),
          allow_transfer: s,
          is_verified: u,
        };
      },
      f = function (t) {
        var e,
          n,
          r,
          o,
          a,
          i,
          l =
            (e =
              (n =
                t.xfb_request_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : n.retry_after) != null
              ? e
              : 0,
          s =
            (r =
              (o =
                t.xfb_request_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : o.success) != null
              ? r
              : !1,
          u =
            (a =
              (i =
                t.xfb_request_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : i.error_msg) != null
              ? a
              : "";
        return { retryAfter: l, success: s, errorMessage: u };
      },
      g = function (t) {
        var e,
          n,
          r,
          o,
          a,
          i,
          l =
            (e =
              (n =
                t.xfb_verify_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : n.retry_after) != null
              ? e
              : 0,
          s =
            (r =
              (o =
                t.xfb_verify_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : o.success) != null
              ? r
              : !1,
          u =
            (a =
              (i =
                t.xfb_verify_whatsapp_business_phone_number_verification_code) ==
              null
                ? void 0
                : i.error_msg) != null
              ? a
              : "";
        return { success: s, retryAfter: l, errorMessage: u };
      },
      h = function (t) {
        var e,
          n,
          r = 0,
          o =
            (e =
              t == null || (n = t.xfb_verify_whatsapp_business_info) == null
                ? void 0
                : n.is_whatsapp_business_name_valid) != null
              ? e
              : !1,
          a = "";
        return { success: o, retryAfter: r, errorMessage: a };
      };
    ((l.parsePhoneProfile = e),
      (l.parseRawPhoneProfile = s),
      (l.parseAllWabasResponse = u),
      (l.parseAccountListResponse = d),
      (l.parseWabaData = m),
      (l.parseWaba = p),
      (l.parseRequest = f),
      (l.parseVerify = g),
      (l.parseVerifyBusinessDisplayName = h));
  },
  98,
);
