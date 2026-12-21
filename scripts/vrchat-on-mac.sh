#!/bin/bash
# VRChat on an Apple Silicon Mac: one-command setup
# Guide: https://benhaddley.github.io/projects/vrchat-on-mac/
#
# Run it with:
#   /bin/bash -c "$(curl -fsSL https://benhaddley.github.io/scripts/vrchat-on-mac.sh)"
#
# What it does:
#   1. Checks the Mac: Apple Silicon, macOS 15 or later, 16 GB of RAM.
#   2. Downloads FX Steam Launcher 1.10.1-eac.11 (the StonkGuy/steamac fork),
#      checks its SHA-256 and installs it in /Applications.
#   3. Turns on the launcher's experimental game support and DXMT, gives VRChat
#      a DXMT profile, and turns on SSH into the VM (localhost only) so this
#      script can finish the setup inside SteamOS.
#   4. Opens the launcher. You create the SteamOS disk and sign in to Steam:
#      the script won't accept licences or handle your password for you.
#   5. Opens Steam's install dialog for Proton Experimental, Proton
#      EasyAntiCheat Runtime, FEX, Proton 10.0 and VRChat, one at a time.
#      Click Install on each.
#   6. Restarts Steam until the fork has installed its patched FEX and moved
#      VRChat to the DXMT tool with its anti-cheat launch options.
#
# It's safe to run again: finished steps are skipped.
# Unofficial: VRChat doesn't support virtual machines or emulation.

set -euo pipefail

FORK_TAG="v1.10.1-eac.11"
FORK_RELEASE=11
DMG_NAME="FX-Steam-Launcher-1.10.1-eac.11-adhoc.dmg"
DMG_URL="https://github.com/StonkGuy/steamac/releases/download/$FORK_TAG/$DMG_NAME"
DMG_SHA256="fefc76b82fc09922b6c3d76301dfc9a864c7f94422d24b39ca199af71ad2af8f"
APP="/Applications/FX Steam Launcher.app"
VM_BIN="$APP/Contents/MacOS/steamac-vm"
DOMAIN="es.fxgam.steamac"
DISK="$HOME/Library/Application Support/es.fxgam.steamac/steamos.img"
SSH_PORT=2222
DXMT_TOOL="steamac_dxmt_x86_64"
# Steam app IDs, installed in this order: the tools first, VRChat last.
APPS="1493710 1826330 3127680 3658110 438100"

app_name() {
  case "$1" in
    1493710) echo "Proton Experimental" ;;
    1826330) echo "Proton EasyAntiCheat Runtime" ;;
    3127680) echo "FEX" ;;
    3658110) echo "Proton 10.0" ;;
    438100) echo "VRChat" ;;
  esac
}

# ---------------------------------------------------------------- output

if [ -t 1 ]; then B=$(printf '\033[1m'); R=$(printf '\033[0m'); else B=""; R=""; fi
step() { printf '\n%s==> %s%s\n' "$B" "$*" "$R"; }
info() { printf '    %s\n' "$*"; }
warn() { printf '    %sWarning:%s %s\n' "$B" "$R" "$*"; }
die() { printf '\n%sStopped:%s %s\n' "$B" "$R" "$*" >&2; exit 1; }
confirm() {
  local reply=""
  printf '    %s [y/N] ' "$1"
  read -r reply </dev/tty || true
  case "$reply" in [yY]*) return 0 ;; *) return 1 ;; esac
}

WORK=$(mktemp -d "${TMPDIR:-/tmp}/vrchat-on-mac.XXXXXX")
cleanup() {
  [ -d "$WORK/mnt" ] && hdiutil detach -quiet "$WORK/mnt" 2>/dev/null || true
  [ -S "$WORK/cm" ] && ssh -F /dev/null -o ControlPath="$WORK/cm" -O exit vm 2>/dev/null || true
  rm -rf "$WORK"
}
trap cleanup EXIT
trap 'exit 130' INT TERM HUP

# ---------------------------------------------------------------- the Mac

step "Checking this Mac"
[ "$(uname -s)" = Darwin ] || die "This script is for macOS."
[ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] || die "This needs an Apple Silicon Mac (M1 or later)."
macos=$(sw_vers -productVersion)
[ "${macos%%.*}" -ge 15 ] || die "This needs macOS 15 or later; this Mac has macOS $macos."
mem_gb=$(($(sysctl -n hw.memsize) / 1073741824))
free_gb=$(df -g "$HOME" | awk 'NR == 2 { print $4 }')
info "macOS $macos, $mem_gb GB of RAM, $free_gb GB free"

cat <<EOF

    This sets up VRChat's Windows version, flat-screen, in a SteamOS virtual
    machine, as in https://benhaddley.github.io/projects/vrchat-on-mac/

    - VRChat doesn't support virtual machines or emulation. This is
      unofficial and at your own risk.
    - FX Steam Launcher's fork is ad-hoc signed, not notarized by Apple.
    - You'll need a Steam account, about 25 GB of disk and some time for
      downloads. This script waits while you work in the launcher window.

