__d(
  "adsExperimentsCastToGraphAPIError",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
    function l(t) {
      var n,
        r,
        o,
        a,
        i,
        l,
        s,
        u = t,
        c = (n = u == null ? void 0 : u.message) != null ? n : null,
        d = (r = u == null ? void 0 : u.error_user_msg) != null ? r : null;
      return {
        message: typeof c == "string" ? e(c) : c,
        code: (o = u == null ? void 0 : u.code) != null ? o : null,
        error_subcode:
          (a = u == null ? void 0 : u.error_subcode) != null ? a : null,
        error_user_title:
          (i = u == null ? void 0 : u.error_user_title) != null ? i : null,
        error_user_msg: typeof d == "string" ? e(d) : d,
        fbtrace_id: (l = u == null ? void 0 : u.fbtrace_id) != null ? l : null,
        www_request_id:
          (s = u == null ? void 0 : u.www_request_id) != null ? s : null,
      };
    }
    i.default = l;
  },
  66,
);
