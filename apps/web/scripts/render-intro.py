"""Render the original KANORA scenery into a 14-second cinematic intro.

Run with Python and FFmpeg installed: python scripts/render-intro.py
An alternate FFmpeg executable may be supplied as the first argument.
The live logo and petals are rendered separately by the web application.
"""

from pathlib import Path
import subprocess
import sys

WEB = Path(__file__).resolve().parents[1]
SCENERY = WEB / "public" / "intro" / "moonlit-sakura.webp"
OUTPUT = WEB / "public" / "intro" / "moonlit-sakura-intro.mp4"
FFMPEG = sys.argv[1] if len(sys.argv) > 1 else "ffmpeg"

# Three camera moves crossfade from the moon and Fuji to the pagoda and lake.
filters = (
    "[0:v]scale=2560:1440,split=3[a][b][c];"
    "[a]zoompan=z='1.01+0.12*on/119':x='iw*0.43-iw/zoom/2':"
    "y='ih*0.46-ih/zoom/2':d=120:s=1280x720:fps=24,format=yuv444p,settb=AVTB[first];"
    "[b]zoompan=z='1.18+0.15*on/119':x='iw*0.75-iw/zoom/2':"
    "y='ih*0.53-ih/zoom/2':d=120:s=1280x720:fps=24,format=yuv444p,settb=AVTB[second];"
    "[c]zoompan=z='1.12-0.10*on/119':x='iw/2-iw/zoom/2':"
    "y='ih*0.52-ih/zoom/2':d=120:s=1280x720:fps=24,format=yuv444p,settb=AVTB[third];"
    "[first][second]xfade=transition=fade:duration=0.5:offset=4.5[scene];"
    "[scene][third]xfade=transition=fade:duration=0.5:offset=9,format=yuv420p[out]"
)

subprocess.run([
    FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-i", str(SCENERY),
    "-filter_complex_threads", "1", "-filter_complex", filters, "-map", "[out]",
    "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-threads", "2",
    "-movflags", "+faststart", str(OUTPUT),
], check=True)
