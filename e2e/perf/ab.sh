#!/usr/bin/env bash
# A/B intercalado: A=baseline, B=optimizado. Uso (desde e2e/): bash perf/ab.sh <repeticiones por condición>
set -u
N=${1:-15}; PKG=com.anonymous.todoapp
A=logs/baseline/app-release-main.apk; B=logs/optimized/app-release-opt.apk
check() { # tras cada install: abrir y comprobar que "Tarea 50" sigue
  adb shell am force-stop $PKG; sleep 1.5
  adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 6
  adb shell uiautomator dump /sdcard/d.xml >/dev/null 2>&1; adb pull /sdcard/d.xml logs/perf/check.xml >/dev/null
  grep -q 'text="Tarea 50"' logs/perf/check.xml && echo "$1 install ok, Tarea 50 presente" || { echo "$1 FALTA Tarea 50"; exit 1; }
}
for i in $(seq -w 1 "$N"); do
  for c in A B; do
    apk=$A; [ $c = B ] && apk=$B
    adb install -r "$apk" >/dev/null || exit 1
    check "$c$i"
    npx tsx perf/measure.ts "ab-$c-$i" 1 | head -1 | cut -c1-160
  done
done
