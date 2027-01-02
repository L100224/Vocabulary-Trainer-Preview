// ==========================================
// UI-Sprachen: Deutsch (de), Englisch (en)
// Globaler Fallback für alle anderen Sprachen: Englisch (en)
// ==========================================

const PRESET_LANGUAGES = [
    { code: 'en-US', key: 'lang_en_US' },
    { code: 'en-GB', key: 'lang_en_GB' },
    { code: 'es-ES', key: 'lang_es_ES' },
    { code: 'fr-FR', key: 'lang_fr_FR' },
    { code: 'it-IT', key: 'lang_it_IT' },
    { code: 'de-DE', key: 'lang_de_DE' }
];

const FALLBACK_LANG = 'en';

const TRANSLATIONS = {
    de: {
        // Eigene Sprache & Bezeichnungen der Fremdsprachen
        native_lang_name: "Deutsch",
        lang_en_US: "Englisch (US)",
        lang_en_GB: "Englisch (UK)",
        lang_es_ES: "Spanisch",
        lang_fr_FR: "Französisch",
        lang_it_IT: "Italienisch",
        lang_de_DE: "Deutsch",
        default_foreign_lang: "Fremdsprache",

        // App Header & Tabs
        app_title: "Vokabel Trainer",
        nav_home: "Home",
        nav_manager: "Manager",
        nav_settings: "Optionen",
        header_my_langs: "Meine Sprachen",
        header_add_lang: "Sprache hinzufügen",
        streak_badge_title: "Täglicher Lernstreak",

        // Dashboard (Home)
        stats_overview: "Lernübersicht",
        stats_total_words: "{count} Wörter gesamt",
        stats_total_word_single: "1 Wort gesamt",
        stat_due_today: "Heute fällig",
        stat_in_training: "Im Training",
        stat_due_tomorrow: "Morgen: {count} fällig",
        stat_still_new: "{count} noch neu",
        levels_overview_title: "Lernfortschritt nach Stufen",
        bar_lvl_0: "Neu (Stufe 0)",
        bar_lvl_1_3: "Lernen (Stufe 1-3)",
        bar_lvl_4_7: "Festigen (Stufe 4-7)",
        bar_lvl_8_plus: "Gemeistert (Stufe 8-10)",
        lbl_lvl_0: "Neu",
        lbl_lvl_1_3: "1–3",
        lbl_lvl_4_7: "4–7",
        lbl_lvl_8_plus: "8+",

        // Lektion starten & Gezielt üben
        start_lesson_title: "Wortschatz lernen",
        btn_start_lesson: "Vokabeln lernen (10 Wörter)",
        title_smart_lesson_source: "Quelle für neue Wörter",
        start_sentence_lesson_title: "Satzbau trainieren",
        btn_start_sentence_lesson: "Sätze lernen (5 Sätze)",
        title_smart_sentence_source: "Quelle für neue Sätze",
        smart_sentence_hint_due_many: "{count} fällige Sätze warten heute auf Wiederholung.",
        smart_sentence_hint_due_fill: "{count} Sätze fällig. Neue Sätze werden aufgefüllt aus:",
        smart_sentence_hint_all_done_new: "Alles wiederholt! Lerne neue Sätze aus:",
        smart_sentence_hint_all_mastered: "Ausgezeichnet! Alle Sätze sind aktuell gelernt.",
        smart_sentence_hint_empty: "Noch keine Sätze angelegt. Lege im Manager Sätze an!",
        alert_no_sentences_title: "Keine Sätze vorhanden",
        alert_no_sentences_msg: "Du hast noch keine Sätze in dieser Sprache angelegt. Markiere im Manager einen Eintrag als 'Satz', um hier zu trainieren.",
        cram_filter_all: "Alle (Wörter & Sätze)",
        cram_filter_words: "Nur Wörter",
        cram_filter_sentences: "Nur Sätze",
        cram_size_5: "5 Einträge",
        cram_size_10: "10 Einträge",
        cram_size_20: "20 Einträge",
        cram_size_50: "50 Einträge",
        cram_size_all: "Alle Einträge",
        btn_switch_to_keyboard: "⌨️ Tastatur nutzen",
        btn_switch_to_tiles: "🧩 Kacheln nutzen",
        cram_title: "Gezielt üben",
        cram_subtitle: "Übungsmodus: Verändert keine Stufen oder Fälligkeiten.",
        btn_start_cram: "Auswahl üben",
        select_source_all: "🎲 Alle Gruppen ({count} neu)",
        select_source_none: "📁 Ohne Gruppe ({count} neu)",
        select_source_group: "📁 {group} ({count} neu)",
        select_cram_all: "📚 Alle Vokabeln ({count})",
        select_cram_none: "📁 Ohne Gruppe ({count})",
        select_cram_new_today: "🌟 Nur heute neu hinzugekommen ({count})",
        select_cram_all_today: "🔄 Alle heute geübten ({count})",
        smart_hint_due_many: "{count} fällige Vokabeln warten heute auf Wiederholung.",
        smart_hint_due_fill: "{count} Vokabeln fällig. Neue Wörter werden aufgefüllt aus:",
        smart_hint_all_done_new: "Alles wiederholt! Lerne neue Wörter aus:",
        smart_hint_all_mastered: "Ausgezeichnet! Alle Vokabeln sind aktuell gelernt.",

        // Manager Tab & Paginierung
        manager_title: "Vokabel-Manager",
        placeholder_manager_search: "Vokabeln oder Gruppe suchen...",
        btn_clear_search_title: "Suche leeren",
        title_page_size_select: "Einträge pro Seite",
        page_size_25: "25 pro Seite",
        page_size_50: "50 pro Seite",
        page_size_100: "100 pro Seite",
        page_size_200: "200 pro Seite",
        page_size_all: "Alle anzeigen",
        btn_import: "⬇️ Import",
        btn_export: "⬆️ Exportieren",
        btn_new_word: "+ Neues Wort",
        th_group: "Gruppe",
        th_level: "Stufe",
        th_due: "Fälligkeit",
        th_action: "Aktion",
        due_today_badge: "Heute fällig",
        due_tomorrow_badge: "Morgen",
        btn_edit_title: "Bearbeiten",
        pagination_page_info: "Seite {current} von {total}",
        pagination_first: "Erste Seite",
        pagination_prev: "Vorherige Seite",
        pagination_next: "Nächste Seite",
        pagination_last: "Letzte Seite",
        bulk_selected_count: "{count} ausgewählt",
        bulk_export: "Exportieren",
        bulk_delete: "Löschen",
        empty_table_no_lang: "Bitte erst eine Sprache anlegen.",
        empty_table_no_words: "Keine Vokabeln vorhanden.",
        empty_table_no_matches: "Keine passenden Vokabeln gefunden.",

        // Settings Tab
        settings_title: "Einstellungen",
        setting_ui_lang: "App-Sprache",
        setting_ui_lang_desc: "Wähle die Sprache der Benutzeroberfläche.",
        setting_auto_speak: "Aussprache automatisch vorlesen",
        setting_auto_speak_desc: "Spielt fremdsprachige Wörter automatisch ab, sobald sie erscheinen.",
        setting_native_autocomplete: "Wortvorschlag in eigener Sprache",
        setting_native_autocomplete_desc: "Vervollständigt lange Wörter in deiner Sprache automatisch im Eingabefeld nach den ersten passenden Buchstaben.",
        setting_offline_voice: "Lokale Sprachpakete offline nutzen",
        setting_offline_voice_desc: "Ermöglicht Sprachausgabe ohne Internet, sofern das Sprachpaket installiert ist.",
        setting_sound_fx: "Soundeffekte aktivieren",
        setting_sound_fx_desc: "Spielt Klänge bei richtigen, falschen und abgeschlossenen Lektionen ab.",
        setting_backup_title: "Lernfortschritt & Backup",
        setting_backup_desc: "Exportiert nur gelernte Wörter (ab Stufe 1) mit ihren aktuellen Stufen und Fälligkeiten.",
        btn_export_progress: "⬆️ Fortschritt exportieren",
        setting_app_version: "App-Version",
        btn_check_update: "Nach Updates suchen",
        update_checking: "Prüfe...",

        // Session Screen (Lektionen)
        translate_to_target: "Übersetze auf {target}:",
        translate_to_native: "Übersetze auf Deutsch:",
        badge_new_word: "NEU",
        placeholder_answer: "Antwort eingeben...",
        sentence_slot_placeholder: "Kacheln antippen oder hierher ziehen",
        btn_check: "Prüfen",
        btn_next: "Weiter",
        feedback_correct: "Richtig!",
        feedback_typo: "Fast richtig! (Tippfehler)",
        feedback_wrong: "Falsch",
        feedback_solution: "Lösung:",
        feedback_listen_title: "Aussprache anhören",
        feedback_replay_title: "Nochmal anhören",
        streak_hint_blind_check: "Gut erkannt! Gleich noch einmal ohne Hilfe.",
        streak_hint_spelling: "Achte auf die genaue Schreibweise.",
        streak_hint_paused: "Für diese Runde pausiert – wartet gleich in der nächsten Lektion!",

        // Blitz Runde (Matching)
        matching_title: "Blitz-Runde ⚡",
        matching_subtitle: "Verbinde die Paare",
        matching_intro_title: "{count} neue Wörter ⚡",
        matching_outro_title: "Zusammenfassung ⚡",
        matching_stage_title_cram: "Übungsrunde",
        matching_stage_title_due: "Wiederholung fälliger Vokabeln",
        matching_stage_title_new: "Neue Wörter lernen",
        matching_stage_title_new_simple: "Neue Wörter",
        btn_matching_connect: "Paare verbinden...",
        btn_matching_to_exercise: "Weiter zu den Übungen",

        // Summary Screen
        summary_title_cram: "Übung beendet! 📚",
        summary_title_smart: "Lektion gemeistert! 🎉",
        summary_accuracy: "Genauigkeit",
        summary_duration: "Dauer",
        summary_lvl_up: "Aufgestiegen",
        summary_lvl_same: "Unverändert",
        summary_lvl_down: "Abgestiegen",
        summary_cram_notice: "📚 Übungsmodus: Stufen und Fälligkeiten blieben unverändert.",
        summary_show_details: "Details anzeigen ▾",
        summary_hide_details: "Details ausblenden ▴",
        summary_problem_title: "⚠️ Fokus-Wort der Runde",
        summary_problem_perfect: "🌟 Makellose Runde! Kein Wort hat dir Probleme bereitet.",
        summary_error_count: "{count}x falsch",
        summary_list_title: "Alle Vokabeln dieser Runde",
        btn_finish_session: "Zurück zum Home-Screen",

        // Modale: Meine Sprachen
        modal_languages_title: "Meine Sprachen",
        btn_edit_languages: "Bearbeiten",
        btn_done_editing: "Fertig",
        btn_add_language: "➕ Neue Sprache hinzufügen",
        btn_rename_lang_title: "Sprache umbenennen",
        btn_delete_lang_title: "Sprache löschen",
        modal_languages_empty: "Keine Sprachen angelegt.",
        words_count_badge: "{count} Wörter",
        word_count_badge_single: "1 Wort",

        // Modale: Neues / Bearbeiten Wort
        modal_word_title_new: "Neues Wort ({lang})",
        modal_word_title_edit: "Wort bearbeiten ({lang})",
        lbl_word_group: "Gruppe (Optional)",
        lbl_word_is_sentence: "Satz",
        badge_sentence_type: "Satz",
        btn_delete_word: "🗑️ Wort löschen",
        alert_word_exists: "⚠️ Dieser Eintrag existiert bereits:<br><strong>{nativeLang}:</strong> {native}<br><strong>{foreignLang}:</strong> {foreign}",
        alert_word_merge_native: "ℹ️ Für <strong>{native}</strong> existiert bereits: <em>{foreign}</em>.<br>Als alternative Bedeutung hinzufügen?",
        alert_word_merge_foreign: "ℹ️ Für <strong>{foreign}</strong> existiert bereits: <em>{native}</em>.<br>Als alternative Bedeutung hinzufügen?",
        btn_merge_to: "Zu \"{display}\" hinzufügen",
        btn_merge: "Zusammenführen",

        // Modale: Sprache hinzufügen & umbenennen
        modal_add_lang_title: "Sprache hinzufügen",
        lbl_lang_preset: "Auswahl",
        select_lang_placeholder: "Bitte wählen...",
        modal_rename_lang_title: "Sprache umbenennen",
        lbl_rename_lang: "Anzeigename (max. 30 Zeichen)",

        // Modale: Import
        modal_import_title: "Vokabeln werden importiert...",
        btn_cancel_import: "Import abbrechen",
        import_cancelling: "Wird abgebrochen...",
        import_progress_text: "{current} von {total} ({pct}%)",

        // Standard-Buttons
        btn_cancel: "Abbrechen",
        btn_confirm: "Bestätigen",
        btn_save: "Speichern",
        btn_delete: "Löschen",
        btn_understood: "Verstanden",
        btn_ok: "OK",

        // Toasts
        toast_auto_speak_on: "Automatische Aussprache aktiviert",
        toast_auto_speak_off: "Automatische Aussprache deaktiviert",
        toast_native_autocomplete_on: "Wortvorschlag in eigener Sprache aktiviert.",
        toast_native_autocomplete_off: "Wortvorschlag in eigener Sprache deaktiviert.",
        toast_sound_on: "Soundeffekte aktiviert",
        toast_sound_off: "Soundeffekte deaktiviert",
        toast_offline_voice_on: "Offline-Sprachausgabe aktiviert",
        toast_offline_voice_off: "Offline-Sprachausgabe deaktiviert",
        toast_word_saved: "Vokabel hinzugefügt.",
        toast_word_updated: "Vokabel aktualisiert.",
        toast_word_deleted: "Vokabel gelöscht.",
        toast_meaning_merged: "Alternative Bedeutung gespeichert.",
        toast_lang_added: "Sprache \"{name}\" hinzugefügt.",
        toast_lang_renamed: "Sprache in \"{name}\" umbenannt.",
        toast_lang_deleted: "Sprache \"{name}\" gelöscht.",
        toast_name_too_long: "Maximal 30 Zeichen erlaubt.",
        toast_name_exists: "Eine Sprache mit diesem Namen existiert bereits.",
        toast_export_success: "Export erfolgreich heruntergeladen.",
        toast_export_selection_success: "Auswahl exportiert.",
        toast_progress_export: "{count} Vokabeln mit Fortschritt exportiert.",
        toast_import_cancelled: "Import abgebrochen ({imported} hinzugefügt, {merged} ergänzt).",
        toast_words_bulk_deleted: "{count} Wörter gelöscht.",
        toast_back_to_exit: "Nochmal drücken zum Beenden",
        toast_sw_not_supported: "Service Worker wird in diesem Browser nicht unterstützt.",
        toast_sw_not_registered: "Kein aktiver Service Worker registriert.",
        toast_update_found: "Neues Update gefunden! App wird aktualisiert...",
        toast_update_downloading: "Update wird heruntergeladen...",
        toast_update_installed: "Neues Update installiert! App wird aktualisiert...",
        toast_update_up_to_date: "App ist auf dem neuesten Stand ({version}).",
        toast_update_error: "Fehler bei der Update-Prüfung.",

        // Dialoge & Alerts
        confirm_no_lang_title: "Keine Sprache vorhanden",
        confirm_no_lang_msg: "Du hast noch keine Sprache angelegt. Möchtest du jetzt eine neue Sprache hinzufügen?",
        btn_add_language_confirm: "Sprache hinzufügen",
        confirm_delete_lang_title: "Sprache löschen?",
        confirm_delete_lang_msg: "Möchtest du \"{name}\" inklusive aller {count} Vokabeln wirklich unwiderruflich löschen?",
        confirm_delete_word_title: "Wort löschen?",
        confirm_delete_word_msg: "Möchtest du diese Vokabel wirklich dauerhaft entfernen?",
        confirm_bulk_delete_title: "Ausgewählte löschen",
        confirm_bulk_delete_msg: "Möchtest du wirklich {count} ausgewählte Vokabeln löschen?",
        confirm_quit_session_title: "Lektion beenden?",
        confirm_quit_session_msg: "Möchtest du diese Runde wirklich verlassen? Bereits gemeisterte Vokabeln bleiben gespeichert.",
        btn_quit_session: "Lektion beenden",
        btn_continue_session: "Weitermachen",
        alert_no_words_export_title: "Hinweis",
        alert_no_words_export_msg: "Keine Vokabeln vorhanden, die exportiert werden können.",
        alert_no_progress_export_msg: "Es gibt noch keine gelernten Vokabeln (Stufe > 0) zum Exportieren.",
        alert_no_words_selected_msg: "Keine Vokabeln zum Export ausgewählt.",
        alert_empty_file_msg: "Die ausgewählte Datei enthält keine Vokabeln.",
        alert_no_valid_entries_msg: "In der Datei wurden keine gültigen Vokabel-Einträge gefunden.",
        alert_invalid_json_title: "Fehler",
        alert_invalid_json_msg: "Ungültige JSON-Datei beim Importieren.",
        alert_import_success_title: "Import abgeschlossen",
        alert_import_success_msg: "Ergebnis für {lang}:\n• {imported} neue Vokabeln hinzugefügt\n• {merged} Bedeutungen zusammengeführt",
        alert_too_few_words_title: "Zu wenige Vokabeln",
        alert_too_few_words_msg: "Füge mindestens 10 Wörter hinzu, um eine Lektion zu starten (aktuell: {count}/10).\n\nDu kannst deine vorhandenen Wörter bereits über 'Gezielt üben' wiederholen.",
        alert_all_done_title: "Alles erledigt! 🎉",
        alert_all_done_msg: "Für heute sind alle fälligen Vokabeln gelernt und es gibt keine neuen Wörter mehr in dieser Auswahl.\n\nFüge neue Wörter hinzu oder nutze 'Gezielt üben'.",
        alert_cram_empty_msg: "Keine Wörter in dieser Auswahl!",

        // Streak Tooltips
        streak_tooltip_completed: "🔥 <strong>{days}</strong><small>Heute erledigt ({lessons})</small>",
        streak_title_completed: "🔥 Streak: {days} – Für heute erledigt! ({lessons} heute)",
        streak_tooltip_increased: "🔥 <strong>{days}</strong><small>Streak erhöht!</small>",
        streak_title_increased: "🔥 Streak erhöht: {days}!",
        streak_tooltip_pending: "⏳ <strong>{days}</strong><small>Heute noch 1 Lektion nötig</small>",
        streak_title_pending: "⏳ Streak: {days} – Schließe 1 Lektion ab!",
        streak_tooltip_saved: "🔥 <strong>{days}</strong><small>Streak gerettet!</small>",
        streak_title_saved: "🔥 Streak gerettet! {days}!",
        streak_tooltip_at_risk: "⚠️ <strong>Streak in Gefahr!</strong><small>Noch {lessons} zur Rettung ({done}/3)</small>",
        streak_title_at_risk: "⚠️ Streak in Gefahr! Lerne heute noch {lessons} zur Rettung! ({done}/3)",
        streak_tooltip_new: "🔥 <strong>1 Tag</strong><small>Neuer Streak gestartet!</small>",
        streak_title_new: "🔥 Neuer Streak gestartet: 1 Tag!",
        streak_tooltip_inactive: "⚪ <strong>Kein aktiver Streak</strong><small>Starte heute mit 1 Lektion</small>",
        streak_title_inactive: "⚪ Streak starten: Schließe heute 1 Lektion ab!",
        streak_default_label: "Lernstreak",

        format_days: count => count === 1 ? '1 Tag' : `${count} Tage`,
        format_lessons: count => count === 1 ? '1 Lektion' : `${count} Lektionen`,
        sec_short: "Sek."
    },

    en: {
        // Native & foreign language names
        native_lang_name: "English",
        lang_en_US: "English (US)",
        lang_en_GB: "English (UK)",
        lang_es_ES: "Spanish",
        lang_fr_FR: "French",
        lang_it_IT: "Italian",
        lang_de_DE: "German",
        default_foreign_lang: "Foreign language",

        // App Header & Tabs
        app_title: "Vocabulary Trainer",
        nav_home: "Home",
        nav_manager: "Manager",
        nav_settings: "Settings",
        header_my_langs: "My Languages",
        header_add_lang: "Add language",
        streak_badge_title: "Daily learning streak",

        // Dashboard (Home)
        stats_overview: "Learning Overview",
        stats_total_words: "{count} words total",
        stats_total_word_single: "1 word total",
        stat_due_today: "Due today",
        stat_in_training: "In training",
        stat_due_tomorrow: "Tomorrow: {count} due",
        stat_still_new: "{count} still new",
        levels_overview_title: "Progress by level",
        bar_lvl_0: "New (Level 0)",
        bar_lvl_1_3: "Learning (Level 1-3)",
        bar_lvl_4_7: "Practicing (Level 4-7)",
        bar_lvl_8_plus: "Mastered (Level 8-10)",
        lbl_lvl_0: "New",
        lbl_lvl_1_3: "1–3",
        lbl_lvl_4_7: "4–7",
        lbl_lvl_8_plus: "8+",

        // Start Lesson & Targeted Practice
        start_lesson_title: "Learn Vocabulary",
        btn_start_lesson: "Learn vocabulary (10 words)",
        title_smart_lesson_source: "Source for new words",
        start_sentence_lesson_title: "Practice Sentences",
        btn_start_sentence_lesson: "Learn sentences (5 sentences)",
        title_smart_sentence_source: "Source for new sentences",
        smart_sentence_hint_due_many: "{count} due sentences waiting for review today.",
        smart_sentence_hint_due_fill: "{count} sentences due. Filling remaining with new sentences from:",
        smart_sentence_hint_all_done_new: "All caught up! Learn new sentences from:",
        smart_sentence_hint_all_mastered: "Excellent! All sentences are currently reviewed.",
        smart_sentence_hint_empty: "No sentences yet. Add sentences in the Manager!",
        alert_no_sentences_title: "No sentences available",
        alert_no_sentences_msg: "You haven't added any sentences in this language yet. Mark an entry as 'Sentence' in the Manager to practice here.",
        cram_filter_all: "All (Words & Sentences)",
        cram_filter_words: "Words only",
        cram_filter_sentences: "Sentences only",
        cram_size_5: "5 entries",
        cram_size_10: "10 entries",
        cram_size_20: "20 entries",
        cram_size_50: "50 entries",
        cram_size_all: "All entries",
        btn_switch_to_keyboard: "⌨️ Use keyboard",
        btn_switch_to_tiles: "🧩 Use tiles",
        cram_title: "Targeted Practice",
        cram_subtitle: "Practice mode: Does not modify levels or due dates.",
        btn_start_cram: "Practice selection",
        select_source_all: "🎲 All groups ({count} new)",
        select_source_none: "📁 Without group ({count} new)",
        select_source_group: "📁 {group} ({count} new)",
        select_cram_all: "📚 All words ({count})",
        select_cram_none: "📁 Without group ({count})",
        select_cram_new_today: "🌟 Added today only ({count})",
        select_cram_all_today: "🔄 Practiced today ({count})",
        smart_hint_due_many: "{count} due words waiting for review today.",
        smart_hint_due_fill: "{count} words due. Filling remaining with new words from:",
        smart_hint_all_done_new: "All caught up! Learn new words from:",
        smart_hint_all_mastered: "Excellent! All words are currently reviewed.",

        // Manager Tab & Pagination
        manager_title: "Vocabulary Manager",
        placeholder_manager_search: "Search words or group...",
        btn_clear_search_title: "Clear search",
        title_page_size_select: "Entries per page",
        page_size_25: "25 per page",
        page_size_50: "50 per page",
        page_size_100: "100 per page",
        page_size_200: "200 per page",
        page_size_all: "Show all",
        btn_import: "⬇️ Import",
        btn_export: "⬆️ Export",
        btn_new_word: "+ New Word",
        th_group: "Group",
        th_level: "Level",
        th_due: "Due Date",
        th_action: "Action",
        due_today_badge: "Due today",
        due_tomorrow_badge: "Tomorrow",
        btn_edit_title: "Edit",
        pagination_page_info: "Page {current} of {total}",
        pagination_first: "First page",
        pagination_prev: "Previous page",
        pagination_next: "Next page",
        pagination_last: "Last page",
        bulk_selected_count: "{count} selected",
        bulk_export: "Export",
        bulk_delete: "Delete",
        empty_table_no_lang: "Please add a language first.",
        empty_table_no_words: "No vocabulary found.",
        empty_table_no_matches: "No matching vocabulary found.",

        // Settings Tab
        settings_title: "Settings",
        setting_ui_lang: "App Language",
        setting_ui_lang_desc: "Choose interface language.",
        setting_auto_speak: "Auto pronunciation",
        setting_auto_speak_desc: "Automatically pronounce words as soon as they appear.",
        setting_native_autocomplete: "Word suggestion in your language",
        setting_native_autocomplete_desc: "Automatically completes long words in your language after the first matching letters.",
        setting_offline_voice: "Use local speech voices offline",
        setting_offline_voice_desc: "Enables pronunciation without internet if voice package is installed.",
        setting_sound_fx: "Sound effects",
        setting_sound_fx_desc: "Plays sound feedback on correct, wrong, and completed lessons.",
        setting_backup_title: "Progress & Backup",
        setting_backup_desc: "Exports practiced words (level 1+) with their current levels and schedules.",
        btn_export_progress: "⬆️ Export progress",
        setting_app_version: "App version",
        btn_check_update: "Check for updates",
        update_checking: "Checking...",

        // Session Screen (Lessons)
        translate_to_target: "Translate to {target}:",
        translate_to_native: "Translate to English:",
        badge_new_word: "NEW",
        placeholder_answer: "Type your answer...",
        sentence_slot_placeholder: "Tap tiles or drag them here",
        btn_check: "Check",
        btn_next: "Next",
        feedback_correct: "Correct!",
        feedback_typo: "Almost correct! (Typo)",
        feedback_wrong: "Wrong",
        feedback_solution: "Answer:",
        feedback_listen_title: "Listen to pronunciation",
        feedback_replay_title: "Listen again",
        streak_hint_blind_check: "Well done! Try it again now without hints.",
        streak_hint_spelling: "Watch out for exact spelling.",
        streak_hint_paused: "Paused for this round – waiting in your next lesson!",

        // Match Round (Blitz)
        matching_title: "Match Round ⚡",
        matching_subtitle: "Connect matching pairs",
        matching_intro_title: "{count} new words ⚡",
        matching_outro_title: "Review ⚡",
        matching_stage_title_cram: "Practice round",
        matching_stage_title_due: "Review of due words",
        matching_stage_title_new: "Learn new words",
        matching_stage_title_new_simple: "New words",
        btn_matching_connect: "Connecting pairs...",
        btn_matching_to_exercise: "Continue to exercises",

        // Summary Screen
        summary_title_cram: "Practice complete! 📚",
        summary_title_smart: "Lesson mastered! 🎉",
        summary_accuracy: "Accuracy",
        summary_duration: "Duration",
        summary_lvl_up: "Leveled Up",
        summary_lvl_same: "Unchanged",
        summary_lvl_down: "Leveled Down",
        summary_cram_notice: "📚 Practice mode: Levels and due dates remained unchanged.",
        summary_show_details: "Show details ▾",
        summary_hide_details: "Hide details ▴",
        summary_problem_title: "⚠️ Focus word of this round",
        summary_problem_perfect: "🌟 Flawless round! Not a single mistake.",
        summary_error_count: "{count}x wrong",
        summary_list_title: "All words from this round",
        btn_finish_session: "Back to Home Screen",

        // Modals: My Languages
        modal_languages_title: "My Languages",
        btn_edit_languages: "Edit",
        btn_done_editing: "Done",
        btn_add_language: "➕ Add new language",
        btn_rename_lang_title: "Rename language",
        btn_delete_lang_title: "Delete language",
        modal_languages_empty: "No languages created yet.",
        words_count_badge: "{count} words",
        word_count_badge_single: "1 word",

        // Modals: New / Edit Word
        modal_word_title_new: "New Word ({lang})",
        modal_word_title_edit: "Edit Word ({lang})",
        lbl_word_group: "Group (Optional)",
        lbl_word_is_sentence: "Sentence",
        badge_sentence_type: "Sentence",
        btn_delete_word: "🗑️ Delete word",
        alert_word_exists: "⚠️ This entry already exists:<br><strong>{nativeLang}:</strong> {native}<br><strong>{foreignLang}:</strong> {foreign}",
        alert_word_merge_native: "ℹ️ An entry for <strong>{native}</strong> already exists: <em>{foreign}</em>.<br>Add as alternative translation?",
        alert_word_merge_foreign: "ℹ️ An entry for <strong>{foreign}</strong> already exists: <em>{native}</em>.<br>Add as alternative translation?",
        btn_merge_to: "Add to \"{display}\"",
        btn_merge: "Merge",

        // Modals: Add & Rename Language
        modal_add_lang_title: "Add Language",
        lbl_lang_preset: "Selection",
        select_lang_placeholder: "Please choose...",
        modal_rename_lang_title: "Rename Language",
        lbl_rename_lang: "Display name (max 30 chars)",

        // Modals: Import
        modal_import_title: "Importing vocabulary...",
        btn_cancel_import: "Cancel import",
        import_cancelling: "Cancelling...",
        import_progress_text: "{current} of {total} ({pct}%)",

        // Standard Buttons
        btn_cancel: "Cancel",
        btn_confirm: "Confirm",
        btn_save: "Save",
        btn_delete: "Delete",
        btn_understood: "Understood",
        btn_ok: "OK",

        // Toasts
        toast_auto_speak_on: "Automatic pronunciation enabled",
        toast_auto_speak_off: "Automatic pronunciation disabled",
        toast_native_autocomplete_on: "Word suggestion in your language enabled.",
        toast_native_autocomplete_off: "Word suggestion in your language disabled.",
        toast_sound_on: "Sound effects enabled",
        toast_sound_off: "Sound effects disabled",
        toast_offline_voice_on: "Offline voice output enabled",
        toast_offline_voice_off: "Offline voice output disabled",
        toast_word_saved: "Word added.",
        toast_word_updated: "Word updated.",
        toast_word_deleted: "Word deleted.",
        toast_meaning_merged: "Alternative translation saved.",
        toast_lang_added: "Language \"{name}\" added.",
        toast_lang_renamed: "Language renamed to \"{name}\".",
        toast_lang_deleted: "Language \"{name}\" deleted.",
        toast_name_too_long: "Maximum 30 characters allowed.",
        toast_name_exists: "A language with this name already exists.",
        toast_export_success: "Export downloaded successfully.",
        toast_export_selection_success: "Selection exported.",
        toast_progress_export: "{count} words exported with progress.",
        toast_import_cancelled: "Import cancelled ({imported} added, {merged} merged).",
        toast_words_bulk_deleted: "{count} words deleted.",
        toast_back_to_exit: "Press again to exit",
        toast_sw_not_supported: "Service Worker is not supported in this browser.",
        toast_sw_not_registered: "No active Service Worker registered.",
        toast_update_found: "New update found! Reloading app...",
        toast_update_downloading: "Downloading update...",
        toast_update_installed: "New update installed! Reloading app...",
        toast_update_up_to_date: "App is up to date ({version}).",
        toast_update_error: "Error while checking for updates.",

        // Dialogs & Alerts
        confirm_no_lang_title: "No language available",
        confirm_no_lang_msg: "You haven't added a language yet. Would you like to add one now?",
        btn_add_language_confirm: "Add language",
        confirm_delete_lang_title: "Delete language?",
        confirm_delete_lang_msg: "Do you really want to permanently delete \"{name}\" along with all {count} words?",
        confirm_delete_word_title: "Delete word?",
        confirm_delete_word_msg: "Do you really want to permanently delete this word?",
        confirm_bulk_delete_title: "Delete selected",
        confirm_bulk_delete_msg: "Do you really want to delete {count} selected words?",
        confirm_quit_session_title: "Quit lesson?",
        confirm_quit_session_msg: "Do you really want to leave this session? Mastered words remain saved.",
        btn_quit_session: "Quit lesson",
        btn_continue_session: "Keep going",
        alert_no_words_export_title: "Notice",
        alert_no_words_export_msg: "No vocabulary available to export.",
        alert_no_progress_export_msg: "No learned words (Level > 0) available to export.",
        alert_no_words_selected_msg: "No words selected for export.",
        alert_empty_file_msg: "The selected file contains no words.",
        alert_no_valid_entries_msg: "No valid vocabulary entries found in file.",
        alert_invalid_json_title: "Error",
        alert_invalid_json_msg: "Invalid JSON file during import.",
        alert_import_success_title: "Import completed",
        alert_import_success_msg: "Result for {lang}:\n• {imported} new words added\n• {merged} translations merged",
        alert_too_few_words_title: "Not enough vocabulary",
        alert_too_few_words_msg: "Add at least 10 words to start a lesson (currently: {count}/10).\n\nYou can review your existing words via 'Targeted Practice'.",
        alert_all_done_title: "All done! 🎉",
        alert_all_done_msg: "All due words have been learned for today and there are no new words left in this selection.\n\nAdd new words or use 'Targeted Practice'.",
        alert_cram_empty_msg: "No words in this selection!",

        // Streak Tooltips
        streak_tooltip_completed: "🔥 <strong>{days}</strong><small>Done today ({lessons})</small>",
        streak_title_completed: "🔥 Streak: {days} – Done for today! ({lessons} today)",
        streak_tooltip_increased: "🔥 <strong>{days}</strong><small>Streak increased!</small>",
        streak_title_increased: "🔥 Streak increased: {days}!",
        streak_tooltip_pending: "⏳ <strong>{days}</strong><small>1 lesson still needed today</small>",
        streak_title_pending: "⏳ Streak: {days} – Complete 1 lesson!",
        streak_tooltip_saved: "🔥 <strong>{days}</strong><small>Streak rescued!</small>",
        streak_title_saved: "🔥 Streak rescued! {days}!",
        streak_tooltip_at_risk: "⚠️ <strong>Streak at risk!</strong><small>{lessons} left to save it ({done}/3)</small>",
        streak_title_at_risk: "⚠️ Streak at risk! Complete {lessons} today to save it! ({done}/3)",
        streak_tooltip_new: "🔥 <strong>1 day</strong><small>New streak started!</small>",
        streak_title_new: "🔥 New streak started: 1 day!",
        streak_tooltip_inactive: "⚪ <strong>No active streak</strong><small>Start today with 1 lesson</small>",
        streak_title_inactive: "⚪ Start streak: Complete 1 lesson today!",
        streak_default_label: "Learning streak",

        format_days: count => count === 1 ? '1 day' : `${count} days`,
        format_lessons: count => count === 1 ? '1 lesson' : `${count} lessons`,
        sec_short: "sec."
    }
};

