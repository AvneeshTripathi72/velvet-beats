#!/usr/bin/env python3
"""Patch react-native-track-player@4.1.2 for React Native 0.89 / New Architecture."""
from pathlib import Path

root = Path("node_modules/react-native-track-player/android/src/main/java/com/doublesymmetry/trackplayer")

# 1. Patch MusicModule.kt
music_module = root / "module/MusicModule.kt"
text = music_module.read_text()

# Fix nullable Bundle? arguments passed to Arguments.fromBundle(Bundle)
text = text.replace(
    "Arguments.fromBundle(musicService.tracks[index].originalItem)",
    "Arguments.fromBundle(musicService.tracks[index].originalItem ?: Bundle())",
)
text = text.replace(
    "musicService.tracks[musicService.getCurrentTrackIndex()].originalItem",
    "musicService.tracks[musicService.getCurrentTrackIndex()].originalItem ?: Bundle()",
)

# Convert `fun ...(...) = scope.launch { ... }` to block bodies returning Unit (void)
lines = text.splitlines(keepends=True)
out = []
i = 0
count = 0
while i < len(lines):
    line = lines[i]
    if "fun " in line and "= scope.launch {" in line:
        new_line = line.replace("= scope.launch {", "{ scope.launch {")
        out.append(new_line)
        brace_depth = new_line.count("{") - new_line.count("}")
        i += 1
        while i < len(lines) and brace_depth > 1:
            l = lines[i]
            brace_depth += l.count("{") - l.count("}")
            if brace_depth == 1:
                idx = l.rfind("}")
                out.append(l[: idx + 1] + " }\n")
            else:
                out.append(l)
            i += 1
        count += 1
        continue
    if "fun " in line and line.rstrip().endswith("=") and i + 1 < len(lines) and "scope.launch {" in lines[i + 1]:
        out.append(line.rstrip()[:-1] + "{\n")
        out.append(lines[i + 1])
        brace_depth = 1 + lines[i + 1].count("{") - lines[i + 1].count("}")
        i += 2
        while i < len(lines) and brace_depth > 1:
            l = lines[i]
            brace_depth += l.count("{") - l.count("}")
            if brace_depth == 1:
                idx = l.rfind("}")
                out.append(l[: idx + 1] + "\n")
                out.append("    }\n")
            else:
                out.append(l)
            i += 1
        count += 1
        continue
    out.append(line)
    i += 1

music_module.write_text("".join(out))
print(f"Patched MusicModule.kt ({count} methods)")

# 2. Patch MusicService.kt
music_service = root / "service/MusicService.kt"
svc = music_service.read_text()
old = "reactNativeHost.reactInstanceManager.currentReactContext"
new = "(application as? com.facebook.react.ReactApplication)?.reactHost?.currentReactContext"
replacements = svc.count(old)
music_service.write_text(svc.replace(old, new))
print(f"Patched MusicService.kt ({replacements} occurrences)")
