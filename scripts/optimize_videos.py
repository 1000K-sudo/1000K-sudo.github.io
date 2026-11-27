import os
import subprocess
import shutil

VIDEOS = [
    {
        "file": "doll_manipulation_x2",
        "mp4_args": ["-vf", "scale=-2:720", "-c:v", "libx264", "-preset", "slow", "-crf", "30"],
        "webm_args": ["-vf", "scale=-2:720", "-c:v", "libvpx-vp9", "-b:v", "220k", "-crf", "42", "-deadline", "good", "-cpu-used", "4"]
    },
    {
        "file": "eval_kairos_rl",
        "mp4_args": ["-vf", "scale=-2:720", "-c:v", "libx264", "-preset", "slow", "-crf", "32"],
        "webm_args": ["-vf", "scale=-2:720", "-c:v", "libvpx-vp9", "-b:v", "120k", "-crf", "45", "-deadline", "good", "-cpu-used", "4"]
    },
    {
        "file": "mallette_manipulation_x2",
        "mp4_args": ["-vf", "scale=-2:720", "-c:v", "libx264", "-preset", "slow", "-crf", "28"],
        "webm_args": ["-vf", "scale=-2:720", "-c:v", "libvpx-vp9", "-b:v", "350k", "-crf", "38", "-deadline", "good", "-cpu-used", "4"]
    },
    {
        "file": "video_1_Navigation_x2",
        "mp4_args": ["-vf", "scale=-2:720", "-c:v", "libx264", "-preset", "slow", "-crf", "36"],
        "webm_args": ["-vf", "scale=-2:540", "-c:v", "libvpx-vp9", "-b:v", "60k", "-crf", "50", "-deadline", "good", "-cpu-used", "4"]
    }
]

media_dir = "assets/media"
orig_dir = os.path.join(media_dir, "originals")
os.makedirs(orig_dir, exist_ok=True)

print("Starting video compression into MP4 and WebM (target < 1000 KB each)...")

for v in VIDEOS:
    base = v["file"]
    src = os.path.join(media_dir, f"{base}.mp4")
    orig_backup = os.path.join(orig_dir, f"{base}.mp4")

    # Backup if not already backed up
    if not os.path.exists(orig_backup) and os.path.exists(src):
        shutil.copy2(src, orig_backup)
        print(f"Backed up original {src} -> {orig_backup}")

    input_file = orig_backup if os.path.exists(orig_backup) else src
    orig_size = os.path.getsize(input_file) / (1024 * 1024)

    out_mp4 = os.path.join(media_dir, f"{base}_opt.mp4")
    out_webm = os.path.join(media_dir, f"{base}.webm")

    # Encode MP4
    cmd_mp4 = [
        "ffmpeg", "-y", "-i", input_file,
        *v["mp4_args"],
        "-an", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        out_mp4
    ]
    subprocess.run(cmd_mp4, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    mp4_sz = os.path.getsize(out_mp4) / 1024

    # Encode WebM
    cmd_webm = [
        "ffmpeg", "-y", "-i", input_file,
        *v["webm_args"],
        "-an",
        out_webm
    ]
    subprocess.run(cmd_webm, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    webm_sz = os.path.getsize(out_webm) / 1024

    # Replace MP4 in media dir with the optimized version
    shutil.move(out_mp4, os.path.join(media_dir, f"{base}.mp4"))

    print(f"[{base}] Orig: {orig_size:.2f} MB | MP4: {mp4_sz:.1f} KB | WebM: {webm_sz:.1f} KB | Under 1MB: {mp4_sz < 1024 and webm_sz < 1024}")

print("All videos successfully compressed!")
