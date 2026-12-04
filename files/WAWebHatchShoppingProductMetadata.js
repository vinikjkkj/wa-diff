__d(
  "WAWebHatchShoppingProductMetadata",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).readObject(e, "product");
      return {
        attributes: n.readObjects(r, "attributes").flatMap(s),
        disclosures: n.readObjects(r, "disclosures").flatMap(u),
        selectedVariants: n.readObjects(r, "selected_variant_info").flatMap(s),
        advisoryEligibility: n.readBool(
          n.readObject(e, "eligibility"),
          "eligible",
        ),
        buyLabel: n.trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(
              o("WAWebHatchJsonReaders").readObject(e, "action_buttons"),
              "buy",
            ),
            "label",
          )) != null
            ? t
            : "",
        ),
      };
    }
    function s(e) {
      var t,
        n,
        r = o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "label")) != null
            ? t
            : "",
        ),
        a = o("WAWebHatchJsonReaders").trimToNull(
          (n = o("WAWebHatchJsonReaders").readString(e, "value")) != null
            ? n
            : "",
        );
      return r != null && a != null ? [{ label: r, value: a }] : [];
    }
    function u(e) {
      var t,
        n,
        r,
        a = o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "id")) != null ? t : "",
        ),
        i = o("WAWebHatchJsonReaders").readString(e, "placement"),
        l = o("WAWebHatchJsonReaders").trimToNull(
          (n = o("WAWebHatchJsonReaders").readString(e, "title")) != null
            ? n
            : "",
        ),
        s = o("WAWebHatchJsonReaders").trimToNull(
          (r = o("WAWebHatchJsonReaders").readString(e, "body")) != null
            ? r
            : "",
        );
      return a == null ||
        (i !== "price" && i !== "details") ||
        (l == null && s == null)
        ? []
        : [
            {
              id: a,
              placement: i,
              title: l,
              body: s,
              url: o("WAWebHatchUrl").toWebUrl(
                o("WAWebHatchJsonReaders").readString(e, "learn_more_url"),
              ),
            },
          ];
    }
    l.decodeShoppingProductMetadata = e;
  },
  98,
);
