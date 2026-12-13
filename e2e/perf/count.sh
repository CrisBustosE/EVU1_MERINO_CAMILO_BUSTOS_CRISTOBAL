# Uso (desde e2e/): bash perf/count.sh <apk> <etiqueta>. Muestra PERFCOUNT de logcat tras abrir y tras recorrer la lista.
PKG=com.anonymous.todoapp
adb install -r "$1" >/dev/null || exit 1
adb logcat -b all -c; adb shell am force-stop $PKG; sleep 1.5
adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 8
adb logcat -d | grep PERFCOUNT | tail -1 | sed "s/.*PERFCOUNT/$2 inicio:/"
for i in $(seq 12); do adb shell input swipe 540 1900 540 400 150; done
for i in $(seq 12); do adb shell input swipe 540 400 540 1900 150; done
sleep 4
adb logcat -d | grep PERFCOUNT > logs/perf/count-$2-logcat.txt; tail -1 logs/perf/count-$2-logcat.txt | sed "s/.*PERFCOUNT/$2 tras recorrer:/"
