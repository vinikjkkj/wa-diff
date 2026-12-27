__d(
  "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig",
  ["WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryFbts"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [19, 20],
      c = [18],
      d = [21],
      m = [22],
      p = [1, 2, 3, 4, 5].concat(
        u,
        [6],
        m,
        [7, 8],
        c,
        [9, 10, 11],
        d,
        [12, 13, 14, 15, 16, 0],
      ),
      _ = [].concat(u, c, d, m),
      f = p.filter(function (e) {
        return !_.includes(e);
      }),
      g = p.filter(function (e) {
        return e !== 19;
      }),
      h =
        ((e = {}),
        (e[1] = {
          id: 1,
          label: (s = o(
            "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryFbts",
          )).BIZ_PROFILE_PHONE_PROFILE_CATEGORY_AUTO,
        }),
        (e[2] = { id: 2, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_BEAUTY }),
        (e[3] = { id: 3, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_APPAREL }),
        (e[4] = { id: 4, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_EDU }),
        (e[5] = {
          id: 5,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_ENTERTAIN,
        }),
        (e[19] = {
          id: 19,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_ONLINE_GAMBLING,
        }),
        (e[20] = {
          id: 20,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_PHYSICAL_GAMBLING,
        }),
        (e[6] = {
          id: 6,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_EVENT_PLAN,
        }),
        (e[22] = {
          id: 22,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_MATRIMONY,
        }),
        (e[7] = { id: 7, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_FINANCE }),
        (e[8] = { id: 8, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_GROCERY }),
        (e[18] = {
          id: 18,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_ALCOHOL,
        }),
        (e[9] = { id: 9, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_GOVT }),
        (e[10] = { id: 10, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_HOTEL }),
        (e[11] = {
          id: 11,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_HEALTH,
        }),
        (e[21] = {
          id: 21,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_OTC_DRUGS,
        }),
        (e[12] = {
          id: 12,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_NONPROFIT,
        }),
        (e[13] = {
          id: 13,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_PROF_SERVICES,
        }),
        (e[14] = {
          id: 14,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_RETAIL,
        }),
        (e[15] = {
          id: 15,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_TRAVEL,
        }),
        (e[16] = {
          id: 16,
          label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_RESTAURANT,
        }),
        (e[0] = { id: 0, label: s.BIZ_PROFILE_PHONE_PROFILE_CATEGORY_OTHER }),
        e);
    ((l.SupportedCategories = p),
      (l.RegulatedVerticals = _),
      (l.NonRegulatedVerticals = f),
      (l.UnControlledCategories = g),
      (l.CategoryConfig = h));
  },
  98,
);
