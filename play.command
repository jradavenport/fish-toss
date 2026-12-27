#!/bin/zsh
# Double-click to play on this Mac. Close the Terminal window (or press Ctrl-C) to stop.
# Needed because browsers block the sound and the crowd's color changes when index.html is opened directly.
cd "${0:A:h}" || exit 1
export PATH="$PATH:/opt/anaconda3/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin"
port=8000
while nc -z 127.0.0.1 $port 2>/dev/null; do (( port++ )); done   # skip ports already in use
(sleep 1; open "http://localhost:$port") &
echo "Fish Toss is at http://localhost:$port - leave this window open while you play."
python3 -m http.server $port --bind 127.0.0.1
