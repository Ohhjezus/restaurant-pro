#!/bin/bash
curl -s -o /dev/null localhost:4173 && exit 0
cd /home/claude/restaurant-pro/apps/web && setsid nohup npx -y serve out -l 4173 >/tmp/serve.log 2>&1 < /dev/null &
for i in $(seq 1 20); do sleep 0.5; curl -s -o /dev/null localhost:4173 && exit 0; done
