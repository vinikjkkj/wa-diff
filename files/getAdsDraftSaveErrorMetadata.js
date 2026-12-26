__d(
  "getAdsDraftSaveErrorMetadata",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      return (
        n === void 0 && (n = []),
        {
          draft_save_operation: t.valueOf(),
          draft_save_errors: JSON.stringify(
            e.map(function (e) {
              var t,
                r,
                o,
                a,
                i,
                l,
                s,
                u,
                c,
                d = e.error,
                m = e.fragmentID,
                p = d;
              return {
                error_key: String(
                  (t = (r = p.error_subcode) != null ? r : p.code) != null
                    ? t
                    : "",
                ),
                error_code: String((o = p.code) != null ? o : ""),
                error_subcode: String((a = p.error_subcode) != null ? a : ""),
                error_mids: JSON.stringify(
                  Array.from(new Set((i = p.opes_mids) != null ? i : [])),
                ),
                selected_fragment_ids: m != null ? m : "",
                selected_ad_object_ids:
                  (l =
                    (s = p.ad_object_id) != null
                      ? s
                      : (u = p.campaign_object_ids) == null
                        ? void 0
                        : u.join(",")) != null
                    ? l
                    : n.join(","),
                www_request_id: (c = p.fbtrace_id) != null ? c : "",
              };
            }),
          ),
        }
      );
    }
    i.default = e;
  },
  66,
);