// ==========================================
// TRANSLATION ENGINE & HELPER FUNCTIONS
// ==========================================

const SUPPORTED_LANGUAGES = ['de', 'en'];

function detectInitialLanguage() {
    const saved = localStorage.getItem('vocab_ui_lang');
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
        return saved;
    }
    const navLang = (navigator.language || navigator.userLanguage || FALLBACK_LANG).slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGUAGES.includes(navLang)) {
        return navLang;
    }
    return FALLBACK_LANG;
}

let currentUiLang = detectInitialLanguage();

function t(key, params = {}) {
    const langDict = TRANSLATIONS[currentUiLang] || TRANSLATIONS[FALLBACK_LANG];
    const fallbackDict = TRANSLATIONS[FALLBACK_LANG];
    let val = langDict[key] !== undefined
        ? langDict[key]
        : (fallbackDict[key] !== undefined ? fallbackDict[key] : key);

    if (typeof val === 'function') {
        return val(params);
    }

    let text = String(val);
    for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
}

// Helfer: Liefert den Namen der Muttersprache in der eigenen Sprache ("Deutsch", "English")
function getNativeLanguageName() {
    return t('native_lang_name');
}

// Helfer: Liefert den lokalisierten Namen einer Fremdsprache anhand des Sprachcodes
function getLocalizedLanguageName(langCode, fallbackName = '') {
    if (!langCode) return fallbackName || t('default_foreign_lang');
    const clean = langCode.replace('-', '_');
    const key = `lang_${clean}`;
    const langDict = TRANSLATIONS[currentUiLang] || TRANSLATIONS[FALLBACK_LANG];
    if (langDict[key]) return langDict[key];
    if (TRANSLATIONS[FALLBACK_LANG][key]) return TRANSLATIONS[FALLBACK_LANG][key];
    return fallbackName || langCode;
}

