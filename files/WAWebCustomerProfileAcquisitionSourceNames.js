__d(
  "WAWebCustomerProfileAcquisitionSourceNames",
  [
    "fbt",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerLabelKey",
    "WAWebCustomerProfileAcquisitionSource",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e != null ? u(e) : null;
      return t != null ? t : s._(/*BTDS*/ "");
    }
    function u(e) {
      return e ===
        o("WAWebCustomerProfileAcquisitionSource")
          .PROFILE_ACQUISITION_SOURCE_CTWA
        ? s._(/*BTDS*/ "")
        : e ===
            o("WAWebCustomerProfileAcquisitionSource")
              .PROFILE_ACQUISITION_SOURCE_ORGANIC
          ? s._(/*BTDS*/ "")
          : e ===
              o("WAWebCustomerProfileAcquisitionSource")
                .PROFILE_ACQUISITION_SOURCE_REFERRAL
            ? s._(/*BTDS*/ "")
            : e ===
                o("WAWebCustomerProfileAcquisitionSource")
                  .PROFILE_ACQUISITION_SOURCE_UNKNOWN
              ? s._(/*BTDS*/ "")
              : null;
    }
    function c(e) {
      var t = o("WAWebCustomerManagerLabelKey").toLabelKey(e);
      if (t === "") return null;
      for (var n of o("WAWebCustomerProfileAcquisitionSource")
        .PROFILE_ACQUISITION_SOURCE_ORDER) {
        var r = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toAcquisitionSourceFilterText(n);
        if (r != null && o("WAWebCustomerManagerLabelKey").toLabelKey(r) === t)
          return n;
      }
      for (var a of o("WAWebCustomerProfileAcquisitionSource")
        .PROFILE_ACQUISITION_SOURCE_ORDER) {
        var i = u(a);
        if (
          i != null &&
          o("WAWebCustomerManagerLabelKey").toLabelKey(String(i)) === t
        )
          return a;
      }
      for (var l of d()) {
        var s = l[0],
          c = l[1],
          m = l[2];
        if (
          t === c ||
          o("WAWebCustomerManagerLabelKey").toLabelKey(m.toString()) === t
        )
          return s;
      }
      return null;
    }
    function d() {
      return [
        [
          o("WAWebCustomerProfileAcquisitionSource")
            .PROFILE_ACQUISITION_SOURCE_CTWA,
          "ctwa ad",
          s._(/*BTDS*/ ""),
        ],
        [
          o("WAWebCustomerProfileAcquisitionSource")
            .PROFILE_ACQUISITION_SOURCE_ORGANIC,
          "organic",
          s._(/*BTDS*/ ""),
        ],
      ];
    }
    ((l.getAcquisitionSourceCellLabel = e),
      (l.getProfileAcquisitionSourceLabel = u),
      (l.getProfileAcquisitionSourceIdFromLabel = c));
  },
  226,
);
