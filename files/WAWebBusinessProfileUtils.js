__d(
  "WAWebBusinessProfileUtils",
  [
    "fbt",
    "WALogger",
    "WAUpperFirst",
    "WAWebBotTypes",
    "WAWebBusinessProfileModel",
    "WAWebBusinessProfileSMBUserJourneyLogger",
    "WAWebBusinessProfileTypes",
    "WAWebCatalogCollection",
    "WAWebContactCollection",
    "WAWebExternalLink.react",
    "WAWebSmbUtils",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = [
        "address",
        "automated_type",
        "business_hours",
        "catalog_status",
        "commands",
        "commands_description",
        "cover_photo",
        "custom_url",
        "fb_page",
        "google_place",
        "google_place_id",
        "ig_professional",
        "is_authorized_agent",
        "legal_entity_details",
        "member_since_text",
        "oba_phone_number",
        "offerings",
        "parent_company_logo_url",
        "parent_company_name",
        "pills",
        "price_tier",
        "profile_is_linked",
        "profile_options",
        "prompts",
        "service_areas",
        "show_google_info",
        "show_google_reviews",
        "structured_address",
        "welcome_message_protocol_mode",
      ],
      c = "catalog_exists",
      d = "https://business.facebook.com/commerce/";
    function m(e, t) {
      var n,
        r,
        a = (n = e == null ? void 0 : e.trim()) != null ? n : "",
        i = (r = t == null ? void 0 : t.trim()) != null ? r : "";
      return a === i
        ? null
        : a === "" && i !== ""
          ? o("WAWebBusinessProfileSMBUserJourneyLogger").OperationType.ADD
          : a !== "" && i === ""
            ? o("WAWebBusinessProfileSMBUserJourneyLogger").OperationType.REMOVE
            : o("WAWebBusinessProfileSMBUserJourneyLogger").OperationType
                .MODIFY;
    }
    var p = function (t) {
        var e = t.config,
          n = t.timezone,
          r = {};
        return (
          e.forEach(function (e) {
            var t = e.day_of_week,
              n = e.mode;
            if (o("WAWebBusinessProfileTypes").isBusinessHoursDayName(t))
              if (
                n ===
                o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES
                  .SPECIFIC_HOURS
              ) {
                var a,
                  i = e.close_time,
                  l = e.open_time;
                (r[t] || (r[t] = { mode: n, hours: [] }),
                  l != null &&
                    i != null &&
                    (a = r[t]) != null &&
                    a.hours &&
                    r[t].hours.push([l, i]));
              } else r[t] = { mode: n };
          }),
          { config: r, timezone: n }
        );
      },
      _ = function (t) {
        var e, n;
        return (
          (t == null || (e = t.profile_options) == null
            ? void 0
            : e.commerce_experience) ===
            o("WAWebBusinessProfileTypes").CommerceExperienceTypes.CATALOG ||
          (t == null || (n = t.profile_options) == null
            ? void 0
            : n.commerce_experience) ===
            o("WAWebBusinessProfileTypes").CommerceExperienceTypes
              .META_CATALOG ||
          (t == null ? void 0 : t.catalog_status) === c
        );
      };
    function f(e) {
      if (e && e instanceof o("WAWebBusinessProfileModel").BusinessProfile) {
        var t, n;
        return (
          ((t = e.profileOptions) == null ? void 0 : t.commerceExperience) ===
            o("WAWebBusinessProfileTypes").CommerceExperienceTypes.CATALOG ||
          ((n = e.profileOptions) == null ? void 0 : n.commerceExperience) ===
            o("WAWebBusinessProfileTypes").CommerceExperienceTypes
              .META_CATALOG ||
          e.catalogStatus === c
        );
      }
      return _(e);
    }
    function g(e) {
      return h(e == null ? void 0 : e.profileOptions);
    }
    function h(e) {
      return (
        (e == null ? void 0 : e.commerceExperience) ===
          o("WAWebBusinessProfileTypes").CommerceExperienceTypes.SHOP &&
        !!(e != null && e.shopURL)
      );
    }
    function y(e) {
      return C(e == null ? void 0 : e.profileOptions);
    }
    function C(e) {
      return (
        (e == null ? void 0 : e.commerceExperience) ===
          o("WAWebBusinessProfileTypes").CommerceExperienceTypes.NONE ||
        (h(e) && !!(e != null && e.isBanned))
      );
    }
    function b(e) {
      var t = e == null ? void 0 : e.googlePlaceId;
      return t != null && t !== "";
    }
    function v(e) {
      var t,
        n = e == null || (t = e.profileOptions) == null ? void 0 : t.shopURL;
      n != null && n !== "" && o("WAWebExternalLink.react").openExternalLink(n);
    }
    function S(e) {
      var t,
        n =
          e == null || (t = e.profileOptions) == null
            ? void 0
            : t.commerceManagerURL,
        r = n != null && n !== "" ? n : d;
      o("WAWebExternalLink.react").openExternalLink(r);
    }
    var R = function (t) {
        return _(t);
      },
      L = function (t) {
        var e = t.email,
          n = t.landline_number,
          o = t.mobile_number,
          a = { email: e };
        return (
          r("isStringNullOrEmpty")(n) || (a.landlineNumber = n),
          r("isStringNullOrEmpty")(o) || (a.mobileNumber = o),
          a
        );
      },
      E = function (t) {
        var e = t.email,
          n = t.landline_number,
          r = t.mobile_number;
        return L({ email: e, landline_number: n, mobile_number: r });
      },
      k = function (t) {
        var e = t.email,
          n = t.landline_number,
          r = t.mobile_number,
          o = t.name,
          a = L({ email: e, landline_number: n, mobile_number: r });
        return babelHelpers.extends({}, a, { name: o });
      },
      I = function (t) {
        var e = t.customer_care_details,
          n = t.entity_name,
          o = t.entity_type,
          a = t.entity_type_custom,
          i = t.grievance_officer_details,
          l = t.is_registered,
          s = { entityName: n, entityType: o, isRegistered: l };
        return (
          r("isStringNullOrEmpty")(a) || (s.entityTypeCustom = a),
          e && (s.customerCareDetails = E(e)),
          i && (s.grievanceOfficerDetails = k(i)),
          s
        );
      },
      T = function (t) {
        var e = {
          commerceExperience: t.commerce_experience,
          directConnection: t.direct_connection,
        };
        (t.cart_enabled != null && (e.cartEnabled = t.cart_enabled),
          t.shop_url != null && (e.shopURL = t.shop_url),
          t.commerce_manager_url != null &&
            (e.commerceManagerURL = t.commerce_manager_url),
          t.is_banned != null && (e.isBanned = t.is_banned),
          t.is_profile_edit_disabled != null &&
            (e.isProfileEditDisabled = t.is_profile_edit_disabled));
        var n = t.business_calling;
        if (n != null) {
          var r;
          e.businessCalling = {
            enabled: n.enabled,
            isVideoCallingEnabled: n.video_calling_enabled,
            callIconVisibility: n.call_icon_visibility,
            limitToUserCountries:
              (r = n.limit_to_user_countries) != null ? r : null,
          };
        }
        return e;
      };
    function D(t) {
      var n = t.id,
        a = t.profile,
        i = t.queryCatalog;
      if (!a) return { id: n };
      var l = a.address,
        s = a.automated_type,
        c = a.business_hours,
        d = a.catalog_status,
        m = a.commands,
        _ = a.commands_description,
        f = a.cover_photo,
        g = a.custom_url,
        h = a.fb_page,
        y = a.google_place,
        C = a.google_place_id,
        b = a.ig_professional,
        v = a.is_authorized_agent,
        S = a.legal_entity_details,
        L = a.member_since_text,
        E = a.oba_phone_number,
        k = a.offerings,
        D = a.parent_company_logo_url,
        x = a.parent_company_name,
        $ = a.pills,
        P = a.price_tier,
        N = a.profile_is_linked,
        M = a.profile_options,
        w = a.prompts,
        A = a.service_areas,
        F = a.show_google_info,
        O = a.show_google_reviews,
        B = a.structured_address,
        W = a.welcome_message_protocol_mode,
        q = babelHelpers.objectWithoutPropertiesLoose(a, u),
        U = { id: n };
      return (
        c ? (U.businessHours = p(c)) : (U.businessHours = null),
        L != null && (U.memberSinceText = L),
        M && (U.profileOptions = T(M)),
        R(a) &&
          ((U.catalogStatus = d),
          i &&
            o("WAWebCatalogCollection")
              .CatalogCollection.findCarouselCatalog(n)
              .then(function (e) {
                var t = Array.isArray(e) ? e[0] : e,
                  r = o("WAWebContactCollection").ContactCollection.get(n);
                r && (r.businessCatalog = t);
              })
              .catch(function (t) {
                return o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Store:BusinessProfile:missing catalog",
                    ])),
                );
              })),
        B
          ? (U.structuredAddress = {
              streetAddress: B.street_address,
              cityId: B.city_id,
              localizedCityName: B.localized_city_name,
              zipCode: B.zip_code,
            })
          : (U.address = r("isStringNullOrEmpty")(l) ? null : l),
        (U.priceTier = P != null ? P : null),
        S && (U.legalEntityDetails = I(S)),
        h &&
          (U.fbPage = {
            displayName: h.display_name,
            likes: h.likes,
            id: h.id,
          }),
        b &&
          (U.igProfessional = { handle: b.ig_handle, followers: b.followers }),
        N != null && (U.isProfileLinked = !!N),
        g != null && (U.customUrlPath = g),
        (U.automatedType =
          s != null ? s : o("WAWebBotTypes").BizBotAutomatedType.UNKNOWN),
        (U.welcomeMsgProtocolMode =
          W != null
            ? W
            : o("WAWebBotTypes").BotWelcomeMsgProtocolModeType.NONE),
        (U.commandsDescription = _ != null ? _ : null),
        (U.prompts = w != null ? w : null),
        (U.commands = m != null ? m : null),
        (U.coverPhoto = f != null ? { id: f.id, url: f.url } : null),
        A != null && A.length > 0
          ? (U.serviceAreas = A)
          : (U.serviceAreas = null),
        k != null && k.length > 0 ? (U.offerings = k) : (U.offerings = null),
        v != null && (U.isAuthorizedAgent = v),
        x != null && (U.parentCompanyName = x),
        D != null && (U.parentCompanyLogoUrl = D),
        E != null && (U.obaPhoneNumber = E),
        C != null && (U.googlePlaceId = C),
        O != null && (U.showGoogleReviews = O),
        F != null && (U.showGoogleInfo = F),
        y != null &&
          (U.googlePlace = {
            placeName: y.place_name,
            formattedAddress: y.formatted_address,
            rating: y.rating,
            userRatingCount: y.user_rating_count,
            reviewsUri: y.reviews_uri,
            mapsUri: y.google_maps_uri,
            websiteUri: y.website_uri,
            weekdayHours: y.weekday_hours,
            googleOpenNow: y.google_open_now,
            latitude: y.latitude,
            longitude: y.longitude,
          }),
        babelHelpers.extends({}, o("WAWebBusinessProfileModel").DEFAULTS, q, U)
      );
    }
    var x = {
      OPEN: "open",
      CLOSED: "closed",
      OPEN_TODAY: "open_today",
      CLOSED_TODAY: "closed_today",
      OPEN_APPOINTMENT: "open_appointment",
      OPEN_24H: "open_24h",
      UNKNOWN: "unknown",
    };
    function $(e, t) {
      if (e.timezone == null) return { status: "unknown" };
      var n = t || new Date(),
        r = new Date(n.toLocaleString("en-US", { timeZone: e.timezone })),
        a = (n.getTime() - r.getTime()) / 1e3 / 60,
        i = e.config[o("WAWebBusinessProfileTypes").DAYS_OF_WEEK[n.getDay()]];
      if (!i) return { status: x.CLOSED_TODAY };
      var l = i.mode;
      switch (l) {
        case o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES.OPEN_24H:
          return { status: x.OPEN_24H };
        case o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES
          .APPOINTMENT_ONLY:
          return { status: x.OPEN_APPOINTMENT };
        case o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES
          .SPECIFIC_HOURS: {
          var s,
            u,
            c = n.getHours() * 60 + n.getMinutes();
          if (((s = i.hours) == null ? void 0 : s.length) === 1) {
            var d = i.hours[0][0],
              m = i.hours[0][1];
            return c >= d && c <= m
              ? { status: x.OPEN, openUntil: P(a + m) }
              : c <= d
                ? { status: x.CLOSED, opensAt: P(a + d) }
                : { status: x.CLOSED };
          } else if (((u = i.hours) == null ? void 0 : u.length) === 2) {
            var p = i.hours[0][0],
              _ = i.hours[0][1],
              f = i.hours[1][0],
              g = i.hours[1][1];
            return c >= p && c <= _
              ? {
                  status: x.OPEN,
                  openUntil: P(a + _),
                  additionalOpen: P(a + f),
                  additionalClose: P(a + g),
                }
              : c < p
                ? {
                    status: x.CLOSED,
                    opensAt: P(a + p),
                    additionalOpen: P(a + f),
                    additionalClose: P(a + g),
                  }
                : c >= f && c <= g
                  ? { status: x.OPEN, openUntil: P(a + g) }
                  : c < f
                    ? { status: x.CLOSED, opensAt: P(a + f) }
                    : { status: x.CLOSED };
          }
          break;
        }
      }
      return { status: "unknown" };
    }
    function P(e) {
      var t = new Date(),
        n = Math.floor(e / 60);
      return (t.setHours(n), t.setMinutes(e % 60), t.setSeconds(0), t);
    }
    function N(e) {
      var t = $(e);
      switch (t.status) {
        case x.OPEN_24H:
        case x.OPEN_APPOINTMENT:
        case x.OPEN:
          return !0;
        case x.CLOSED:
        case x.CLOSED_TODAY:
        default:
          return !1;
      }
    }
    function M(e) {
      var t = N(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        n = s._(/*BTDS*/ ""),
        a = o("WAWebSmbUtils").getBusinessHours(e, !0),
        i = a
          .map(function (e) {
            return r("WAUpperFirst")(e.day) + ": " + e.hours;
          })
          .join("\n");
      return [t, n, i].join("\n");
    }
    ((l.CATALOG_EXISTS = c),
      (l.getEditOperationType = m),
      (l.hasCatalog = f),
      (l.hasShop = g),
      (l.hasShopFor = h),
      (l.isShopBanned = y),
      (l.isShopBannedFor = C),
      (l.isGoogleLinked = b),
      (l.goToShop = v),
      (l.goToCommerceManager = S),
      (l.parseBusinessProfile = D),
      (l.BUSINESS_OPEN_STATUS = x),
      (l.getBusinessOpenState = $),
      (l.quickReplyHoursStr = M));
  },
  226,
);