EOF
[ "$mem_gb" -ge 16 ] || warn "the launcher needs 16 GB of RAM and this Mac has $mem_gb GB."
[ "$free_gb" -ge 25 ] || warn "only $free_gb GB is free; SteamOS and VRChat need about 25 GB."
confirm "Continue?" || exit 0

launcher_running() { pgrep -f "FX Steam Launcher.app/Contents/MacOS/" >/dev/null 2>&1; }

quit_launcher() {
  info "Quitting FX Steam Launcher"
  osascript -e 'tell application "FX Steam Launcher" to quit' >/dev/null 2>&1 || true
  local i
  for i in $(seq 1 60); do
    launcher_running || return 0
    sleep 2
  done
  die "FX Steam Launcher didn't quit. Quit it yourself, then run this again."
}

fork_installed() {
  local plist="$APP/Contents/Info.plist" release
  [ -f "$plist" ] || return 1
  release=$(defaults read "$plist" SteamacForkRelease 2>/dev/null || echo 0)
  case "$release" in *[!0-9]* | "") return 1 ;; esac
  [ "$release" -ge "$FORK_RELEASE" ]
}

step "FX Steam Launcher (StonkGuy fork, $FORK_TAG)"
if fork_installed; then
  info "Already installed: $(defaults read "$APP/Contents/Info.plist" CFBundleVersion)"
else
  if [ -d "$APP" ]; then
    info "The FX Steam Launcher in /Applications isn't the fork, so VRChat's anti-cheat can't run."
    confirm "Replace it with the fork's build? Your SteamOS disk and settings are kept." || die "Nothing changed."
  fi
  if launcher_running; then quit_launcher; fi
  info "Downloading $DMG_NAME (about 100 MB)"
  curl -fL --progress-bar -o "$WORK/$DMG_NAME" "$DMG_URL" || die "The download failed. Check your connection and run this again."
  sum=$(shasum -a 256 "$WORK/$DMG_NAME" | awk '{ print $1 }')
  [ "$sum" = "$DMG_SHA256" ] || die "The download's SHA-256 doesn't match the release ($sum). Nothing was installed."
  info "SHA-256 matches the release"
  mkdir "$WORK/mnt"
  hdiutil attach -quiet -nobrowse -readonly -noautoopen -mountpoint "$WORK/mnt" "$WORK/$DMG_NAME"
  [ -d "$WORK/mnt/FX Steam Launcher.app" ] || die "The disk image doesn't contain FX Steam Launcher.app."
  SUDO=""
  if [ ! -w /Applications ]; then
    SUDO="sudo"
    info "Installing in /Applications needs an administrator password."
  fi
  $SUDO rm -rf "$APP"
  $SUDO ditto "$WORK/mnt/FX Steam Launcher.app" "$APP"
  hdiutil detach -quiet "$WORK/mnt" && rmdir "$WORK/mnt"
  $SUDO xattr -dr com.apple.quarantine "$APP" 2>/dev/null || true
  codesign --verify --deep "$APP" 2>/dev/null || die "The installed app's signature doesn't verify."
  info "Installed in /Applications"
fi

# VRChat's per-game profile is JSON stored as data. Merge "gfx":"dxmt" into it,
# keeping any other per-game settings.
profile() { # check | set
  osascript -l JavaScript - "$DOMAIN" "$1" <<'JS'
function run(argv) {
  ObjC.import('Foundation');
  var d = $.NSUserDefaults.alloc.initWithSuiteName(argv[0]);
  var key = 'profile.438100', p = {};
  var old = d.dataForKey(key);
  if (!old.isNil()) {
    try { p = JSON.parse(ObjC.unwrap($.NSString.alloc.initWithDataEncoding(old, $.NSUTF8StringEncoding))) || {}; } catch (e) { p = {}; }
  }
  if (argv[1] === 'check') return p.gfx === 'dxmt' ? 'dxmt' : 'other';
  p.gfx = 'dxmt';
  d.setObjectForKey($(JSON.stringify(p)).dataUsingEncoding($.NSUTF8StringEncoding), key);
  d.synchronize;
  return 'set';
}
JS
}

step "Launcher settings"
SETTINGS="experimentalGameSupport wmtr sshEnabled"
changes=""
for key in $SETTINGS; do
  [ "$(defaults read "$DOMAIN" "$key" 2>/dev/null || true)" = 1 ] || changes="$changes $key"
done
[ "$(profile check)" = dxmt ] || changes="$changes profile"
if [ -z "$changes" ]; then
  info "Game support, DXMT, VRChat's DXMT profile and SSH are already on"