function formatDays(count) {
    const langDict = TRANSLATIONS[currentUiLang] || TRANSLATIONS[FALLBACK_LANG];
    const fn = langDict.format_days || TRANSLATIONS[FALLBACK_LANG].format_days;
    return fn ? fn(count) : (count === 1 ? '1 day' : `${count} days`);
}

function formatLessons(count) {
    const langDict = TRANSLATIONS[currentUiLang] || TRANSLATIONS[FALLBACK_LANG];
    const fn = langDict.format_lessons || TRANSLATIONS[FALLBACK_LANG].format_lessons;
    return fn ? fn(count) : (count === 1 ? '1 lesson' : `${count} lessons`);
}

function formatDuration(ms) {
    const totalSec = Math.max(1, Math.round(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    const langDict = TRANSLATIONS[currentUiLang] || TRANSLATIONS[FALLBACK_LANG];
    const sLabel = langDict.sec_short || TRANSLATIONS[FALLBACK_LANG].sec_short || 's';
    if (mins === 0) {
        return `${secs} ${sLabel}`;
    }
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

function applyUiTranslations() {
    document.documentElement.lang = currentUiLang;

    // Textinhalte
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    // Platzhalter
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Tooltips & Titel
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        el.title = t(key);
    });

    // Barrierefreiheit (aria-label)
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria-label');
        el.setAttribute('aria-label', t(key));
    });
}

function setUiLanguage(langCode) {
    // Nicht unterstützte Sprachen fallen automatisch auf Englisch zurück
    const targetLang = SUPPORTED_LANGUAGES.includes(langCode) ? langCode : FALLBACK_LANG;
    currentUiLang = targetLang;
    localStorage.setItem('vocab_ui_lang', targetLang);

    const selectEl = document.getElementById('settingUiLanguageSelect');
    if (selectEl && selectEl.value !== targetLang) {
        selectEl.value = targetLang;
    }

    applyUiTranslations();
    window.dispatchEvent(new CustomEvent('uiLanguageChanged', { detail: { lang: targetLang } }));
}