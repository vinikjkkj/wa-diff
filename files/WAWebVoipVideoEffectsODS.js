__d(
  "WAWebVoipVideoEffectsODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e: {
        if (e === "turned_on") {
          r("WAWebODS").incr("web.call.video_effects.turned_on");
          break e;
        }
        if (e === "turned_off") {
          r("WAWebODS").incr("web.call.video_effects.turned_off");
          break e;
        }
        if (e === "turned_back_on") {
          r("WAWebODS").incr("web.call.video_effects.turned_back_on");
          break e;
        }
        if (e === "restored") {
          r("WAWebODS").incr("web.call.video_effects.restored");
          break e;
        }
        if (e === "worker_start") {
          r("WAWebODS").incr("web.call.video_effects.worker_start");
          break e;
        }
        if (e === "worker_ready") {
          r("WAWebODS").incr("web.call.video_effects.worker_ready");
          break e;
        }
        if (e === "worker_init_failed_unsupported") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_init_failed.unsupported",
          );
          break e;
        }
        if (e === "worker_init_failed_software_gpu") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_init_failed.software_gpu",
          );
          break e;
        }
        if (e === "worker_init_failed_too_slow") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_init_failed.too_slow",
          );
          break e;
        }
        if (e === "worker_init_failed_error") {
          r("WAWebODS").incr("web.call.video_effects.worker_init_failed.error");
          break e;
        }
        if (e === "worker_unsupported_no_api") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_unsupported.no_api",
          );
          break e;
        }
        if (e === "worker_unsupported_no_simd") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_unsupported.no_simd",
          );
          break e;
        }
        if (e === "worker_unsupported_no_webgl2") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_unsupported.no_webgl2",
          );
          break e;
        }
        if (e === "worker_idle_stop") {
          r("WAWebODS").incr("web.call.video_effects.worker_idle_stop");
          break e;
        }
        if (e === "worker_recovery_context_lost") {
          r("WAWebODS").incr(
            "web.call.video_effects.worker_recovery.context_lost",
          );
          break e;
        }
        if (e === "worker_recovery_timeout") {
          r("WAWebODS").incr("web.call.video_effects.worker_recovery.timeout");
          break e;
        }
        if (e === "frame_timeout_hidden") {
          r("WAWebODS").incr("web.call.video_effects.frame_timeout.hidden");
          break e;
        }
        if (e === "frame_timeout_after_start") {
          r("WAWebODS").incr(
            "web.call.video_effects.frame_timeout.after_start",
          );
          break e;
        }
        if (e === "frame_timeout_after_change") {
          r("WAWebODS").incr(
            "web.call.video_effects.frame_timeout.after_change",
          );
          break e;
        }
        if (e === "frame_timeout_steady") {
          r("WAWebODS").incr("web.call.video_effects.frame_timeout.steady");
          break e;
        }
        if (e === "model_size_full") {
          r("WAWebODS").incr("web.call.video_effects.model_size.full");
          break e;
        }
        if (e === "model_size_medium") {
          r("WAWebODS").incr("web.call.video_effects.model_size.medium");
          break e;
        }
        if (e === "model_size_small") {
          r("WAWebODS").incr("web.call.video_effects.model_size.small");
          break e;
        }
        if (e === "model_size_step_down_medium") {
          r("WAWebODS").incr(
            "web.call.video_effects.model_size.step_down.medium",
          );
          break e;
        }
        if (e === "model_size_step_down_small") {
          r("WAWebODS").incr(
            "web.call.video_effects.model_size.step_down.small",
          );
          break e;
        }
        if (e === "model_size_remembered") {
          r("WAWebODS").incr("web.call.video_effects.model_size.remembered");
          break e;
        }
        if (e === "frame_rate_reduced") {
          r("WAWebODS").incr("web.call.video_effects.frame_rate.reduced");
          break e;
        }
        if (e === "warm_up_under_15") {
          r("WAWebODS").incr("web.call.video_effects.warm_up.under_15");
          break e;
        }
        if (e === "warm_up_15_to_25") {
          r("WAWebODS").incr("web.call.video_effects.warm_up.15_to_25");
          break e;
        }
        if (e === "warm_up_25_to_40") {
          r("WAWebODS").incr("web.call.video_effects.warm_up.25_to_40");
          break e;
        }
        if (e === "warm_up_40_to_55") {
          r("WAWebODS").incr("web.call.video_effects.warm_up.40_to_55");
          break e;
        }
        if (e === "warm_up_over_55") {
          r("WAWebODS").incr("web.call.video_effects.warm_up.over_55");
          break e;
        }
        if (e === "stopped_start_timeout") {
          r("WAWebODS").incr("web.call.video_effects.stopped.start_timeout");
          break e;
        }
        if (e === "stopped_start_error") {
          r("WAWebODS").incr("web.call.video_effects.stopped.start_error");
          break e;
        }
        if (e === "stopped_start_failed") {
          r("WAWebODS").incr("web.call.video_effects.stopped.start_failed");
          break e;
        }
        if (e === "stopped_failed") {
          r("WAWebODS").incr("web.call.video_effects.stopped.failed");
          break e;
        }
        if (e === "stopped_overloaded") {
          r("WAWebODS").incr("web.call.video_effects.stopped.overloaded");
          break e;
        }
        if (e === "stopped_too_slow") {
          r("WAWebODS").incr("web.call.video_effects.stopped.too_slow");
          break e;
        }
        if (e === "stopped_failed_context_lost") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.failed.context_lost",
          );
          break e;
        }
        if (e === "stopped_failed_frame_errors") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.failed.frame_errors",
          );
          break e;
        }
        if (e === "stopped_failed_post_error") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.failed.post_error",
          );
          break e;
        }
        if (e === "stopped_failed_timeout") {
          r("WAWebODS").incr("web.call.video_effects.stopped.failed.timeout");
          break e;
        }
        if (e === "stopped_failed_worker_error") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.failed.worker_error",
          );
          break e;
        }
        if (e === "stopped_overloaded_full") {
          r("WAWebODS").incr("web.call.video_effects.stopped.overloaded.full");
          break e;
        }
        if (e === "stopped_overloaded_medium") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.overloaded.medium",
          );
          break e;
        }
        if (e === "stopped_overloaded_small") {
          r("WAWebODS").incr("web.call.video_effects.stopped.overloaded.small");
          break e;
        }
        if (e === "stopped_start_error_chunk_load") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.start_error.chunk_load",
          );
          break e;
        }
        if (e === "stopped_start_error_context_lost") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.start_error.context_lost",
          );
          break e;
        }
        if (e === "stopped_start_error_init_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.start_error.init_failed",
          );
          break e;
        }
        if (e === "stopped_start_error_worker_error") {
          r("WAWebODS").incr(
            "web.call.video_effects.stopped.start_error.worker_error",
          );
          break e;
        }
        if (e === "custom_background_added") {
          r("WAWebODS").incr("web.call.video_effects.custom_background.added");
          break e;
        }
        if (e === "custom_background_no_dimensions") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.no_dimensions",
          );
          break e;
        }
        if (e === "custom_background_not_kept") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.not_kept",
          );
          break e;
        }
        if (e === "custom_background_not_removed") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.not_removed",
          );
          break e;
        }
        if (e === "custom_background_rejected_not_a_picture") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.rejected.not_a_picture",
          );
          break e;
        }
        if (e === "custom_background_rejected_too_large") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.rejected.too_large",
          );
          break e;
        }
        if (e === "custom_background_rejected_too_many_pixels") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.rejected.too_many_pixels",
          );
          break e;
        }
        if (e === "custom_background_rejected_unreadable") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.rejected.unreadable",
          );
          break e;
        }
        if (e === "custom_background_removed") {
          r("WAWebODS").incr(
            "web.call.video_effects.custom_background.removed",
          );
          break e;
        }
        if (e === "opened_from_menu") {
          r("WAWebODS").incr("web.call.video_effects.opened.menu");
          break e;
        }
        if (e === "opened_from_self_view") {
          r("WAWebODS").incr("web.call.video_effects.opened.self_view");
          break e;
        }
        if (e === "picked_none") {
          r("WAWebODS").incr("web.call.video_effects.picked.none");
          break e;
        }
        if (e === "picked_blur") {
          r("WAWebODS").incr("web.call.video_effects.picked.blur");
          break e;
        }
        if (e === "picked_color") {
          r("WAWebODS").incr("web.call.video_effects.picked.color");
          break e;
        }
        if (e === "picked_photo") {
          r("WAWebODS").incr("web.call.video_effects.picked.photo");
          break e;
        }
        if (e === "picked_picture") {
          r("WAWebODS").incr("web.call.video_effects.picked.picture");
          break e;
        }
        if (e === "blur_strength_changed_room_light") {
          r("WAWebODS").incr(
            "web.call.video_effects.blur_strength_changed.room.light",
          );
          break e;
        }
        if (e === "blur_strength_changed_room_medium") {
          r("WAWebODS").incr(
            "web.call.video_effects.blur_strength_changed.room.medium",
          );
          break e;
        }
        if (e === "blur_strength_changed_room_strong") {
          r("WAWebODS").incr(
            "web.call.video_effects.blur_strength_changed.room.strong",
          );
          break e;
        }
        if (e === "blur_strength_changed_room_strongest") {
          r("WAWebODS").incr(
            "web.call.video_effects.blur_strength_changed.room.strongest",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    l.logVideoEffects = e;
  },
  98,
);