else
  if launcher_running; then
    info "The launcher reads its settings when it starts."
    confirm "Quit FX Steam Launcher now to change them?" || die "Settings unchanged. Quit the launcher and run this again."
    quit_launcher
  fi
  for key in $SETTINGS; do defaults write "$DOMAIN" "$key" -bool true; done
  profile set >/dev/null
  info "Experimental game support: on"
  info "DXMT (D3D11 on the Mac's Metal): on"
  info "VRChat graphics: DXMT"
  info "SSH into the VM: on (127.0.0.1:$SSH_PORT only)"
fi

if ! launcher_running; then
  info "Opening FX Steam Launcher"
  open -a "$APP"
fi

# ---------------------------------------------------------------- SteamOS

# The launcher keeps the VM's SSH password in the Keychain and prints it on request.
cat >"$WORK/askpass" <<EOF
#!/bin/sh
"$VM_BIN" --ssh-password "$DISK" 2>/dev/null | awk '\$1 == "password" { print \$2 }'
EOF
chmod 700 "$WORK/askpass"

vm() {
  SSH_ASKPASS="$WORK/askpass" SSH_ASKPASS_REQUIRE=force DISPLAY="${DISPLAY:-:0}" \
    ssh -F /dev/null -p "$SSH_PORT" -o LogLevel=ERROR -o ConnectTimeout=10 \
    -o ControlMaster=auto -o ControlPath="$WORK/cm" -o ControlPersist=120 \
    -o UserKnownHostsFile="$WORK/known_hosts" -o StrictHostKeyChecking=accept-new \
    -o PreferredAuthentications=password -o PubkeyAuthentication=no \
    steamos@127.0.0.1 "$@"
}

# Runs inside SteamOS: reports state, opens install dialogs, restarts Steam.
guest_script() {
  cat <<'GUEST'
STEAM="$HOME/.local/share/Steam"
export XDG_RUNTIME_DIR="/run/user/$(id -u)"
libraries() {
  echo "$STEAM"
  sed -n 's/^[[:space:]]*"path"[[:space:]]*"\(.*\)"[[:space:]]*$/\1/p' "$STEAM/steamapps/libraryfolders.vdf" 2>/dev/null
}
flags() {
  libraries | while IFS= read -r lib; do
    f="$lib/steamapps/appmanifest_$1.acf"
    [ -f "$f" ] && sed -n 's/^[[:space:]]*"StateFlags"[[:space:]]*"\([0-9]*\)".*/\1/p' "$f" && break
  done | head -n 1
}
case "$1" in
  state)
    if ls "$STEAM"/userdata/[1-9]*/config/localconfig.vdf >/dev/null 2>&1; then echo "login=yes"; else echo "login=no"; fi
    shift
    for id in "$@"; do echo "app_$id=$(flags "$id")"; done
    echo "fex=$(/usr/lib/steamac/steam-fex-eac status 2>/dev/null | head -n 1)"
    # Written when the fork has swapped its patched FEX into Steam's FEX tool.
    if [ -f "${XDG_STATE_HOME:-$HOME/.local/state}/steamac/fex-eac/installed.json" ]; then echo "fexdone=yes"; else echo "fexdone=no"; fi
    echo "build=$(systemctl --user is-active steamac-fex-build.service 2>/dev/null)"
    echo "steam=$(systemctl --user is-active steam.service 2>/dev/null)"
    # VRChat's entry in config.vdf's CompatToolMapping block (and nowhere else).
    echo "compat=$(awk '/"CompatToolMapping"/ { m = 1; d = 0; next }
      m { if (/{/) d++; if (/}/) { d--; if (d == 0) exit }
          if (d == 1 && /"438100"/) a = 1
          if (a && /"name"/) { gsub(/"/, "", $2); print $2; exit } }' "$STEAM/config/config.vdf" 2>/dev/null)"
    if grep -qs 'eac-launch 438100' "$STEAM"/userdata/[1-9]*/config/localconfig.vdf; then echo "launch=yes"; else echo "launch=no"; fi
    exe=$(libraries | while IFS= read -r lib; do
      [ -f "$lib/steamapps/common/VRChat/VRChat.exe" ] && echo yes && break
    done)
    echo "exe=${exe:-no}"
    ;;
  install) timeout 20 steam "steam://install/$2" >/dev/null 2>&1 || true ;;
  restart) systemctl --user restart steam.service ;;
esac
GUEST
}

guest() { guest_script | vm bash -s -- "$@"; }
STATE=""
# $APPS is split into one argument per app on purpose.
# shellcheck disable=SC2086
refresh() { STATE=$(guest state $APPS 2>/dev/null) || STATE=""; }
val() { printf '%s\n' "$STATE" | sed -n "s/^$1=//p" | head -n 1; }
# Steam's StateFlags: 4 = fully installed, 2 = update required.
app_done() {
  local f
  f=$(val "app_$1")
  [ -n "$f" ] && [ $((f & 4)) -ne 0 ] && [ $((f & 2)) -eq 0 ]
}

