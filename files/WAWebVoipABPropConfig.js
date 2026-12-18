__d(
  "WAWebVoipABPropConfig",
  [],
  function (t, n, r, o, a, i) {
    var e = [
        {
          abProp: "heartbeat_interval_s",
          wasmKey: "heartbeat_interval_s",
          type: "int",
        },
        {
          abProp: "lobby_timeout_min",
          wasmKey: "lobby_timeout_min",
          type: "int",
        },
        {
          abProp: "max_num_participants_for_ss",
          wasmKey: "max_num_participants_for_ss",
          type: "int",
        },
        {
          abProp: "calling_screen_share_milestone_version",
          wasmKey: "calling_screen_share_milestone_version",
          type: "int",
        },
        {
          abProp: "calling_enable_dual_stream_receiver",
          wasmKey: "calling_enable_dual_stream_receiver",
          type: "bool",
        },
        {
          abProp: "calling_dual_stream_camera_auto_off_enabled",
          wasmKey: "enable_dual_stream_camera_auto_off",
          type: "bool",
        },
        {
          abProp: "calling_dual_stream_camera_auto_off_include_low_data_usage",
          wasmKey: "dual_stream_camera_auto_off_include_low_data_usage",
          type: "bool",
        },
        {
          abProp: "calling_dual_stream_camera_auto_off_battery_threshold_pct",
          wasmKey: "dual_stream_camera_auto_off_battery_threshold_pct",
          type: "int",
        },
        {
          abProp: "calling_dual_stream_camera_auto_off_poor_network_time_ms",
          wasmKey: "dual_stream_camera_auto_off_poor_network_time_ms",
          type: "int",
        },
        {
          abProp: "max_group_size_for_long_ringtone",
          wasmKey: "max_group_size_for_long_ringtone",
          type: "int",
        },
        {
          abProp: "app_exit_reason_version",
          wasmKey: "app_exit_reason_version",
          type: "int",
        },
        {
          abProp: "enable_av_downgrade_1on1",
          wasmKey: "enable_av_downgrade",
          type: "bool",
        },
        {
          abProp: "enable_new_user_action_stanza_for_raise_hand_sender",
          wasmKey: "enable_new_user_action_stanza_for_raise_hand_sender",
          type: "bool",
        },
        {
          abProp: "enable_web_voip_audio_driver_lifetime_fix",
          wasmKey: "enable_web_voip_audio_driver_lifetime_fix",
          type: "bool",
        },
        {
          abProp: "web_voip_audio_pipeline_v2",
          wasmKey: "web_voip_audio_pipeline_v2",
          type: "bool",
        },
        {
          abProp: "wa_web_console_log_level",
          wasmKey: "log_level",
          type: "int",
        },
        {
          abProp: "enable_webcodec_video_encode",
          wasmKey: "enable_webcodec_video_encode",
          type: "bool",
        },
        {
          abProp: "audio_level_speaking_threshold",
          wasmKey: "audio_level_speaking_threshold",
          type: "int",
        },
        {
          abProp: "calling_rust_migration_bitmap",
          wasmKey: "calling_rust_migration_bitmap",
          type: "int",
        },
        {
          abProp: "calling_rust_migration_incoming_stanza_bitmap",
          wasmKey: "calling_rust_migration_incoming_stanza_bitmap",
          type: "int",
        },
        {
          abProp: "calling_rust_migration_incoming_ack_stanza_bitmap",
          wasmKey: "calling_rust_migration_incoming_ack_stanza_bitmap",
          type: "int",
        },
        {
          abProp: "enable_init_bwe_for_group_call",
          wasmKey: "enable_init_bwe_for_group_call",
          type: "bool",
        },
        {
          abProp: "enable_ring_for_gc_on_offer_expire",
          wasmKey: "enable_ring_for_gc_on_offer_expire",
          type: "bool",
        },
        {
          abProp: "report_call_replayer_id",
          wasmKey: "allow_reporting_call_replayer_id",
          type: "bool",
        },
        {
          abProp: "enable_offer_v2_upgrade",
          wasmKey: "enable_offer_v2_upgrade",
          type: "bool",
        },
        {
          abProp: "call_screening_callee_version",
          wasmKey: "call_screening_callee_version",
          type: "int",
        },
        {
          abProp: "call_screening_caller_version",
          wasmKey: "call_screening_caller_version",
          type: "int",
        },
        {
          abProp: "voice_chat_companion_experience_version",
          wasmKey: "voice_chat_companion_experience_version",
          type: "int",
        },
        {
          abProp: "voice_ai_conversation_starter_latency_tracking",
          wasmKey: "voice_ai_conversation_starter_latency_tracking",
          type: "bool",
        },
        {
          abProp: "enable_waiting_room_logging",
          wasmKey: "enable_waiting_room_logging",
          type: "bool",
        },
        {
          abProp: "default_endpoint_thread_poll_timeout",
          wasmKey: "default_endpoint_thread_poll_timeout",
          type: "int",
        },
        {
          abProp: "attach_transport_rtx",
          wasmKey: "attach_transport_rtx",
          type: "bool",
        },
        {
          abProp: "attach_invitee_user_pn_in_offer",
          wasmKey: "attach_invitee_user_pn_in_offer",
          type: "bool",
        },
        {
          abProp: "call_setup_definition_fix",
          wasmKey: "call_setup_definition_fix",
          type: "bool",
        },
        {
          abProp: "calling_rust_migration_scope1_bitmap",
          wasmKey: "calling_rust_migration_scope1_bitmap",
          type: "int",
        },
        { abProp: "aigc_version", wasmKey: "aigc_version", type: "int" },
        {
          abProp: "call_admin_version",
          wasmKey: "call_admin_version",
          type: "int",
        },
        {
          abProp: "ignore_joinable_terminate_on_expired_offer",
          wasmKey: "ignore_joinable_terminate_on_expired_offer",
          type: "bool",
        },
        {
          abProp: "vid_stream_pause_resume_jb_reset_threshold_ms",
          wasmKey: "vid_stream_pause_resume_jb_reset_threshold_ms",
          type: "int",
        },
        {
          abProp: "voip_stack_incoming_message_ownership_transfer",
          wasmKey: "voip_stack_incoming_message_ownership_transfer",
          type: "bool",
        },
        {
          abProp: "enable_1on1_call_transfer_entry_point",
          wasmKey: "enable_1on1_call_transfer_entry_point",
          type: "bool",
        },
        {
          abProp: "enable_1on1_call_transfer_switchable",
          wasmKey: "enable_1on1_call_transfer_switchable",
          type: "bool",
        },
        {
          abProp: "enable_call_transfer_auto_switch",
          wasmKey: "enable_call_transfer_auto_switch",
          type: "bool",
        },
        {
          abProp: "voip_enable_1to1_accepted_elsewhere_call_log_update",
          wasmKey: "voip_enable_1to1_accepted_elsewhere_call_log_update",
          type: "bool",
        },
        {
          abProp: "web_voip_ml_disable_threadpool",
          wasmKey: "web_voip_ml_disable_threadpool",
          type: "bool",
        },
        {
          abProp: "web_voip_relay_send_wake_and_copy",
          wasmKey: "web_voip_relay_send_wake_and_copy",
          type: "bool",
        },
        {
          abProp: "web_voip_ml_check_model_file_exists",
          wasmKey: "web_voip_ml_check_model_file_exists",
          type: "bool",
        },
      ],
      l = e;
    i.default = l;
  },
  66,
);
