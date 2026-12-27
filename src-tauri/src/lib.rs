// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

const TILING_DESKTOPS: [&str; 9] = [
    "hyprland", "sway", "i3", "niri", "bspwm", "river", "qtile", "awesome", "dwm",
];

#[tauri::command]
fn is_tiling() -> bool {
    std::env::var("XDG_CURRENT_DESKTOP")
        .unwrap_or_default()
        .to_lowercase()
        .split(':')
        .any(|desktop| TILING_DESKTOPS.contains(&desktop))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![is_tiling])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