step "SteamOS"
if [ ! -f "$DISK" ]; then
  info "In the FX Steam Launcher window:"
  info "  1. Choose Create New Disk..."
  info "  2. Accept Valve's SteamOS licence and the Steam Subscriber Agreement."
  info "  3. Keep the stable branch and let it download SteamOS (about 4.5 GB)."
  info "  4. Allow the microphone if macOS asks."
fi
info "Waiting for SteamOS to start..."
until vm true </dev/null 2>/dev/null; do sleep 5; done
info "SteamOS is running"

refresh
if [ "$(val login)" != yes ]; then
  info "Sign in to Steam in the launcher window. Waiting..."
  until [ "$(val login)" = yes ]; do
    sleep 5
    refresh
  done
fi
info "Signed in to Steam"

step "Installing VRChat and the Proton tools"
for id in $APPS; do
  refresh
  if [ -n "$(val "app_$id")" ]; then
    info "$(app_name "$id"): already installed or downloading"
    continue
  fi
  guest install "$id"
  info "$(app_name "$id"): click Install in the launcher window"
  [ "$id" = 1493710 ] && info "  (If Steam shows a SteamOS Compatibility dialog, choose Install there too.)"
  asked=$(date +%s)
  until [ -n "$(val "app_$id")" ]; do
    sleep 5
    refresh
    if [ $(($(date +%s) - asked)) -ge 120 ]; then
      guest install "$id"
      info "  Opened the dialog again"
      asked=$(date +%s)
    fi
  done
done

info "Waiting for the downloads to finish..."
last=""
while :; do
  refresh
  pending=""
  for id in $APPS; do app_done "$id" || pending="$pending, $(app_name "$id")"; done
  [ -z "$pending" ] && break
  pending=${pending#, }
  [ "$pending" = "$last" ] || info "Still downloading: $pending"
  last=$pending
  sleep 15
done
info "All five are installed"

step "Finishing the setup inside SteamOS"
# Each Steam start runs the fork's setup: it sets VRChat's anti-cheat launch
# options, builds and installs the patched FEX, then hands VRChat to the DXMT
# tool. Restart Steam until all three are done.
restarts=0
started=$(date +%s)
restarted=0
building=no
while :; do
  refresh
  fex=$(val fex)
  compat=$(val compat)
  # "Close Steam before preparing..." only means the fork's check ran while Steam
  # was open; a Steam restart clears it. Any other failure needs a person.
  case "$fex" in
    *"Close Steam"*) ;;
    "Setup failed"*) die "The fork's game support says: $fex" ;;
  esac
  fex_ok=no
  if [ "$(val fexdone)" = yes ] && [ "${fex#The installed runtime changed}" = "$fex" ]; then fex_ok=yes; fi
  if [ "$fex_ok" = yes ] && [ "$compat" = "$DXMT_TOOL" ] && [ "$(val launch)" = yes ]; then
    break
  fi
  now=$(date +%s)
  [ $((now - started)) -lt 3600 ] || die "Setup didn't finish within an hour. Game support says: ${fex:-nothing yet}"
  # The patched FEX builds in the background after a Steam start; wait for it.
  case "$(val build)" in active | activating) busy=yes ;; *) busy=no ;; esac
  if [ "$busy" = no ] && [ "${fex#Preparing}" != "$fex" ] && [ $((now - restarted)) -lt 180 ]; then busy=yes; fi
  if [ "$busy" = yes ]; then
    [ "$building" = yes ] || info "Building the patched FEX (this takes a few minutes)..."
    building=yes
    sleep 15
    continue
  fi
  building=no
  [ "$restarts" -lt 6 ] || die "VRChat isn't set up after $restarts Steam restarts. Game support says: ${fex:-nothing}. VRChat's tool: ${compat:-none}. See the troubleshooting table in the guide."
  restarts=$((restarts + 1))
  info "Restarting Steam ($restarts) so the fork can continue"
  guest restart </dev/null || true
  restarted=$(date +%s)
  sleep 30
done
info "Patched FEX: installed"
info "VRChat's compatibility tool: SteamMac DXMT (x86-64)"
info "VRChat's launch options: /usr/lib/steamac/eac-launch 438100 %command%"

step "Done"
info "Press Play on VRChat in the launcher window."
if [ "$(val exe)" != yes ]; then
  info "Steam first swaps VRChat's Android build for the Windows one (about 360 MB)."
fi
info "The first launch takes a few minutes while Proton sets up. Then sign in and"
info "click inside the window to capture the mouse."
info ""
info "SSH into the VM stays on (127.0.0.1 only). You can turn it off in the"
info "launcher's Settings > Advanced."
