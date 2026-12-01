"""Optional build-time audio production; the delivered HTML uses no Python runtime.

Usage: python scripts/synthesize-audio.py --model PATH --texts PATH
Requires piper-tts and ffmpeg. Voice provenance is recorded in research/.
"""
import argparse
import base64
import json
import subprocess
import wave
from pathlib import Path
from piper import PiperVoice, SynthesisConfig

parser = argparse.ArgumentParser()
parser.add_argument('--model', required=True)
parser.add_argument('--texts', required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
cache = root / '.tmp' / 'a2-audio'
cache.mkdir(parents=True, exist_ok=True)
voice = PiperVoice.load(args.model)
output = {}
for task in json.loads(Path(args.texts).read_text(encoding='utf-8')):
    wav = cache / (task['id'] + '.wav')
    mp3 = wav.with_suffix('.mp3')
    if not mp3.exists():
        with wave.open(str(wav), 'wb') as file:
            voice.synthesize_wav(task['text'], file, syn_config=SynthesisConfig(length_scale=1.05))
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(wav), '-codec:a', 'libmp3lame', '-b:a', '48k', str(mp3)], check=True)
    output[task['id']] = base64.b64encode(mp3.read_bytes()).decode('ascii')
    print(task['id'], mp3.stat().st_size, flush=True)
(root / 'src' / 'a2-audio.json').write_text(json.dumps(output, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
